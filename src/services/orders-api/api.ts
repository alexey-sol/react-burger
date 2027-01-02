import { appApi } from '@/app/store/api';
import Cookies from 'js-cookie';

import type {
  CreateOrderRequest,
  CreateOrderResponse,
  GetOrderByIdResponse,
} from './types';

export const INGREDIENTS_TAG = 'Ingredients' as const;

export const ordersApi = appApi.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation<CreateOrderResponse, CreateOrderRequest>({
      query: (request) => {
        const accessToken = Cookies.get('accessToken');

        const headers = accessToken
          ? {
              Authorization: accessToken,
            }
          : undefined;

        return {
          headers,
          url: `/orders`,
          body: request,
          method: 'POST',
        };
      },
    }),
    getOrderById: builder.query<GetOrderByIdResponse, string>({
      query: (id) => ({
        url: `/orders/${id}`,
      }),
    }),
  }),
});

export const { useCreateOrderMutation, useGetOrderByIdQuery } = ordersApi;
