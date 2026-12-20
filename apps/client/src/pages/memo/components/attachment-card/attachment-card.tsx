import { Icon } from '@cds/icon';
import { IconButton } from '@cds/ui';

import * as styles from './attachment-card.css';

type AttachmentType = 'image' | 'file';
type AttachmentStatus = 'uploading' | 'done' | 'failed';

export interface AttachmentCardProps {
  type: AttachmentType;
  status: AttachmentStatus;
  fileName: string;
  fileSize: string;
  imageUrl?: string;
  progress?: number;
  onDownload?: () => void;
  onRetry?: () => void;
  onRemove?: () => void;
}

const splitFileName = (fileName: string) => {
  const dotIndex = fileName.lastIndexOf('.');

  if (dotIndex <= 0) {
    return { baseName: fileName, extension: '' };
  }

  return {
    baseName: fileName.slice(0, dotIndex),
    extension: fileName.slice(dotIndex),
  };
};

const renderThumbnail = (
  type: AttachmentType,
  status: AttachmentStatus,
  fileName: string,
  imageUrl?: string,
) => {
  if (status === 'failed') {
    return <Icon name="error" size={20} color="danger" />;
  }

  if (type === 'image' && status === 'done' && imageUrl) {
    return <img className={styles.image} src={imageUrl} alt={fileName} />;
  }

  return <Icon name={type} size={20} color="secondary" />;
};

const renderMeta = (
  status: AttachmentStatus,
  fileSize: string,
  progress: number,
  onRetry?: () => void,
) => {
  switch (status) {
    case 'uploading':
      return (
        <>
          <progress
            className={styles.progress}
            value={progress}
            max={100}
            aria-label="업로드 진행률"
          />
          <span className={styles.meta}>업로드 중 {progress}%</span>
        </>
      );
    case 'done':
      return <span className={styles.meta}>{fileSize}</span>;
    case 'failed':
      return (
        <span className={styles.failedMeta}>
          <span className={styles.failedText}>업로드하지 못했어요</span>
          {onRetry && (
            <>
              <span aria-hidden className={styles.meta}>
                ·
              </span>
              <button type="button" className={styles.retry} onClick={onRetry}>
                다시 시도
              </button>
            </>
          )}
        </span>
      );
  }
};

const AttachmentCard = ({
  type,
  status,
  fileName,
  fileSize,
  imageUrl,
  progress = 0,
  onDownload,
  onRetry,
  onRemove,
}: AttachmentCardProps) => {
  const { baseName, extension } = splitFileName(fileName);

  return (
    <div className={styles.container({ type })}>
      {status === 'done' && onDownload && (
        <button
          type="button"
          className={styles.download}
          aria-label={`${fileName} 다운로드`}
          onClick={onDownload}
        />
      )}
      <div
        className={styles.thumbnail({ type, isFailed: status === 'failed' })}
      >
        {renderThumbnail(type, status, fileName, imageUrl)}
      </div>
      <div className={styles.info}>
        <p className={styles.name} title={fileName}>
          <span className={styles.baseName}>{baseName}</span>
          {extension}
        </p>
        {renderMeta(status, fileSize, progress, onRetry)}
      </div>
      {onRemove && (
        <div className={styles.action}>
          <IconButton
            icon="close"
            label={`${fileName} 삭제`}
            onClick={onRemove}
          />
        </div>
      )}
    </div>
  );
};

export default AttachmentCard;
