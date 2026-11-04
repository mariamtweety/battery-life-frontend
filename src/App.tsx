import React, { useState, useEffect } from 'react';
import { mockBatteryScenarios } from './data/mockBatteryScenarios';
import { BatteryScenario } from './types/batteryScenario';
import { FeedPage } from './components/FeedPage';
import { CatalogPage } from './components/CatalogPage';
import { BottomTabBar, ActiveTabKey } from './components/BottomTabBar';

export const App: React.FC = () => {
  // Коллекция mock-объектов сценариев
  const [scenarios, setScenarios] = useState<BatteryScenario[]>(mockBatteryScenarios);

  // Текущая активная вкладка: 'feed' (лента) или 'catalog' (плитка)
  const [activeTab, setActiveTab] = useState<ActiveTabKey>('catalog');

  // ID сценария, выбранного для просмотра в ленте
  // Сценарий по умолчанию для ленты — «Игры / Gaming» (id: 3)
  const [activeScenarioId, setActiveScenarioId] = useState<number>(3);

  // Состояние лайков гостя в сессии
  const [likedScenarioIds, setLikedScenarioIds] = useState<Set<number>>(new Set());

  // Состояние фильтрации по времени использования (по умолчанию 24 ч — отображать все)
  const [maxHoursFilter, setMaxHoursFilter] = useState<number>(24);

  // Список только опубликованных сценариев (для навигации в ленте)
  const publishedScenarios = scenarios.filter((s) => s.scenario_status === 'published');

  // Хук переключения на следующий сценарий в ленте
  const handleNextScenario = () => {
    const currentIndex = publishedScenarios.findIndex((s) => s.id === activeScenarioId);
    if (currentIndex === -1 || currentIndex === publishedScenarios.length - 1) {
      setActiveScenarioId(publishedScenarios[0]?.id || 1);
    } else {
      setActiveScenarioId(publishedScenarios[currentIndex + 1].id);
    }
  };

  // Переключение лайка
  const handleLikeToggle = (scenarioId: number) => {
    setLikedScenarioIds((prev) => {
      const next = new Set(prev);
      if (next.has(scenarioId)) {
        next.delete(scenarioId);
      } else {
        next.add(scenarioId);
      }
      return next;
    });
  };

  // Выбор карточки на странице каталога -> переход на ленту с этой карточки
  const handleScenarioSelect = (scenario: BatteryScenario) => {
    setActiveScenarioId(scenario.id);
    setActiveTab('feed');
  };

  // Удаление сценария (логическое переключение статуса на 'deleted')
  const handleDeleteScenario = (scenarioId: number) => {
    setScenarios((prev) =>
      prev.map((s) => (s.id === scenarioId ? { ...s, scenario_status: 'deleted' } : s)),
    );
  };

  // Применение фильтрации по времени использования
  const handleFilterApply = (maxHours: number) => {
    setMaxHoursFilter(maxHours);
  };

  // Синхронизация заголовка страницы через useEffect
  useEffect(() => {
    const current = scenarios.find((s) => s.id === activeScenarioId);
    if (activeTab === 'feed' && current) {
      document.title = `Лента: ${current.scenario_title} | Сценарии батареи`;
    } else {
      document.title = 'Сценарии | Расчет времени работы от аккумулятора';
    }
  }, [activeTab, activeScenarioId, scenarios]);

  return (
    <div className="mobile-app-wrapper">
      {/* Страница «Лента» */}
      {activeTab === 'feed' && (
        <FeedPage
          scenarios={publishedScenarios}
          activeScenarioId={activeScenarioId}
          onNextScenario={handleNextScenario}
          onLikeToggle={handleLikeToggle}
          likedScenarioIds={likedScenarioIds}
        />
      )}

      {/* Страница «Плитка / Сценарии» */}
      {activeTab === 'catalog' && (
        <CatalogPage
          scenarios={scenarios}
          maxHoursFilter={maxHoursFilter}
          onFilterApply={handleFilterApply}
          onScenarioSelect={handleScenarioSelect}
          onDeleteScenario={handleDeleteScenario}
        />
      )}

      {/* Нижняя навигационная панель из 4 пунктов */}
      <BottomTabBar
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab === 'feed' || tab === 'catalog') {
            setActiveTab(tab);
          }
        }}
      />
    </div>
  );
};

export default App;
