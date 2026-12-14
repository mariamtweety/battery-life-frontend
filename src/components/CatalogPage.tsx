import React, { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setMaxHours, resetFilter } from '../store/slices/filterSlice';
import {
  deleteBatteryScenarioThunk,
  fetchBatteryScenariosThunk,
} from '../store/slices/scenarioSlice';
import { BatteryScenario } from '../types/batteryScenario';
import { ScenarioCard } from './ScenarioCard';
import { ScenarioFilter } from './ScenarioFilter';

interface CatalogPageProps {
  onScenarioSelect: (scenario: BatteryScenario) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ onScenarioSelect }) => {
  const dispatch = useAppDispatch();
  const scenarios = useAppSelector((state) => state.batteryScenarios.items);
  const maxHoursFilter = useAppSelector((state) => state.filter.maxHours);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  // Фильтрация сценариев: исключаем 'deleted' и фильтруем по maxHours
  const filteredScenarios = useMemo(() => {
    return scenarios
      .filter((scenario) => scenario.scenario_status === 'published')
      .filter((scenario) => {
        if (maxHoursFilter <= 0 || maxHoursFilter >= 24) return true;
        return scenario.usage_duration_hours <= maxHoursFilter;
      });
  }, [scenarios, maxHoursFilter]);

  const handleFilterApply = (maxHours: number) => {
    dispatch(setMaxHours(maxHours));
    dispatch(fetchBatteryScenariosThunk({ maxHours }));
  };

  const handleDelete = async (scenarioId: number) => {
    try {
      await dispatch(deleteBatteryScenarioThunk(scenarioId)).unwrap();
    } catch (err: any) {
      alert(typeof err === 'string' ? err : 'Ошибка при удалении сценария');
    }
  };

  return (
    <div className="catalog-page">
      {/* Форма фильтрации */}
      <ScenarioFilter
        initialMaxHours={maxHoursFilter}
        onApplyFilter={handleFilterApply}
      />

      {/* Сетка карточек в 2 колонки */}
      <div className="scenarios-grid">
        {filteredScenarios.length > 0 ? (
          filteredScenarios.map((scenario) => {
            const canDelete =
              isAuthenticated &&
              (user?.is_moderator || scenario.is_creator || scenario.created_by_user_id === user?.id);

            return (
              <ScenarioCard
                key={scenario.id}
                scenario={scenario}
                onClick={onScenarioSelect}
                onDelete={canDelete ? (_, id) => handleDelete(id) : undefined}
              />
            );
          })
        ) : (
          <div className="empty-state-notice">
            <p className="mb-2">Сценарии не найдены</p>
            <button
              type="button"
              className="show-all-btn"
              onClick={() => {
                dispatch(resetFilter());
                dispatch(fetchBatteryScenariosThunk());
              }}
            >
              Показать все
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
