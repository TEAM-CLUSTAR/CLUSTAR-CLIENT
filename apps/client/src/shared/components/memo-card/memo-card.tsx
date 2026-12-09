import { ComponentProps } from 'react';

import { Icon } from '@cds/icon';
import { IconButton, Tag, Tooltip } from '@cds/ui';

import { components } from '@shared/types/schema';
import { formatMonthDayOrFullDate } from '@shared/utils/format-date';

import { useVisibleTags } from './use-visible-tags';

import * as styles from './memo-card.css';

type MemoCardData = {
  title: string;
  content: string;
  createdAt: string;
  remainingDays?: number | null;
  tagList: components['schemas']['TagResponse'][];
  fileCount: number;
  imageCount: number;
};

interface MemoCardProps extends ComponentProps<'article'> {
  memo: MemoCardData;
  isSelected?: boolean;
  isDragging?: boolean;
  onRestore?: () => void;
  onPermanentDelete?: () => void;
}

const MemoCard = ({
  memo,
  isSelected = false,
  isDragging = false,
  onRestore,
  onPermanentDelete,
  ...props
}: MemoCardProps) => {
  const { containerRef, measureRef, visibleTags, hiddenTags } = useVisibleTags(
    memo.tagList,
  );
  const trashActions = [
    { label: '복원', icon: 'ic_restore', onClick: onRestore },
    { label: '영구 삭제', icon: 'ic_trash_16', onClick: onPermanentDelete },
  ] as const;

  return (
    <article
      {...props}
      className={styles.cardContainer({ isSelected, isDragging })}
    >
      <div className={styles.top}>
        <div ref={containerRef} className={styles.tagContainer}>
          {memo.tagList.length === 0 ? (
            <Tag size="sm" color="none" text="미분류" />
          ) : (
            <>
              {visibleTags.map((tag) => (
                <Tag
                  key={tag.tagId ?? tag.name}
                  size="sm"
                  color={tag.color}
                  text={tag.name}
                />
              ))}

              {hiddenTags.length > 0 && (
                <div className={styles.hiddenTagBadge}>
                  <Tag size="sm" color="grey" text={`+${hiddenTags.length}`} />
                  <div className={styles.hiddenTagTooltip}>
                    <Tooltip
                      title={hiddenTags.map((tag) => tag.name).join(', ')}
                    />
                  </div>
                </div>
              )}
              <div ref={measureRef} className={styles.tagMeasure} aria-hidden>
                <Tag size="sm" color="grey" text={`+${memo.tagList.length}`} />
                {memo.tagList.map((tag) => (
                  <Tag
                    key={tag.tagId ?? tag.name}
                    size="sm"
                    color={tag.color}
                    text={tag.name}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {onRestore && (
          <div className={styles.actionContainer}>
            {trashActions.map(({ label, icon, onClick }) => (
              <IconButton
                key={label}
                icon={icon}
                label={label}
                onClick={(event) => {
                  event.stopPropagation();
                  onClick?.();
                }}
              />
            ))}
          </div>
        )}
      </div>
      <div className={styles.textContainer}>
        <p className={styles.title}>{memo.title || '제목 없음'}</p>
        <p className={styles.preview}>{memo.content}</p>
      </div>
      <div className={styles.meta}>
        <div className={styles.countContainer}>
          <div className={styles.count}>
            <Icon name="ic_attach" size={16} color="secondary" />
            <span>{memo.fileCount}</span>
          </div>
          <div className={styles.count}>
            <Icon name="ic_image" size={16} color="secondary" />
            <span>{memo.imageCount}</span>
          </div>
        </div>
        {memo.remainingDays != null ? (
          <span className={styles.remainingDays}>
            {memo.remainingDays}일 후 삭제
          </span>
        ) : (
          <time dateTime={memo.createdAt}>
            {formatMonthDayOrFullDate(memo.createdAt)}
          </time>
        )}
      </div>
    </article>
  );
};

export default MemoCard;
