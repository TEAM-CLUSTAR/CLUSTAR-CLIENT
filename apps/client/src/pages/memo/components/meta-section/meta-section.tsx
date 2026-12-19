import { Icon } from '@cds/icon';
import { Tag } from '@cds/ui';

import * as styles from './meta-section.css';

interface MetaSectionProps {
  title?: string;
  createAt?: string;
  tagList?: string[];
  tagOnclick: () => void;
}

const MetaSection = ({
  title,
  createAt,
  tagList,
  tagOnclick,
}: MetaSectionProps) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{title}</h1>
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
          <div className={styles.tagList} onClick={tagOnclick}>
            {tagList?.map((tag) => (
              <span key={tag} className={styles.tagItem}>
                <Tag text={tag} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetaSection;
