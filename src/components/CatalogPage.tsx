import React, { useMemo } from 'react';
import { BatteryScenario } from '../types/batteryScenario';
import { ScenarioCard } from './ScenarioCard';
import { ScenarioFilter } from './ScenarioFilter';

interface CatalogPageProps {
  scenarios: BatteryScenario[];
  maxHoursFilter: number;
  onFilterApply: (maxHours: number) => void;
  onScenarioSelect: (scenario: BatteryScenario) => void;
  onDeleteScenario?: (scenarioId: number) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  scenarios,
  maxHoursFilter,
  onFilterApply,
  onScenarioSelect,
  onDeleteScenario,
}) => {
  // Фильтрация сценариев: исключаем 'deleted' и фильтруем по maxHours
  const filteredScenarios = useMemo(() => {
    return scenarios
      .filter((scenario) => scenario.scenario_status === 'published')
      .filter((scenario) => {
        if (maxHoursFilter <= 0 || maxHoursFilter >= 24) return true;
        return scenario.usage_duration_hours <= maxHoursFilter;
      });
  }, [scenarios, maxHoursFilter]);

  return (
    <div className="catalog-page">
      {/* Форма фильтрации */}
      <ScenarioFilter
        initialMaxHours={maxHoursFilter}
        onApplyFilter={onFilterApply}
      />

      {/* Сетка карточек в 2 колонки */}
      <div className="scenarios-grid">
        {filteredScenarios.length > 0 ? (
          filteredScenarios.map((scenario) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              onClick={onScenarioSelect}
              onDelete={(_, id) => {
                if (onDeleteScenario) onDeleteScenario(id);
              }}
            />
          ))
        ) : (
          <div className="empty-state-notice">
            <p className="mb-2">Сценарии не найдены</p>
            <button
              type="button"
              className="btn btn-sm btn-outline-info"
              onClick={() => onFilterApply(24)}
            >
              Показать все
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
