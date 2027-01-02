export type CreateOrderRequest = {
  ingredients: string[];
};

export type CreateOrderResponse = {
  name: string;
  order: {
    number: number;
  };
  success: boolean;
};

export type Order = {
  ingredients: string[];
  _id: string;
  status: 'created' | 'pending' | 'done';
  name: string;
  number: number;
  createdAt: string;
  updatedAt: string;
};

export type GetOrderByIdResponse = {
  order: Order;
  success: boolean;
};
