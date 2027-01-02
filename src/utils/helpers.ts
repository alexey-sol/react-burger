import { DEFAULT_LOCALE } from './const';

import type { Ingredient } from './types';
import type { SocketMessage } from '@/services/feed-api/api';
import type { Order } from '@/services/orders-api/types';

export const filterOrderIngredients = (
  ingredients: Ingredient[],
  order: Order
): Ingredient[] => {
  const mapIdToIngredient: Record<string, Ingredient> = {};

  ingredients?.forEach((item) => {
    mapIdToIngredient[item._id] = item;
  });

  return order.ingredients
    ?.map((ingredientId) => mapIdToIngredient[ingredientId])
    .filter(Boolean);
};

const EMPTY_ORDERS: Order[] = [];

export const getFeedData = (
  data: SocketMessage[] | undefined
): {
  data: {
    orders: Order[];
    total: number;
    totalToday: number;
  };
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
} => {
  const latestData = data?.at(-1)?.success === true ? data.at(-1) : undefined;
  const successData = latestData?.success ? latestData : undefined;

  const orders = successData?.orders ? [...successData.orders] : EMPTY_ORDERS;
  const total = successData?.total ?? 0;
  const totalToday = successData?.totalToday ?? 0;

  const isLoading = latestData?.success === undefined;
  const isError = latestData?.success === false;
  const isSuccess = latestData?.success === true;

  return {
    data: {
      total,
      totalToday,
      orders,
    },
    isLoading,
    isError,
    isSuccess,
  };
};

export const formatOrderDate = (date: string): string => {
  return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};
