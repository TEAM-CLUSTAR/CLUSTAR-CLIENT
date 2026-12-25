import { Icon } from '@cds/icon';
import { Button, IconButton, Tooltip } from '@cds/ui';

import * as styles from './footer-section.css';

interface FooterSectionProps {
  fileCount: number;
  imageCount: number;
  charCount: number;
  isReviewing: boolean;
  isAnalyzing: boolean;
  isUploading: boolean;
  onAddAttachment: () => void;
  onRequestReview: () => void;
  onEndReview: () => void;
}

const FooterSection = ({
  fileCount,
  imageCount,
  charCount,
  isReviewing,
  isAnalyzing,
  isUploading,
  onAddAttachment,
  onRequestReview,
  onEndReview,
}: FooterSectionProps) => {
  const isDisabled = isUploading || charCount < 300;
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
          <IconButton
            icon="plus"
            label="첨부 추가"
            disabled={isReviewing || isAnalyzing}
            onClick={onAddAttachment}
          />
        </div>

        <div className={styles.review}>
          <span className={styles.charCount}>{charCount}자</span>
          <hr className={styles.divider} />
          {isAnalyzing && (
            <div className={styles.analyzing}>
              <span className={styles.spinner} />
            </div>
          )}
          {isReviewing && (
            <Button variant="secondary" onClick={onEndReview}>
              검토 종료
            </Button>
          )}
          {!isAnalyzing && !isReviewing && (
            <Tooltip
              text="300자 이상일 때 검토할 수 있어요"
              disabled={charCount >= 300}
            >
              <Button
                icon={
                  <Icon
                    name="ai_symbol"
                    size={16}
                    color={isDisabled ? 'disabled' : 'inverse'}
                  />
                }
                disabled={isDisabled}
                onClick={onRequestReview}
              >
                검토하기
              </Button>
            </Tooltip>
          )}
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
