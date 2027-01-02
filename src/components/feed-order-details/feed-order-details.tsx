import { useGetIngredientsQuery } from '@/services/ingredients-api/api';
import { ORDER_STATUS_TO_TEXT } from '@/utils/const';
import { filterOrderIngredients, formatOrderDate } from '@/utils/helpers';
import { CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';
import { useMemo, type FC } from 'react';

import type { Order } from '@/services/orders-api/types';
import type { Ingredient } from '@/utils/types';

import styles from './feed-order-details.module.css';

type FeedOrderDetailsProps = {
  order: Order;
};

export const FeedOrderDetails: FC<FeedOrderDetailsProps> = ({ order }) => {
  const { data: ingredientData } = useGetIngredientsQuery();

  const orderIngredients = useMemo(
    () => filterOrderIngredients(ingredientData?.data ?? [], order),
    [ingredientData]
  );

  const mapIdToIngredient: Record<string, { data: Ingredient; count: number }> = {};

  orderIngredients.forEach((item) => {
    if (!mapIdToIngredient[item._id]) {
      mapIdToIngredient[item._id] = {
        data: item,
        count: 1,
      };
    } else {
      mapIdToIngredient[item._id].count++;
    }
  });

  const totalPrice = orderIngredients.reduce(
    (total, ingredient) => total + ingredient.price,
    0
  );

  const formattedDate = formatOrderDate(order.createdAt);

  return (
    <div className={styles.feerOrderDetails}>
      <div>
        <p className="text text_type_main-medium">{order.name}</p>

        <p
          className={clsx('text text_type_main-default', {
            [styles.highlightedOrder]: order.status === 'done',
          })}
        >
          {ORDER_STATUS_TO_TEXT[order.status]}
        </p>
      </div>

      <div className={styles.column}>
        <p className="text text_type_main-medium mb-4">Состав:</p>

        <ul className={clsx(styles.ingredientList, 'custom-scroll')}>
          {Object.values(mapIdToIngredient).map((ingredient, index) => (
            <li key={index} className={styles.ingredient}>
              <div className={styles.ingredientDescription}>
                <img
                  className={styles.ingredientImage}
                  src={ingredient.data.image}
                  alt={ingredient.data.name}
                  loading="lazy"
                />

                <p className="text text_type_main-default">{ingredient.data.name}</p>
              </div>

              <div className={styles.row}>
                <p className="text text_type_digits-default mr-2">
                  {ingredient.count} x {ingredient.data.price}
                </p>
                <CurrencyIcon type="primary" />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.row}>
        <p className="text text_type_main-default text_color_inactive">
          {formattedDate}
        </p>
        <div className={styles.row}>
          <p className="text text_type_digits-default mr-2">{totalPrice}</p>
          <CurrencyIcon type="primary" />
        </div>
      </div>
    </div>
  );
};
