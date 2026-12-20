import { Icon } from '@cds/icon';
import { Button, IconButton } from '@cds/ui';

import * as styles from './footer-section.css';

interface FooterSectionProps {
  fileCount: number;
  imageCount: number;
  charCount: number;
  isReviewing: boolean;
  onAddAttachment: () => void;
  onRequestReview: () => void;
}

const FooterSection = ({
  fileCount,
  imageCount,
  charCount,
  isReviewing,
  onAddAttachment,
  onRequestReview,
}: FooterSectionProps) => {
  return (
    <footer className={styles.container}>
      <div className={styles.bar}>
        <div className={styles.summary}>
          <span className={styles.count}>
            <Icon name="attach" size={16} color="secondary" />
            {fileCount}
          </span>
          <span className={styles.count}>
            <Icon name="image" size={16} color="secondary" />
            {imageCount}
          </span>
          <IconButton icon="plus" label="첨부 추가" onClick={onAddAttachment} />
        </div>

        <div className={styles.review}>
          <span className={styles.charCount}>{charCount}자</span>
          <hr className={styles.divider} />
          {isReviewing ? (
            <Button variant="secondary">검토 종료</Button>
          ) : (
            <Button
              icon={<Icon name="ai_symbol" size={16} color="inverse" />}
              onClick={onRequestReview}
            >
              검토하기
            </Button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
