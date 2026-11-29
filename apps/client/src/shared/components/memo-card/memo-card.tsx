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
  updatedAt: string;
  deletedAt?: string;
  tagList: components['schemas']['TagResponse'][];
  fileCount: number;
  imageCount: number;
  isAiGenerated: boolean;
};

interface MemoCardProps extends ComponentProps<'article'> {
  memo: MemoCardData;
  isSelected?: boolean;
  isDragging?: boolean;
  onRestore?: () => void;
  onPermanentDelete?: () => void;
}

// @TODO: 서버가 AI 결과물 형식을 내려주면 이 상수를 지우고 그 값으로 태그 이름 표시
const AI_TAG = { tagId: -1, name: 'AI 결과물', color: 'grey', parentId: null };

const MemoCard = ({
  memo,
  isSelected = false,
  isDragging = false,
  onRestore,
  onPermanentDelete,
  ...props
}: MemoCardProps) => {
  const date = memo.deletedAt ?? memo.updatedAt;
  const tags = memo.isAiGenerated ? [AI_TAG, ...memo.tagList] : memo.tagList;
  const { containerRef, measureRef, visibleTags, hiddenTags } =
    useVisibleTags(tags);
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
          {tags.length === 0 ? (
            <Tag size="sm" color="none" text="미분류" />
          ) : (
            <>
              {visibleTags.map((tag) => (
                <Tag
                  key={tag.tagId}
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
                <Tag size="sm" color="grey" text={`+${tags.length}`} />
                {tags.map((tag) => (
                  <Tag
                    key={tag.tagId}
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
        <time className={styles.date({ isTrash: !!onRestore })}>
          {formatMonthDayOrFullDate(date)}
        </time>
      </div>
    </article>
  );
};

export default MemoCard;
