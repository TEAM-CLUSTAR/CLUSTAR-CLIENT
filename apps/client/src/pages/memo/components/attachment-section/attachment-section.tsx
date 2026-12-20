import { PendingAttachment } from '@pages/memo/types/attachment-type';
import { MemoType } from '@pages/memo/types/memo-type';

import AttachmentCard from '../attachment-card/attachment-card';

import * as styles from './attachment-section.css';

interface AttachmentSectionProps {
  files: MemoType['files'];
  images: MemoType['images'];
  pendingAttachments: PendingAttachment[];
  isReadOnly: boolean;
  onDownload: (url: string, fileName: string) => void;
  onRemoveFile: (clientId: string) => void;
  onRemoveImage: (clientId: string) => void;
  onRetryUpload: (attachmentId: string) => void;
  onCancelUpload: (attachmentId: string) => void;
}

const AttachmentSection = ({
  files,
  images,
  pendingAttachments,
  isReadOnly,
  onDownload,
  onRemoveFile,
  onRemoveImage,
  onRetryUpload,
  onCancelUpload,
}: AttachmentSectionProps) => {
  const pendingFiles = pendingAttachments.filter(
    (attachment) => attachment.type === 'file',
  );
  const pendingImages = pendingAttachments.filter(
    (attachment) => attachment.type === 'image',
  );

  const renderPendingCard = (attachment: PendingAttachment) => (
    <AttachmentCard
      type={attachment.type}
      status={attachment.status}
      fileName={attachment.fileName}
      fileSize={attachment.fileSize}
      progress={attachment.progress}
      onRetry={isReadOnly ? undefined : () => onRetryUpload(attachment.id)}
      onRemove={isReadOnly ? undefined : () => onCancelUpload(attachment.id)}
    />
  );

  if (files.length + images.length + pendingAttachments.length === 0) {
    return null;
  }

  return (
    <div className={styles.container}>
      {files.length + pendingFiles.length > 0 && (
        <div className={styles.attachment}>
          <span>파일 {files.length}</span>
          <div className={styles.filesContainer}>
            {files.map((file) => (
              <AttachmentCard
                key={file.clientId}
                type="file"
                status="done"
                fileName={file.fileName}
                fileSize={file.fileSize}
                onDownload={() => onDownload(file.fileUrl, file.fileName)}
                onRemove={
                  isReadOnly ? undefined : () => onRemoveFile(file.clientId)
                }
              />
            ))}
            {pendingFiles.map((attachment) => (
              <div key={attachment.id}>{renderPendingCard(attachment)}</div>
            ))}
          </div>
        </div>
      )}

      {images.length + pendingImages.length > 0 && (
        <div className={styles.attachment}>
          <span>이미지 {images.length}</span>
          <div className={styles.imagesContainer}>
            {images.map((image) => (
              <div key={image.clientId} className={styles.imageItem}>
                <AttachmentCard
                  type="image"
                  status="done"
                  fileName={image.imageName}
                  fileSize={image.imageSize}
                  imageUrl={image.imageUrl}
                  onDownload={() => onDownload(image.imageUrl, image.imageName)}
                  onRemove={
                    isReadOnly ? undefined : () => onRemoveImage(image.clientId)
                  }
                />
              </div>
            ))}
            {pendingImages.map((attachment) => (
              <div key={attachment.id} className={styles.imageItem}>
                {renderPendingCard(attachment)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AttachmentSection;
