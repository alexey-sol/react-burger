import { FeedOrderDetails } from '@/components/feed-order-details/feed-order-details';
import { PageLayout } from '@/components/page-layout/page-layout';
import { useFeedOrder } from '@/utils/hooks/use-feed-order';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';
import { useParams } from 'react-router-dom';

import styles from './feed-order-page.module.css';

export const FeedOrderPage = (): React.JSX.Element => {
  const { id } = useParams();
  const { isLoading, order } = useFeedOrder({ id });

  return (
    <PageLayout className="p-30">
      <div className={styles.page}>
        {isLoading && <Preloader />}
        {!isLoading && !order && (
          <p className="text text_type_main-medium">Заказ не найден</p>
        )}
        {!isLoading && order && (
          <div className={styles.content}>
            <p className={clsx(styles.title, 'text text_type_digits-default mb-5')}>
              #{order.number}
            </p>
            <FeedOrderDetails order={order} />
          </div>
        )}
      </div>
    </PageLayout>
  );
};
