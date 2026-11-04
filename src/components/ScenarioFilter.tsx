import React, { useState } from 'react';
import { Button } from 'react-bootstrap';

export interface ScenarioFilterValues {
  maxUsageDurationHours: number; // Фильтр по времени использования (от 0 до 24 ч)
}

interface ScenarioFilterProps {
  initialMaxHours: number;
  onApplyFilter: (maxHours: number) => void;
}

export const ScenarioFilter: React.FC<ScenarioFilterProps> = ({
  initialMaxHours,
  onApplyFilter,
}) => {
  const [sliderValue, setSliderValue] = useState<number>(initialMaxHours);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyFilter(sliderValue);
  };

  return (
    <form className="time-filter-form" onSubmit={handleSubmit}>
      <label htmlFor="max-hours-range" className="time-filter-label">
        Время использования не более, ч
      </label>

      <div className="time-filter-controls">
        <div className="time-range-box">
          <div className="time-range-labels">
            <span>0</span>
            <span>24</span>
          </div>
          <input
            id="max-hours-range"
            type="range"
            min={0}
            max={24}
            step={1}
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="time-range-input"
            aria-label="Максимальное время использования, часы"
          />
        </div>

        <Button type="submit" className="time-filter-btn">
          Искать
        </Button>
      </div>
    </form>
  );
};
