import { useAppSelector } from '@/app/store/hooks';
import { selectIsAuthChecked, selectUser } from '@/services/user/selectors';
import { Navigate, useLocation } from 'react-router-dom';

import type { FC } from 'react';

type LocationState = {
  from?: { pathname: string };
};

type ProtectedRouteProps = {
  component?: React.ReactNode;
  onlyUnAuth?: boolean;
};

export const ProtectedRoute: FC<ProtectedRouteProps> = ({
  component,
  onlyUnAuth = false,
}) => {
  const isAuthChecked = useAppSelector(selectIsAuthChecked);
  const user = useAppSelector(selectUser);

  const location = useLocation();
  const state = location.state as LocationState | null;

  if (!isAuthChecked) {
    return null;
  }

  if (onlyUnAuth && user) {
    const from = state?.from ?? { pathname: '/' };
    return <Navigate to={from} replace />;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return component;
};
