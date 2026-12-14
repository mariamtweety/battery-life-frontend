import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { performLogin, performRegister } from '../store/slices/authSlice';

interface AuthPageProps {
  onSuccessRedirect?: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccessRedirect }) => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    if (mode === 'login') {
      const res = await dispatch(performLogin({ username, password }));
      if (res.success && onSuccessRedirect) {
        onSuccessRedirect();
      }
    } else {
      const res = await dispatch(performRegister({ username, password }));
      if (res.success && onSuccessRedirect) {
        onSuccessRedirect();
      }
    }
  };

  return (
    <div className="add-container auth-page-container">
      <div className="header">
        <h1>{mode === 'login' ? 'Вход в систему' : 'Регистрация'}</h1>
        <span className="status-badge">Гость</span>
      </div>

      <div className="scenario-form">
        {/* Акцентный текст-подзаголовок вместо квадратной картинки */}
        <div className="auth-lead-block">
          <h2 className="auth-lead-title">
            {mode === 'login' ? 'Учётная запись создателя' : 'Новый аккаунт создателя'}
          </h2>
          <p className="auth-lead-subtitle">
            {mode === 'login'
              ? 'Введите логин и пароль для управления сценариями'
              : 'Заполните данные для создания учётной записи'}
          </p>
        </div>

        {error && (
          <div className="auth-error-alert" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-card">
            <div className="form-group">
              <label htmlFor="username">Логин (от 3 символов)</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Введите имя пользователя"
                required
                minLength={3}
                maxLength={50}
                autoComplete="username"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Пароль (от 4 символов)</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                required
                minLength={4}
                maxLength={72}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            </div>
          </div>

          <button
            type="submit"
            className="submit-action-btn"
            disabled={loading}
          >
            {loading
              ? 'Загрузка...'
              : mode === 'login'
              ? 'Войти'
              : 'Зарегистрироваться'}
          </button>

          {/* Переключение режима */}
          <div className="auth-switch-footer">
            <span className="auth-switch-prompt">
              {mode === 'login' ? 'Ещё нет аккаунта?' : 'Уже зарегистрированы?'}
            </span>
            <button
              type="button"
              className="auth-switch-link-btn"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
              }}
            >
              {mode === 'login' ? 'Создать аккаунт' : 'Войти в систему'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
