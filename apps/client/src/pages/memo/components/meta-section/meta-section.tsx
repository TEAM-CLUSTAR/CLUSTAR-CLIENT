import { Icon } from '@cds/icon';
import { Tag } from '@cds/ui';

import { TagListTypes } from '@shared/types/memo-info-type';

import * as styles from './meta-section.css';

interface MetaSectionProps {
  title?: string;
  onChangeTitle: (title: string) => void;
  createAt?: string;
  tagList?: TagListTypes[];
  onTagClick: () => void;
}

const MetaSection = ({
  title,
  onChangeTitle,
  createAt,
  tagList,
  onTagClick,
}: MetaSectionProps) => {
  return (
    <div className={styles.container}>
      <input
        className={styles.title}
        value={title}
        maxLength={36}
        placeholder="제목을 입력해주세요."
        aria-label="메모 제목"
        onChange={(event) => onChangeTitle(event.target.value)}
      />
      <div className={styles.metaContainer}>
        <div className={styles.meta}>
          <div className={styles.labelContainer}>
            <Icon name="clock" size={16} color="secondary" />
            <span>생성일</span>
          </div>
          <time>{createAt}</time>
        </div>
        <div className={styles.meta}>
          <div className={styles.labelContainer}>
            <Icon name="tag" size={16} color="secondary" />
            <span>태그</span>
          </div>
          <div className={styles.tagList} onClick={onTagClick}>
            {tagList?.map((tag) => (
              <Tag
                key={tag.tagId}
                text={tag.name}
                color={tag.color}
                size="md"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetaSection;
