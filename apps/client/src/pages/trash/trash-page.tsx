import { useState } from 'react';
import ListPageLayout from '@layouts/list-page-layout/list-page-layout';
import { PATH } from '@router/path';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { Icon } from '@cds/icon';
import { Button, toast } from '@cds/ui';

import { MEMOS_KEY } from '@pages/home/apis/query-key';

import {
  useDeleteTrashMemo,
  useEmptyTrash,
  useGetTrashMemos,
  useRestoreMemo,
} from '@shared/apis/trash/queries';
import { TRASH_KEY } from '@shared/apis/trash/query-key';
import emptyMemoImage from '@shared/assets/images/empty-state/empty-memo.svg';
import Callout from '@shared/components/callout/callout';
import ConfirmModal from '@shared/components/confirm-modal/confirm-modal';
import EmptyView from '@shared/components/empty-view/empty-view';
import Header from '@shared/components/header/header';
import MemoCard from '@shared/components/memo-card/memo-card';
import MemoCardGrid from '@shared/components/memo-card-grid/memo-card-grid';
import { useInfiniteScroll } from '@shared/hooks/use-infinite-scroll';
import { components } from '@shared/types/schema';

import * as styles from './trash-page.css';

type TrashMemo = components['schemas']['TrashMemoResponse'];

const TrashPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isEmptyModalOpen, setIsEmptyModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TrashMemo | null>(null);

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetTrashMemos();
  const memos = data?.memos ?? [];
  const totalCount = data?.totalCount;
  const hasMemos = !!totalCount;

  const deleteTitle = deleteTarget?.title || '제목 없음';
  const titleParticle =
    (deleteTitle.charCodeAt(deleteTitle.length - 1) - 0xac00) % 28 > 0
      ? '은'
      : '는';

  const invalidateTrash = () =>
    queryClient.invalidateQueries({ queryKey: TRASH_KEY.ALL });

  const { mutate: emptyTrash } = useMutation({
    ...useEmptyTrash(),
    onSuccess: invalidateTrash,
  });

  const { mutate: restoreMemo } = useMutation({
    ...useRestoreMemo(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MEMOS_KEY.ALL });
      invalidateTrash();
    },
  });

  const { mutate: deleteTrashMemo } = useMutation({
    ...useDeleteTrashMemo(),
    onSuccess: () => {
      invalidateTrash();
      toast.success('메모를 삭제했어요');
    },
  });

  const handleRestore = ({ memoId, title }: TrashMemo) => {
    restoreMemo(memoId, {
      onSuccess: () => {
        toast.success('메모를 복원했어요', {
          action: {
            text: '보기',
            onClick: () =>
              navigate(`${PATH.MEMO}/${memoId}`, { state: { title } }),
          },
        });
      },
    });
  };

  const loadMoreRef = useInfiniteScroll({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  });

  return (
    <ListPageLayout
      header={
        <>
          <Header title="휴지통" count={totalCount ?? 0}>
            {hasMemos && (
              <Button
                size="sm"
                variant="ghost"
                icon={<Icon name="ic_trash" size={16} color="primary" />}
                onClick={() => setIsEmptyModalOpen(true)}
              >
                휴지통 비우기
              </Button>
            )}
          </Header>
          {hasMemos && (
            <div className={styles.notice}>
              <Callout
                variant="info"
                icon={<Icon name="info" size={20} color="brand" />}
                description="휴지통의 메모는 30일이 지나면 영구 삭제돼요."
              />
            </div>
          )}
          <ConfirmModal
            open={isEmptyModalOpen}
            onOpenChange={setIsEmptyModalOpen}
            title="휴지통을 비울까요?"
            description="휴지통에서 사라지고 되돌릴 수 없어요."
            type="danger"
            hasSecondary
            confirmLabel="휴지통 비우기"
            onConfirm={() => emptyTrash()}
          />
          <ConfirmModal
            open={isDeleteModalOpen}
            onOpenChange={setIsDeleteModalOpen}
            title="메모를 영구 삭제할까요?"
            description={`'${deleteTitle}'${titleParticle} 휴지통에서도 사라지고 되돌릴 수 없어요.`}
            type="danger"
            hasSecondary
            confirmLabel="영구 삭제"
            onConfirm={() => {
              if (deleteTarget) deleteTrashMemo(deleteTarget.memoId);
            }}
          />
        </>
      }
    >
      {totalCount === 0 ? (
        <EmptyView
          imgSrc={emptyMemoImage}
          title="휴지통이 비어 있어요."
          description="지운 메모는 여기에 30일 동안 보관돼요."
        />
      ) : (
        <>
          <MemoCardGrid>
            {memos.map((memo) => (
              <MemoCard
                key={memo.memoId}
                memo={memo}
                onRestore={() => handleRestore(memo)}
                onPermanentDelete={() => {
                  setDeleteTarget(memo);
                  setIsDeleteModalOpen(true);
                }}
              />
            ))}
          </MemoCardGrid>
          <div ref={loadMoreRef} />
        </>
      )}
    </ListPageLayout>
  );
};

export default TrashPage;
