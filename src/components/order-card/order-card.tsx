import { useGetIngredientsQuery } from '@/services/ingredients-api/api';
import { ORDER_STATUS_TO_TEXT } from '@/utils/const';
import { filterOrderIngredients, formatOrderDate } from '@/utils/helpers';
import { CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';
import { useMemo, type FC } from 'react';

import type { Order } from '@/services/orders-api/types';

import styles from './order-card.module.css';

const VISIBLE_INGREDIENT_COUNT = 5;

type OrderCardProps = {
  item: Order;
  showStatus?: boolean;
};

export const OrderCard: FC<OrderCardProps> = ({ item, showStatus = false }) => {
  const { data: ingredientData } = useGetIngredientsQuery();

  const orderIngredients = useMemo(
    () => filterOrderIngredients(ingredientData?.data ?? [], item),
    [ingredientData]
  );

  const totalPrice = orderIngredients.reduce(
    (total, ingredient) => total + ingredient.price,
    0
  );

  const hiddenIngredientsCount = orderIngredients.length - VISIBLE_INGREDIENT_COUNT;
  const visibleIngredients = orderIngredients.slice(0, VISIBLE_INGREDIENT_COUNT);

  const formattedDate = formatOrderDate(item.createdAt);

  return (
    <div className={styles.orderCard}>
      <div className={styles.row}>
        <p className="text text_type_digits-default">#{item.number}</p>
        <p className="text text_type_main-default text_color_inactive">
          {formattedDate}
        </p>
      </div>
      <div>
        <p className="text text_type_main-medium">{item.name}</p>
        {showStatus && (
          <p
            className={clsx('text text_type_main-default', {
              [styles.highlightedOrder]: item.status === 'done',
            })}
          >
            {ORDER_STATUS_TO_TEXT[item.status]}
          </p>
        )}
      </div>
      <div className={styles.row}>
        <div className={styles.ingredientImages}>
          {visibleIngredients.map((ingredient, index) => (
            <div className={styles.imageContainer} key={index}>
              <img
                className={clsx(styles.ingredientImage, {
                  [styles.lastVisible]:
                    visibleIngredients.length === index + 1 &&
                    hiddenIngredientsCount > 0,
                })}
                src={ingredient.image}
                alt={ingredient.name}
                loading="lazy"
              />

              {visibleIngredients.length === index + 1 && hiddenIngredientsCount > 0 && (
                <p
                  className={clsx(
                    styles.hiddenIngredientsCount,
                    'text text_type_digits-default'
                  )}
                >
                  +{hiddenIngredientsCount}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className={styles.row}>
          <p className="text text_type_digits-default mr-2">{totalPrice}</p>
          <CurrencyIcon type="primary" />
        </div>
      </div>
    </div>
  );
};
