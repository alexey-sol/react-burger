import { useAppDispatch } from '@/app/store/hooks';
import { FeedOrderModal } from '@/pages/feed-order-modal/feed-order-modal';
import { FeedOrderPage } from '@/pages/feed-order-page/feed-order-page';
import { FeedPage } from '@/pages/feed-page/feed-page';
import { ForgotPasswordPage } from '@/pages/forgot-password-page/forgot-password-page';
import { Home } from '@/pages/home/home';
import { IngredientDetailsModal } from '@/pages/ingredient-details-modal/ingredient-details-modal';
import { IngredientDetails } from '@/pages/ingredient-details/ingredient-details';
import { LoginPage } from '@/pages/login-page/login-page';
import { NotFoundPage } from '@/pages/not-found-page/not-found-page';
import {
  ProfileSettingsPage,
  ProfileOrderPage,
  ProfilePage,
} from '@/pages/profile-page/profile-page';
import { RegisterPage } from '@/pages/register-page/register-page';
import { ResetPasswordPage } from '@/pages/reset-password-page/reset-password-page';
import { checkUserAuth } from '@/services/user/actions';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { AppHeader } from '../app-header/app-header';
import { ProtectedRoute } from '../protected-route';

import styles from './app.module.css';

type LocationState = {
  backgroundLocation?: string;
};

export const App = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(checkUserAuth());
  }, [dispatch]);

  const location = useLocation();
  const state = location.state as LocationState | null;
  const backgroundLocation = state?.backgroundLocation;

  return (
    <div className={styles.app}>
      <AppHeader />

      <Routes location={backgroundLocation ?? location}>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/ingredients/:id" element={<IngredientDetails />} />
        <Route
          path="/register"
          element={<ProtectedRoute component={<RegisterPage />} onlyUnAuth />}
        />
        <Route
          path="/login"
          element={<ProtectedRoute component={<LoginPage />} onlyUnAuth />}
        />
        <Route
          path="/forgot-password"
          element={<ProtectedRoute component={<ForgotPasswordPage />} onlyUnAuth />}
        />
        <Route
          path="/reset-password"
          element={<ProtectedRoute component={<ResetPasswordPage />} onlyUnAuth />}
        />
        <Route path="/profile" element={<ProtectedRoute component={<ProfilePage />} />}>
          <Route index element={<ProfileSettingsPage />} />
          <Route path="orders">
            <Route index element={<ProfileOrderPage />} />
          </Route>
        </Route>
        <Route
          path="profile/orders/:id"
          element={<ProtectedRoute component={<FeedOrderPage />} />}
        />
        <Route path="/feed">
          <Route index element={<FeedPage />} />
          <Route path=":id" element={<FeedOrderPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/ingredients/:id" element={<IngredientDetailsModal />} />
          <Route path="/feed/:id" element={<FeedOrderModal />} />
          <Route path="/profile/orders/:id" element={<FeedOrderModal />} />
        </Routes>
      )}
    </div>
  );
};

export default App;
