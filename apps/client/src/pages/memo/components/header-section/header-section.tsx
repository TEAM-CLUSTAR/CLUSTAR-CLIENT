import { useEffect, useRef, useState } from 'react';
import { PATH } from '@router/path';
import { useNavigate } from 'react-router';

import { Icon } from '@cds/icon';
import { IconButton } from '@cds/ui';

import { MemoTag } from '@pages/memo/types/memo-type';

import * as styles from './header-section.css';

const UNCATEGORIZED = '미분류';

const getTagCrumbs = (tag: MemoTag) =>
  [...tag.parentTags, tag].map(({ tagId, name }) => ({
    key: String(tagId),
    name,
    path: `${PATH.ROOT}?tag=${tagId}`,
  }));

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'failed';

const renderSaveStatus = (saveStatus: SaveStatus) => {
  switch (saveStatus) {
    case 'saving':
      return (
        <p role="status" className={styles.saveStatus}>
          <span aria-hidden className={styles.spinner} />
          저장 중…
        </p>
      );
    case 'saved':
      return (
        <p role="status" className={styles.saveStatus}>
          <Icon name="check_regular" size={14} color="secondary" />
          저장됨
        </p>
      );
    case 'failed':
      return (
        <p role="status" className={styles.saveFailedStatus}>
          <Icon name="error" size={16} color="danger" />
          저장 안 됨
        </p>
      );
    case 'idle':
      return null;
  }
};

interface HeaderSectionProps {
  title: string;
  firstTag?: MemoTag;
  saveStatus: SaveStatus;
}

const HeaderSection = ({ title, firstTag, saveStatus }: HeaderSectionProps) => {
  const navigate = useNavigate();
  const scrollSentinelRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sentinel = scrollSentinelRef.current;
    if (!sentinel) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={scrollSentinelRef} aria-hidden />
      <header className={styles.container({ isScrolled })}>
        <nav aria-label="메모 위치">
          <ol className={styles.breadcrumb}>
            {firstTag ? (
              getTagCrumbs(firstTag).map((crumb) => (
                <li key={crumb.key} className={styles.crumb}>
                  <button
                    type="button"
                    className={styles.crumbButton}
                    onClick={() => navigate(crumb.path)}
                  >
                    {crumb.name}
                  </button>
                  <Icon name="chevron_right" size={16} color="disabled" />
                </li>
              ))
            ) : (
              <li className={styles.crumb}>
                {UNCATEGORIZED}
                <Icon name="chevron_right" size={16} color="disabled" />
              </li>
            )}
            <li className={styles.currentCrumb} aria-current="page">
              {title}
            </li>
          </ol>
        </nav>

        <div className={styles.actions}>
          {renderSaveStatus(saveStatus)}
          <IconButton icon="more" label="더보기" />
        </div>
      </header>
    </>
  );
};

export default HeaderSection;
