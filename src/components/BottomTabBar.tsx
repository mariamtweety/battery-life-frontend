import React from 'react';

export type ActiveTabKey = 'feed' | 'add' | 'catalog' | 'login';

interface BottomTabBarProps {
  activeTab: ActiveTabKey;
  onTabChange: (tab: ActiveTabKey) => void;
}

/**
 * Навигационная панель navbar снизу из 4 пунктов:
 * 1) Лента (доступна для гостя)
 * 2) Добавить (недоступна для гостя в лр5, disabled)
 * 3) Плитка / Сценарии (доступна для гостя)
 * 4) Вход (недоступна для гостя в лр5, disabled)
 */
export const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="bottom-tab-bar" aria-label="Основная навигация">
      <div className="bottom-tabs">
        {/* 1. Лента (активна/доступна) */}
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

        {/* 2. Добавить (недоступно для гостя в ЛР5) */}
        <button
          type="button"
          className="tab-btn disabled"
          disabled
          aria-label="Вкладка Добавить (требуется авторизация)"
          title="Доступно только авторизованному создателю"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
          <span>Добавить</span>
        </button>

        {/* 3. Плитка карточек / Сценарии (активна/доступна) */}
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

        {/* 4. Вход (недоступно для гостя в ЛР5) */}
        <button
          type="button"
          className="tab-btn disabled"
          disabled
          aria-label="Вкладка Вход (в разработке для ЛР6)"
          title="Вход в систему (будет реализован в ЛР6)"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
          <span>Вход</span>
        </button>
      </div>
    </nav>
  );
};
