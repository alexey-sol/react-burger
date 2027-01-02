import { useGetAllFeedQuery } from '@/services/feed-api/api';
import { useGetOrderByIdQuery } from '@/services/orders-api/api';
import { skipToken } from '@reduxjs/toolkit/query';
import { useMemo } from 'react';

import { getFeedData } from '../helpers';

import type { Order } from '@/services/orders-api/types';

type UseFeedOrderArgs = {
  id?: string;
};

type UseFeedOrderResult = {
  isLoading: boolean;
  order?: Order;
};

export const useFeedOrder = ({ id }: UseFeedOrderArgs): UseFeedOrderResult => {
  const { data: feedData } = useGetAllFeedQuery();

  const {
    isLoading: isSocketLoading,
    isSuccess: isSocketSuccess,
    data,
  } = getFeedData(feedData);

  const preloadedOrder = useMemo(
    () => data.orders.find((item) => item._id === id),
    [data.orders, id]
  );

  const { data: queryData, isLoading: isQueryLoading } = useGetOrderByIdQuery(
    isSocketSuccess && id && !preloadedOrder ? id : skipToken
  );

  return useMemo(
    () => ({
      isLoading: isSocketLoading || isQueryLoading,
      order: preloadedOrder ?? queryData?.order,
    }),
    [isSocketLoading, preloadedOrder, queryData]
  );
};
