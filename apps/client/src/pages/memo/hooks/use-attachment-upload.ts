import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';

import { toast } from '@cds/ui';

import { PendingAttachment } from '@pages/memo/types/attachment-type';
import { FileType, ImageType, MemoType } from '@pages/memo/types/memo-type';

import { MEMO_QUERY_OPTION, uploadToS3 } from '../apis/queries';

const BYTES_IN_KILOBYTE = 1024;
const BYTES_IN_MEGABYTE = 1024 * 1024;
const MAX_FILE_BYTES = 10 * BYTES_IN_MEGABYTE;

export const ATTACHMENT_ACCEPT = 'image/*,.pdf';

interface UseAttachmentUploadParams {
  memoId: number | null;
  images: ImageType[];
  files: FileType[];
  onUploaded: (uploaded: Pick<MemoType, 'images' | 'files'>) => void;
}

/** 용량은 KB/MB 단위로 소수점 한 자리까지 */
const formatFileSize = (bytes: number) => {
  if (bytes < BYTES_IN_MEGABYTE) {
    return `${(bytes / BYTES_IN_KILOBYTE).toFixed(1)}KB`;
  }

  return `${(bytes / BYTES_IN_MEGABYTE).toFixed(1)}MB`;
};

const getExtension = (fileName: string) => {
  const dotIndex = fileName.lastIndexOf('.');

  return dotIndex === -1 ? '' : fileName.slice(dotIndex + 1).toLowerCase();
};

const isImage = (file: File) => file.type.startsWith('image/');
const isAllowedType = (file: File) =>
  isImage(file) || file.type === 'application/pdf';

/** 용량 초과와 형식 불가는 목록에 넣지 않고 Toast 하나로 알림 */
const notifyRejected = (rejected: File[]) => {
  if (rejected.length > 1) {
    toast.error(`파일 ${rejected.length}개를 올릴 수 없어요`);
    return;
  }

  if (!isAllowedType(rejected[0])) {
    toast.error('올릴 수 없는 형식이에요');
    return;
  }

  toast.error('10MB 이하만 올릴 수 있어요');
};

const getPreviewUrls = (images: ImageType[], files: FileType[]) => [
  ...images.flatMap((image) =>
    image.status === 'uploaded' ? [image.imageUrl] : [],
  ),
  ...files.flatMap((file) =>
    file.status === 'uploaded' ? [file.fileUrl] : [],
  ),
];

/**
 * 선택한 파일을 한 개씩 presigned URL 발급 → S3 업로드까지 진행하고, 파일마다 진행률과 실패를 관리해요.
 * 업로드 중이거나 실패한 첨부는 저장 대상이 아니라서 메모가 아닌 이 훅의 목록에만 있어요.
 */
