import { refreshToken } from '@/utils/api';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { Order } from '../orders-api/types';

export type SocketMessage =
  | {
      success: true;
      orders: Order[];
      total: number;
      totalToday: number;
    }
  | {
      success: false;
      message: string;
    };

const SOCKET_BASE_URL = 'wss://new-stellarburgers.education-services.ru';
const RECONNECT_PERIOD = 3000;

type HandleCacheEntryAddedArgs = {
  url: string;
  onSuccess: (message: SocketMessage) => void;
  onFailure: (message: SocketMessage) => void;
  cacheDataLoaded: Promise<unknown>;
  cacheEntryRemoved: Promise<unknown>;
};

const handleCacheEntryAdded = async ({
  url,
  onSuccess,
  onFailure,
  cacheDataLoaded,
  cacheEntryRemoved,
}: HandleCacheEntryAddedArgs): Promise<void> => {
  let reconnectTimerId: number | null = null;
  let socket: WebSocket | null = null;
  let isUnsubscribed = false;

  const connect = (): void => {
    if (reconnectTimerId) {
      clearTimeout(reconnectTimerId);
      reconnectTimerId = null;
    }

    socket = new WebSocket(url);

    socket.onmessage = async (event: MessageEvent<string>): Promise<void> => {
      const data = JSON.parse(event.data) as SocketMessage;

      if (!data.success && data.message === 'Invalid or missing token') {
        try {
          const refreshedData = await refreshToken();

          localStorage.setItem('accessToken', refreshedData.accessToken);

          socket?.close();

          connect();
        } catch (error) {
          console.error('Не удалось обновить токен:', error);
        }

        return;
      }

      if (data.success) {
        onSuccess(data);
      } else {
        onFailure(data);
      }
    };

    socket.onclose = (): void => {
      console.log('Соединение разорвано. Проверка необходимости переподключения...');

      if (!isUnsubscribed) {
        reconnectTimerId = window.setTimeout(connect, RECONNECT_PERIOD);
      }
    };

    socket.onerror = (error): void => {
      console.error('Ошибка WebSocket:', error);
    };
  };

  await cacheDataLoaded;

  connect();

  try {
    await cacheEntryRemoved;
  } finally {
    isUnsubscribed = true;
    reconnectTimerId !== null && clearTimeout(reconnectTimerId);

    (socket as unknown as WebSocket)?.close();
  }
};

export const feedApi = createApi({
  reducerPath: 'feedApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    getAllFeed: builder.query<SocketMessage[], void>({
      queryFn: () => ({ data: [] }),

      async onCacheEntryAdded(
        _,
        // eslint-disable-next-line @typescript-eslint/unbound-method
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        await handleCacheEntryAdded({
          url: `${SOCKET_BASE_URL}/orders/all`,
          onSuccess: (message) => {
            updateCachedData((draft) => {
              draft.push(message);
            });
          },
          onFailure: (message) => {
            updateCachedData((draft) => {
              draft.push(message);
            });
          },
          cacheDataLoaded,
          cacheEntryRemoved,
        });
      },
    }),
    getUserFeed: builder.query<SocketMessage[], string>({
      queryFn: () => ({ data: [] }),

      async onCacheEntryAdded(
        accessToken,
        // eslint-disable-next-line @typescript-eslint/unbound-method
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        await handleCacheEntryAdded({
          url: `${SOCKET_BASE_URL}/orders?token=${accessToken}`,
          onSuccess: (message) => {
            updateCachedData((draft) => {
              draft.push(message);
            });
          },
          onFailure: (message) => {
            updateCachedData((draft) => {
              draft.push(message);
            });
          },
          cacheDataLoaded,
          cacheEntryRemoved,
        });
      },
    }),
  }),
});

export const { useGetAllFeedQuery, useGetUserFeedQuery } = feedApi;
