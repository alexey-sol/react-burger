import { FeedOrderDetails } from '@/components/feed-order-details/feed-order-details';
import { Modal } from '@/components/modal/modal';
import { useFeedOrder } from '@/utils/hooks/use-feed-order';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { Navigate, useNavigate, useParams } from 'react-router-dom';

import styles from './feed-order-modal.module.css';

export const FeedOrderModal = (): React.JSX.Element => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoading, order } = useFeedOrder({ id });

  const onClose = (): void => {
    void navigate(-1);
  };

  if (!order && !isLoading) {
    return <Navigate to="/feed" />;
  }

  return (
    <Modal title={isLoading ? 'Загрузка...' : `#${order?.number}`} onClose={onClose}>
      <div className={styles.modal}>
        {isLoading && <Preloader />}
        {!isLoading && !!order && <FeedOrderDetails order={order} />}
      </div>
    </Modal>
  );
};
