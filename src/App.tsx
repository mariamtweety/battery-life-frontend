import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import {
  fetchBatteryScenariosThunk,
  fetchBatteryScenarioFeedThunk,
  setActiveScenarioId,
} from './store/slices/scenarioSlice';
import { performLogout } from './store/slices/authSlice';
import { resetFilter } from './store/slices/filterSlice';
import { BatteryScenario } from './types/batteryScenario';
import { FeedPage } from './components/FeedPage';
import { CatalogPage } from './components/CatalogPage';
import { AddScenarioPage } from './components/AddScenarioPage';
import { AuthPage } from './components/AuthPage';
import { BottomTabBar, ActiveTabKey } from './components/BottomTabBar';
import { LoadingOverlay } from './components/LoadingOverlay';

export const App: React.FC = () => {
  const dispatch = useAppDispatch();

  // Состояние из Redux
  const scenarios = useAppSelector((state) => state.batteryScenarios.items);
  const activeScenarioId = useAppSelector(
    (state) => state.batteryScenarios.activeScenarioId,
  );
  const scenariosLoading = useAppSelector(
    (state) => state.batteryScenarios.loading,
  );
  const authLoading = useAppSelector((state) => state.auth.loading);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const maxHoursFilter = useAppSelector((state) => state.filter.maxHours);

  // Текущая вкладка в приложении: поддерживаем ?tab=feed|catalog|add|login из URL
  const initialTab = (new URLSearchParams(window.location.search).get('tab') as ActiveTabKey) || 'catalog';
  const [activeTab, setActiveTab] = useState<ActiveTabKey>(initialTab);

  // Загружаем сценарии при старте и при изменении фильтра
  useEffect(() => {
    dispatch(fetchBatteryScenariosThunk({ maxHours: maxHoursFilter }));
  }, [dispatch, maxHoursFilter]);

  // Загружаем данные для ленты при смене активного сценария
  useEffect(() => {
    if (activeScenarioId) {
      dispatch(fetchBatteryScenarioFeedThunk(activeScenarioId));
    }
  }, [dispatch, activeScenarioId]);

  // Список только опубликованных сценариев (для навигации в ленте)
  const publishedScenarios = scenarios.filter(
    (s) => s.scenario_status === 'published',
  );

  // Переключение на следующий сценарий в ленте
  const handleNextScenario = () => {
    const currentIndex = publishedScenarios.findIndex(
      (s) => s.id === activeScenarioId,
    );
    if (currentIndex === -1 || currentIndex === publishedScenarios.length - 1) {
      const firstId = publishedScenarios[0]?.id || 1;
      dispatch(setActiveScenarioId(firstId));
    } else {
      dispatch(setActiveScenarioId(publishedScenarios[currentIndex + 1].id));
    }
  };

  // Выбор карточки на странице каталога -> переход в ленту
  const handleScenarioSelect = (scenario: BatteryScenario) => {
    dispatch(setActiveScenarioId(scenario.id));
    setActiveTab('feed');
  };

  // Выход из аккаунта прямо из навбара, без перехода на какую-либо страницу
  const handleLogout = async () => {
    await dispatch(performLogout());
    dispatch(resetFilter());
    dispatch(fetchBatteryScenariosThunk({ maxHours: 24 }));
  };

  // Вкладка «Добавить» недоступна гостю, вкладка «Вход» — авторизованному
  useEffect(() => {
    if (!isAuthenticated && activeTab === 'add') {
      setActiveTab('catalog');
    }
    if (isAuthenticated && activeTab === 'login') {
      setActiveTab('catalog');
    }
  }, [isAuthenticated, activeTab]);

  // Синхронизация заголовка страницы
  useEffect(() => {
    const current = scenarios.find((s) => s.id === activeScenarioId);
    if (activeTab === 'feed' && current) {
      document.title = `Лента: ${current.scenario_title} | Battery Life`;
    } else if (activeTab === 'add') {
      document.title = 'Добавить сценарий | Battery Life';
    } else if (activeTab === 'login') {
      document.title = 'Вход | Battery Life';
    } else {
      document.title = 'Сценарии | Расчет времени работы от аккумулятора';
    }
  }, [activeTab, activeScenarioId, scenarios]);

  return (
    <div className="mobile-app-wrapper">
      {/* Глобальный оверлей блокировки интерфейса во время сетевых запросов */}
      <LoadingOverlay show={scenariosLoading || authLoading} />

      {/* 1. Страница «Лента» */}
      {activeTab === 'feed' && (
        <FeedPage onNextScenario={handleNextScenario} />
      )}

      {/* 2. Страница «Добавить» */}
      {activeTab === 'add' && (
        <AddScenarioPage
          onSuccess={() => {
            setActiveTab('catalog');
          }}
        />
      )}

      {/* 3. Страница «Плитка / Сценарии» */}
      {activeTab === 'catalog' && (
        <CatalogPage onScenarioSelect={handleScenarioSelect} />
      )}

      {/* 4. Страница «Вход» (только для гостя) */}
      {activeTab === 'login' && !isAuthenticated && (
        <AuthPage
          onSuccessRedirect={() => {
            dispatch(fetchBatteryScenariosThunk({ maxHours: maxHoursFilter }));
            setActiveTab('catalog');
          }}
        />
      )}

      {/* Нижняя навигационная панель */}
      <BottomTabBar
        activeTab={activeTab}
        onTabChange={(tab) => {
          // Если не авторизован, вкладка 'add' недоступна
          if (tab === 'add' && !isAuthenticated) {
            return;
          }
          setActiveTab(tab);
        }}
        onLogout={handleLogout}
        isAuthenticated={isAuthenticated}
      />
    </div>
  );
};

export default App;
