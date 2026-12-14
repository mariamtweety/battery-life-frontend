import React from 'react';

export type ActiveTabKey = 'feed' | 'add' | 'catalog' | 'login';

interface BottomTabBarProps {
  activeTab: ActiveTabKey;
  onTabChange: (tab: ActiveTabKey) => void;
  onLogout: () => void;
  isAuthenticated: boolean;
}

/**
 * Навигационная панель navbar снизу из 4 пунктов:
 * 1) Лента (доступна всем)
 * 2) Добавить (доступна авторизованному создателю)
 * 3) Плитка / Сценарии (доступна всем)
 * 4) Вход (открывает страницу авторизации) / Выход (сразу выходит из аккаунта)
 */
export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onTabChange,
  onLogout,
  isAuthenticated,
}) => {
  return (
    <nav className="bottom-tab-bar" aria-label="Основная навигация">
      <div className="bottom-tabs">
        {/* 1. Лента */}
        <button
          type="button"
          className={`tab-btn ${activeTab === 'feed' ? 'active' : ''}`}
          onClick={() => onTabChange('feed')}
          aria-label="Вкладка Лента"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
          </svg>
          <span>Лента</span>
        </button>

        {/* 2. Добавить */}
        <button
          type="button"
          className={`tab-btn ${activeTab === 'add' ? 'active' : ''} ${
            !isAuthenticated ? 'disabled' : ''
          }`}
          disabled={!isAuthenticated}
          onClick={() => onTabChange('add')}
          aria-label="Вкладка Добавить"
          title={
            isAuthenticated
              ? 'Добавить сценарий'
              : 'Доступно только авторизованному создателю'
          }
        >
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
          <span>Добавить</span>
        </button>

        {/* 3. Плитка карточек / Сценарии */}
        <button
          type="button"
          className={`tab-btn ${activeTab === 'catalog' ? 'active' : ''}`}
          onClick={() => onTabChange('catalog')}
          aria-label="Вкладка Сценарии"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <path d="M9 2v3h6V2" />
          </svg>
          <span>Сценарии</span>
        </button>

        {/* 4. Вход / Выход */}
        <button
          type="button"
          className={`tab-btn ${activeTab === 'login' && !isAuthenticated ? 'active' : ''}`}
          onClick={() => (isAuthenticated ? onLogout() : onTabChange('login'))}
          aria-label={isAuthenticated ? 'Выход из аккаунта' : 'Вкладка Вход'}
          title={isAuthenticated ? 'Выйти из аккаунта' : 'Вход в систему'}
        >
          {isAuthenticated ? (
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
          )}
          <span>{isAuthenticated ? 'Выход' : 'Вход'}</span>
        </button>
      </div>
    </nav>
  );
};
