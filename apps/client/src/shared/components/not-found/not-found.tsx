import { PATH } from '@router/path';
import { useNavigate } from 'react-router';

import { Button } from '@cds/ui';

import EmptyState from '@shared/components/empty-state/empty-state';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <EmptyState
      isFullHeight
      icon="ic_warning"
      title="앗, 페이지를 찾을 수 없어요!"
      description={
        '메인화면으로 돌아가거나,\n주소가 맞는지 다시 한 번 확인해 주세요!'
      }
    >
      <Button size="md" variant="secondary" onClick={() => navigate(PATH.ROOT)}>
        메인 화면으로
      </Button>
    </EmptyState>
  );
};

export default NotFound;
