import { useState } from 'react';
import { useAiPanel } from '@features/ai-panel';
import FilterModal from '@features/filter-modal/filter-modal';
import ListPageLayout from '@layouts/list-page-layout/list-page-layout';
import { PATH } from '@router/path';
import { useNavigate, useNavigation, useSearchParams } from 'react-router';

import { Icon } from '@cds/icon';
import { Button } from '@cds/ui';

import { useFlatTags } from '@shared/apis/tag/queries';
import EmptyState from '@shared/components/empty-state/empty-state';
import Header from '@shared/components/header/header';
import { useInfiniteScroll } from '@shared/hooks/use-infinite-scroll';

import { useGetMemos, useGetMemoTotalCount } from './apis/queries';
import FilterChipList from './components/filter-chip-list/filter-chip-list';
import MemoCardList from './components/memo-card-list/memo-card-list';

const HomePage = () => {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTagIds = searchParams.getAll('tag').map(Number);
  const activeTagIds = selectedTagIds.length ? selectedTagIds : undefined;
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { isOpen: isAiPanelOpen, selectedMemos } = useAiPanel();
  const isCreatingMemo =
    navigation.state !== 'idle' &&
    navigation.location?.pathname === PATH.MEMO_NEW;

  const { data: flatTags = [] } = useFlatTags();
  const tagsById = new Map(flatTags.map((tag) => [tag.tagId, tag]));
  const filterChips = selectedTagIds.flatMap((id) => {
    const tag = tagsById.get(id);
    return tag ? [{ id: tag.tagId, tagName: tag.name }] : [];
  });

  const {
    data: memosList,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetMemos(activeTagIds);
  const { data: totalCount } = useGetMemoTotalCount(activeTagIds);

  const handleApplyFilter = (tagIds: number[]) => {
    setSearchParams((prev) => {
      prev.delete('tag');
      tagIds.forEach((id) => prev.append('tag', String(id)));
      return prev;
    });
  };

  const handleRemoveFilter = (tagId: number) => {
    handleApplyFilter(selectedTagIds.filter((id) => id !== tagId));
  };

  const handleClickCard = (memoId: number) => {
    const title = memosList?.find((memo) => memo.memoId === memoId)?.title;
    navigate(`${PATH.MEMO}/${memoId}`, { state: { title } });
  };

  const loadMoreRef = useInfiniteScroll({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  });

  const isEmpty = totalCount === 0;
  const isFilterActive = selectedTagIds.length > 0;

  return (
    <ListPageLayout
      header={
        <>
          <Header title="전체 메모" count={totalCount ?? 0}>
            <Button
              size="sm"
              variant="secondary"
              icon={<Icon name="ic_filter" size={16} color="primary" />}
              onClick={() => setIsFilterOpen(true)}
              aria-pressed={isFilterActive}
            >
              {isFilterActive ? `필터링 ${selectedTagIds.length}` : '필터링'}
            </Button>
          </Header>
          <FilterChipList
            chips={filterChips}
            onRemoveFilter={handleRemoveFilter}
          />
          <FilterModal
            open={isFilterOpen}
            selectedTagIds={selectedTagIds}
            onOpenChange={setIsFilterOpen}
            onApply={handleApplyFilter}
          />
        </>
      }
    >
      {!isEmpty && (
        <>
          <MemoCardList
            cards={memosList ?? []}
            selectedMemoIds={selectedMemos.map((memo) => memo.memoId)}
            isDraggable={isAiPanelOpen}
            onClickCard={handleClickCard}
          />
          <div ref={loadMoreRef} />
        </>
      )}
      {isEmpty &&
        (isFilterActive ? (
          <EmptyState
            icon="ic_filter"
            title="조건에 맞는 메모가 없어요"
            description={
              '선택한 태그에 해당하는 메모가 없어요.\n다른 태그를 골라 보세요.'
            }
          >
            <Button
              size="md"
              variant="secondary"
              icon={<Icon name="ic_refresh_20" size={20} color="primary" />}
              onClick={() => handleApplyFilter([])}
            >
              필터 초기화
            </Button>
          </EmptyState>
        ) : (
          <EmptyState
            icon="ic_allmemo_24"
            title="아직 메모가 없어요"
            description={
              '정리되지 않아도 괜찮으니 먼저 적어 보세요.\n다 쓰고 나면 AI가 빈틈을 질문해 줘요.'
            }
          >
            <Button
              size="md"
              icon={<Icon name="ic_plus_20" size={20} color="inverse" />}
              disabled={isCreatingMemo}
              onClick={() => navigate(PATH.MEMO_NEW)}
            >
              새 메모
            </Button>
          </EmptyState>
        ))}
    </ListPageLayout>
  );
};

export default HomePage;