export const useAttachmentUpload = ({
  memoId,
  images,
  files,
  onUploaded,
}: UseAttachmentUploadParams) => {
  const issuePresignedUrls = useMutation(MEMO_QUERY_OPTION.IMAGE_URL());
  const [pendingAttachments, setPendingAttachments] = useState<
    PendingAttachment[]
  >([]);
  const [pendingMemoId, setPendingMemoId] = useState(memoId);
  const filesRef = useRef(new Map<string, File>());
  const abortControllersRef = useRef(new Map<string, AbortController>());
  const createdPreviewUrlsRef = useRef(new Set<string>());
  const shownPreviewUrlsRef = useRef(new Set<string>());

  if (pendingMemoId !== memoId) {
    setPendingMemoId(memoId);
    setPendingAttachments([]);
  }

  useEffect(() => {
    const abortControllers = abortControllersRef.current;
    const uploadFiles = filesRef.current;

    return () => {
      abortControllers.forEach((controller) => controller.abort());
      abortControllers.clear();
      uploadFiles.clear();
    };
  }, [memoId]);

  useEffect(() => {
    const currentUrls = new Set(getPreviewUrls(images, files));
    const created = createdPreviewUrlsRef.current;
    const shown = shownPreviewUrlsRef.current;

    shown.forEach((url) => {
      if (!currentUrls.has(url)) {
        URL.revokeObjectURL(url);
        shown.delete(url);
      }
    });
    currentUrls.forEach((url) => {
      if (created.delete(url)) {
        shown.add(url);
      }
    });
  }, [images, files]);

  useEffect(() => {
    const created = createdPreviewUrlsRef.current;
    const shown = shownPreviewUrlsRef.current;

    return () => {
      [...created, ...shown].forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const updatePending = (id: string, changes: Partial<PendingAttachment>) => {
    setPendingAttachments((previous) =>
      previous.map((attachment) =>
        attachment.id === id ? { ...attachment, ...changes } : attachment,
      ),
    );
  };

  const removePending = (id: string) => {
    abortControllersRef.current.get(id)?.abort();
    abortControllersRef.current.delete(id);
    filesRef.current.delete(id);
    setPendingAttachments((previous) =>
      previous.filter((attachment) => attachment.id !== id),
    );
  };

  const createPreviewUrl = (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    createdPreviewUrlsRef.current.add(previewUrl);

    return previewUrl;
  };

  const upload = async (attachment: PendingAttachment) => {
    const file = filesRef.current.get(attachment.id);

    if (file === undefined) {
      return;
    }

    const { id, type, fileName, fileSize } = attachment;
    const controller = new AbortController();
    abortControllersRef.current.set(id, controller);
    updatePending(id, { status: 'uploading', progress: 0 });

    const uploadRequest = {
      extension: getExtension(fileName),
      bytes: file.size,
      priority: 0,
    };

    try {
      const response = await issuePresignedUrls.mutateAsync({
        images: type === 'image' ? [uploadRequest] : [],
        files: type === 'file' ? [uploadRequest] : [],
      });
      const issued =
        type === 'image' ? response.data?.images[0] : response.data?.files[0];

      if (issued === undefined) {
        throw new Error('presigned URL 응답에 업로드 주소가 없어요');
      }

      await uploadToS3(issued.presignedUrl, issued.contentType, file, {
        signal: controller.signal,
        onProgress: (progress) => updatePending(id, { progress }),
      });

      if (controller.signal.aborted) {
        return;
      }

      const previewUrl = createPreviewUrl(file);
      onUploaded(
        type === 'image'
          ? {
              images: [
                {
                  status: 'uploaded',
                  clientId: id,
                  s3Key: issued.s3Key,
                  imageUrl: previewUrl,
                  imageName: fileName,
                  imageSize: fileSize,
                },
              ],
              files: [],
            }
          : {
              images: [],
              files: [
                {
                  status: 'uploaded',
                  clientId: id,
                  s3Key: issued.s3Key,
                  fileUrl: previewUrl,
                  fileName,
                  fileSize,
                },
              ],
            },
      );
      removePending(id);
    } catch {
      if (controller.signal.aborted) {
        return;
      }

      updatePending(id, { status: 'failed' });
    } finally {
      abortControllersRef.current.delete(id);
    }
  };

  const addFiles = (selectedFiles: File[]) => {
    const rejected = selectedFiles.filter(
      (file) => !isAllowedType(file) || file.size > MAX_FILE_BYTES,
    );
    const accepted = selectedFiles.filter((file) => !rejected.includes(file));

    if (rejected.length > 0) {
      notifyRejected(rejected);
    }

    const attachments = accepted.map((file): PendingAttachment => {
      const id = crypto.randomUUID();
      filesRef.current.set(id, file);

      return {
        id,
        type: isImage(file) ? 'image' : 'file',
        status: 'uploading',
        progress: 0,
        fileName: file.name,
        fileSize: formatFileSize(file.size),
      };
    });

    setPendingAttachments((previous) => [...previous, ...attachments]);
    attachments.forEach(upload);
  };

  const retryUpload = (id: string) => {
    const attachment = pendingAttachments.find((target) => target.id === id);

    if (attachment !== undefined) {
      upload(attachment);
    }
  };

  return {
    pendingAttachments,
    addFiles,
    retryUpload,
    removePending,
  };
};
