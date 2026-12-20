import EmptyState from '@shared/components/empty-state/empty-state';

const ErrorFallback = () => {
  return (
    <EmptyState
      isFullHeight
      icon="ic_warning"
      title="앗, 문제가 발생했어요!"
      description="잠시 후에 다시 시도해주세요."
    />
  );
};

export default ErrorFallback;
