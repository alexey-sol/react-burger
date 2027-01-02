import { useAppSelector } from '@/app/store/hooks';
import { OrderCard } from '@/components/order-card/order-card';
import { PageLayout } from '@/components/page-layout/page-layout';
import { useLogoutMutation, useUpdateUserMutation } from '@/services/auth-api/api';
import { useGetUserFeedQuery } from '@/services/feed-api/api';
import { selectUser } from '@/services/user/selectors';
import { setUser } from '@/services/user/slice';
import { getFeedData } from '@/utils/helpers';
import { useForm } from '@/utils/hooks/use-form';
import { useToggle } from '@/utils/hooks/use-toggle';
import { Button, Input, Preloader } from '@krgaa/react-developer-burger-ui-components';
import { skipToken } from '@reduxjs/toolkit/query';
import { clsx } from 'clsx';
import Cookies from 'js-cookie';
import { useEffect, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

import type { UpdateUserRequest } from '@/services/auth-api/types';

import styles from './profile-page.module.css';

const INITIAL_VALUES: UpdateUserRequest = {
  email: '',
  name: '',
  password: '',
};

export const ProfileSettingsPage = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const user = useAppSelector(selectUser);

  const [updateUser, { isLoading }] = useUpdateUserMutation();
  const { values, handleChange, setValues } = useForm(INITIAL_VALUES);

  useEffect(() => {
    if (user) {
      setValues((prev) => ({
        ...prev,
        email: user.email,
        name: user.name,
      }));
    }
  }, [user, setValues]);

  const actionsToggle = useToggle();
  const passwordToggle = useToggle(true);

  return (
    <div>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();

          updateUser(values)
            .unwrap()
            .then((response) => {
              dispatch(setUser(response.user));
              actionsToggle.off();
            })
            .catch(console.error);
        }}
      >
        <Input
          placeholder="Имя"
          value={values.name ?? ''}
          name="name"
          onChange={(event) => {
            handleChange(event);
            actionsToggle.on();
          }}
        />
        <Input
          placeholder="E-mail"
          value={values.email ?? ''}
          name="email"
          onChange={(event) => {
            handleChange(event);
            actionsToggle.on();
          }}
        />
        <Input
          icon="ShowIcon"
          placeholder="Пароль"
          name="password"
          value={values.password ?? ''}
          type={passwordToggle.isOn ? 'password' : 'text'}
          onIconClick={passwordToggle.toggle}
          onChange={(event) => {
            handleChange(event);
            actionsToggle.on();
          }}
        />

        {actionsToggle.isOn && (
          <div className={styles.actions}>
            <Button disabled={isLoading} htmlType="submit">
              Сохранить
            </Button>
            <Button
              disabled={isLoading}
              htmlType="button"
              onClick={() => {
                setValues({ ...INITIAL_VALUES, ...user });
                actionsToggle.off();
              }}
            >
              Отмена
            </Button>
          </div>
        )}
      </form>
      <p
        className={clsx(
          styles.hint,
          'mt-20 text text_type_main-small text_color_inactive'
        )}
      >
        В этом разделе вы можете
        <br />
        изменить свои персональные данные
      </p>
    </div>
  );
};

export const ProfileOrderPage = (): React.JSX.Element => {
  const location = useLocation();
  const accessToken = Cookies.get('accessToken')?.replace('Bearer ', '');

  const { data: feedData } = useGetUserFeedQuery(accessToken ?? skipToken);
  const { isLoading, isError, data } = getFeedData(feedData);

  const orders = useMemo(() => {
    const reversedOrders = [...data.orders];
    reversedOrders.reverse();
    return reversedOrders;
  }, [data.orders]);

  return (
    <div className="pb-5">
      {isLoading && <Preloader />}
      {!isLoading && isError && (
        <p className="text text_type_main-medium">Что-то пошло не так</p>
      )}
      {!isLoading && !isError && (
        <ul className={clsx(styles.orderList, 'custom-scroll')}>
          {orders.length ? (
            orders.map((item) => (
              <li key={item._id}>
                <Link
                  className={styles.link}
                  to={`${item._id}`}
                  state={{ backgroundLocation: location }}
                >
                  <OrderCard key={item._id} item={item} showStatus />
                </Link>
              </li>
            ))
          ) : (
            <li>
              <p className="text text_type_main-medium">Пусто</p>
            </li>
          )}
        </ul>
      )}
    </div>
  );
};

export const ProfilePage = (): React.JSX.Element => {
  const [logout] = useLogoutMutation();

  return (
    <PageLayout className="pt-30 pr-30 pl-30">
      <div className={styles.content}>
        <div>
          <ul className={styles.menu}>
            <li>
              <NavLink end className={styles.link} to="/profile">
                {({ isActive }) => (
                  <span
                    className={clsx('text text_type_main-medium', {
                      text_color_inactive: !isActive,
                    })}
                  >
                    Профиль
                  </span>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink className={styles.link} to="/profile/orders">
                {({ isActive }) => (
                  <span
                    className={clsx('text text_type_main-medium', {
                      text_color_inactive: !isActive,
                    })}
                  >
                    История заказов
                  </span>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                className={styles.link}
                onClick={() => {
                  logout().unwrap().catch(console.error);
                  // TODO redirect
                }}
                to=""
              >
                {() => (
                  <span
                    className={clsx('text text_type_main-medium', {
                      text_color_inactive: true,
                    })}
                  >
                    Выход
                  </span>
                )}
              </NavLink>
            </li>
          </ul>
        </div>

        <Outlet />
      </div>
    </PageLayout>
  );
};
