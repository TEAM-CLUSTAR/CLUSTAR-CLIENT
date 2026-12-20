import { PATH } from '@router/path';
import { useNavigate } from 'react-router';

import { Modal } from '@cds/ui';

import EmptyState from '@shared/components/empty-state/empty-state';

import type { MemoRecentViewedSource } from './apis/type';
import MemoSearchListItem from './components/memo-search-list-item/memo-search-list-item';
import SearchBar from './components/search-bar/search-bar';
import useMemoSearchModal from './hooks/use-memo-search-modal';

import * as styles from './memo-search-modal.css';

interface MemoSearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const EMPTY_STATE = {
  recent: {
    icon: 'ic_allmemo_24',
    title: '아직 메모가 없어요',
    description:
      '정리되지 않아도 괜찮으니 먼저 적어 보세요.\n다 쓰고 나면 AI가 빈틈을 질문해 줘요.',
  },
  search: {
    icon: 'ic_search_24',
    title: '검색 결과가 없어요',
    description: '다른 단어로 찾아보거나, 띄어쓰기를 바꿔 보세요.',
  },
} as const;

const getRecentSectionTitle = (source: MemoRecentViewedSource) => {
  return source === 'RECENT_CREATED' ? '최근 생성한 메모' : '최근 열람한 메모';
};

const MemoSearchModal = ({ open, onOpenChange }: MemoSearchModalProps) => {
  const navigate = useNavigate();
  const {
    searchValue,
    recentMemos,
    recentSource,
    searchResultMemos,
    isLoading,
    handleOpenChange,
    handleSearch,
    handleChangeSearchValue,
  } = useMemoSearchModal({ open, onOpenChange });
  const isSearchResult = searchResultMemos !== undefined;
  const memos = searchResultMemos ?? recentMemos;
  const isEmpty = memos.length === 0;
  const resultCount = searchResultMemos?.length ?? 0;
  const sectionTitle = isSearchResult
    ? `검색 결과(${resultCount}개)`
    : getRecentSectionTitle(recentSource);
  const emptyState = isSearchResult ? EMPTY_STATE.search : EMPTY_STATE.recent;

  const handleClickMemo = (memoId: number, title: string) => {
    navigate(`${PATH.MEMO}/${memoId}`, { state: { title } });
    handleOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange}>
      <Modal.Content className={styles.content} ariaLabel="메모 검색">
        <div className={styles.container}>
          <SearchBar
            value={searchValue}
            onChange={handleChangeSearchValue}
            onSearch={handleSearch}
          />
          <div className={styles.body({ isEmpty })}>
            {!isEmpty ? (
              <>
                <span className={styles.sectionTitle}>{sectionTitle}</span>
                <div className={styles.list}>
                  {memos.map((memo) => (
                    <MemoSearchListItem
                      key={memo.memoId}
                      memo={memo}
                      onClickMemo={handleClickMemo}
                    />
                  ))}
                </div>
              </>
            ) : !isLoading ? (
              <EmptyState
                icon={emptyState.icon}
                title={emptyState.title}
                description={emptyState.description}
              />
            ) : null}
          </div>
        </div>
      </Modal.Content>
    </Modal>
  );
};

export default MemoSearchModal;
