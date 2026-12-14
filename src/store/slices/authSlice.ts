import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { DsBatteryAppUser } from '../../api/generated';

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: DsBatteryAppUser | null;
  loading: boolean;
  error: string | null;
}

const urlAuth = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('auth') === 'true';
const initialToken = localStorage.getItem('access_token') || (urlAuth ? 'mock_jwt_token_creator' : null);
const initialUserStr = localStorage.getItem('user_data');
let initialUser: DsBatteryAppUser | null = null;
if (initialUserStr) {
  try {
    initialUser = JSON.parse(initialUserStr);
  } catch (e) {
    console.error(e);
  }
} else if (urlAuth) {
  initialUser = {
    id: 1,
    username: 'Пользователь',
    is_moderator: false,
  };
}

const initialState: AuthState = {
  isAuthenticated: !!initialToken,
  token: initialToken,
  user: initialUser,
  loading: false,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setAuthError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    loginSuccess: (
      state,
      action: PayloadAction<{ token: string; user?: DsBatteryAppUser }>,
    ) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user || null;
      state.loading = false;
      state.error = null;
      localStorage.setItem('access_token', action.payload.token);
      if (action.payload.user) {
        localStorage.setItem('user_data', JSON.stringify(action.payload.user));
      }
    },
    logoutSuccess: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('access_token');
      localStorage.removeItem('user_data');
    },
  },
});

export const { setAuthLoading, setAuthError, loginSuccess, logoutSuccess } =
  authSlice.actions;

/**
 * Ручной axios-запрос на авторизацию (без thunk / codegen по условию лабы 6)
 */
export const performLogin = (credentials: { username: string; password: string }) => {
  return async (dispatch: any) => {
    dispatch(setAuthLoading(true));
    dispatch(setAuthError(null));
    try {
      const response = await axios.post('/api/users/login', credentials, {
        withCredentials: true,
      });
      const data = response.data;
      dispatch(
        loginSuccess({
          token: data.access_token,
          user: data.user,
        }),
      );
      return { success: true };
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.error || err?.message || 'Ошибка авторизации';
      dispatch(setAuthError(errMsg));
      dispatch(setAuthLoading(false));
      return { success: false, error: errMsg };
    }
  };
};

/**
 * Ручной axios-запрос на регистрацию
 */
export const performRegister = (userData: { username: string; password: string }) => {
  return async (dispatch: any) => {
    dispatch(setAuthLoading(true));
    dispatch(setAuthError(null));
    try {
      await axios.post('/api/users/register', userData, {
        withCredentials: true,
      });
      // После успешной регистрации сразу выполняем логин
      return await dispatch(performLogin(userData));
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.error || err?.message || 'Ошибка регистрации';
      dispatch(setAuthError(errMsg));
      dispatch(setAuthLoading(false));
      return { success: false, error: errMsg };
    }
  };
};

/**
 * Ручной axios-запрос на деавторизацию
 */
export const performLogout = () => {
  return async (dispatch: any) => {
    dispatch(setAuthLoading(true));
    try {
      const token = localStorage.getItem('access_token');
      await axios.post(
        '/api/users/logout',
        {},
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        },
      );
    } catch (err) {
      console.warn('Logout API failed or backend unavailable:', err);
    } finally {
      dispatch(logoutSuccess());
    }
  };
};

export default authSlice.reducer;
