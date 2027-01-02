import { OrderCard } from '@/components/order-card/order-card';
import { PageLayout } from '@/components/page-layout/page-layout';
import { useGetAllFeedQuery } from '@/services/feed-api/api';
import { getFeedData } from '@/utils/helpers';
import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';
import { useMemo, type FC } from 'react';
import { Link, useLocation } from 'react-router-dom';

import type { Order } from '@/services/orders-api/types';

import styles from './feed-page.module.css';

type OrderStatusListProps = {
  highlight?: boolean;
  orders: Order[];
  title: string;
};

const OrderStatusList: FC<OrderStatusListProps> = ({
  highlight = false,
  orders,
  title,
}) => {
  const location = useLocation();
  const truncOrders = orders.slice(0, 20);

  return (
    <div>
      <p className="text text_type_main-medium mb-5">{title}:</p>

      {truncOrders?.length ? (
        <ul>
          {truncOrders?.map((item) => (
            <li key={item.number}>
              <Link
                className={styles.link}
                to={`/feed/${item._id}`}
                key={item._id}
                state={{ backgroundLocation: location }}
              >
                <p
                  className={clsx('text text_type_digits-default', {
                    [styles.highlightedOrder]: highlight,
                  })}
                >
                  {item.number}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text text_type_main-default text_color_inactive">Нет</p>
      )}
    </div>
  );
};

export const FeedPage = (): React.JSX.Element => {
  const location = useLocation();
  const { data: feedData } = useGetAllFeedQuery();

  const { isLoading, isError, data } = getFeedData(feedData);
  const { total, totalToday, orders } = data;

  const doneOrders = useMemo(
    () => orders.filter((item) => item.status === 'done'),
    [orders]
  );
  const restOrders = useMemo(
    () => orders.filter((item) => item.status !== 'done'),
    [orders]
  );

  return (
    <PageLayout className="pt-10 pr-30 pl-30 pb-8">
      <div className={styles.page}>
        <h1 className="text text_type_main-large">Лента заказов</h1>
        {isLoading && <Preloader />}
        {!isLoading && isError && (
          <p className="text text_type_main-medium">Что-то пошло не так</p>
        )}
        {!isLoading && !isError && (
          <div className={styles.container}>
            <div className={clsx(styles.detailedOrders, 'pr-4')}>
              {orders.length ? (
                orders.map((item) => (
                  <Link
                    className={styles.link}
                    to={`/feed/${item._id}`}
                    key={item._id}
                    state={{ backgroundLocation: location }}
                  >
                    <OrderCard key={item._id} item={item} />
                  </Link>
                ))
              ) : (
                <p className="text text_type_main-medium">Пусто</p>
              )}
            </div>
            <div className={clsx(styles.feed, 'pl-4 pr-4')}>
              <div className={styles.statuses}>
                <OrderStatusList highlight title="Готовы" orders={doneOrders} />
                <OrderStatusList title="В работе" orders={restOrders} />
              </div>
              <div>
                <p className="text text_type_main-medium">Выполнено за все время:</p>
                <p className="text text_type_digits-large">{total}</p>
              </div>
              <div>
                <p className="text text_type_main-medium">Выполнено за сегодня:</p>
                <p className="text text_type_digits-large">{totalToday}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
};
