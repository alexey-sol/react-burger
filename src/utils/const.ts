import type { Order } from '@/services/orders-api/types';

export const BASE_URL = 'https://new-stellarburgers.education-services.ru';

export const INGREDIENT_DRAG_TYPE = 'ingredient';

export const INGREDIENT_BUN_DRAG_TYPE = 'bun';

export const CONSTRUCTOR_INGREDIENT_DRAG_TYPE = 'constructor-ingredient';

export const DEFAULT_LOCALE = 'ru-RU';

export const ORDER_STATUS_TO_TEXT: Record<Order['status'], string> = {
  created: 'Создан',
  done: 'Выполнен',
  pending: 'В работе',
};
