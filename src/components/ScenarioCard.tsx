import React from 'react';
import { Card } from 'react-bootstrap';
import { BatteryScenario } from '../types/batteryScenario';
import { DefaultScenarioImage } from './DefaultMedia';

interface ScenarioCardProps {
  scenario: BatteryScenario;
  onClick: (scenario: BatteryScenario) => void;
  onDelete?: (e: React.MouseEvent, scenarioId: number) => void;
}

/**
 * Карточка сценария использования батареи для страницы-каталога (плитки).
 * В точности соответствует разметке и стилям из сценария шаблона Go / оригинального CSS:
 * .scenario-card-wrapper { ... padding: 14px 15px 10px; }
 * .card-image { width: calc(100% + 2px); height: 126px; border-radius: 8px; overflow: hidden; }
 * .card-info { padding-top: 8px; }
 */
export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  scenario,
  onClick,
  onDelete,
}) => {
  return (
    <div className="scenario-card-wrapper">
      <Card
        className="scenario-card"
        onClick={() => onClick(scenario)}
        tabIndex={0}
        role="button"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onClick(scenario);
          }
        }}
      >
        <div className="card-image">
          <DefaultScenarioImage
            src={scenario.image_url}
            alt={scenario.scenario_title}
            className="card-thumb-img"
          />
        </div>

        <div className="card-info">
          <h3 className="card-title">{scenario.scenario_title}</h3>
          <p className="card-capacity">
            Время: {scenario.usage_duration_hours} ч | {scenario.battery_drain_mah} мА*ч
          </p>

          <div className="card-likes">
            <svg viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M1.56479 2.39991C1.19694 2.93478 1.00001 3.56865 1 4.21779C1 5.55947 1.87507 6.55114 2.75013 7.42615L5.96338 10.5365C6.07366 10.66 6.20894 10.7585 6.36025 10.8257C6.51155 10.8928 6.67542 10.927 6.84095 10.926C7.00649 10.9249 7.1699 10.8887 7.32035 10.8196C7.47079 10.7506 7.60481 10.6503 7.71352 10.5254L10.9174 7.42615C11.7925 6.55114 12.6676 5.55363 12.6676 4.21779C12.6707 3.56722 12.4755 2.93115 12.1082 2.39421C11.7408 1.85728 11.2186 1.44496 10.6111 1.21212C10.0036 0.979291 9.33953 0.936993 8.70738 1.09086C8.07522 1.24472 7.50492 1.58745 7.07238 2.07343C7.04182 2.10611 7.00487 2.13216 6.96383 2.14997C6.92279 2.16778 6.87852 2.17697 6.83378 2.17697C6.78904 2.17697 6.74478 2.16778 6.70373 2.14997C6.66269 2.13216 6.62574 2.10611 6.59518 2.07343C6.16128 1.59059 5.59111 1.25072 4.95998 1.0987C4.32885 0.946681 3.66645 0.989671 3.06026 1.22199C2.45408 1.45431 1.93263 1.86503 1.56479 2.39991Z"
                stroke="var(--accent-color)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span>{scenario.likes_count}</span>
          </div>
        </div>
      </Card>

      {/* Кнопка удаления с иконкой корзины — только если передан обработчик (создатель/модератор) */}
      {onDelete && (
        <button
          type="button"
          className="delete-scenario-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(e, scenario.id);
          }}
          aria-label="Удалить сценарий"
          title="Удалить"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      )}
    </div>
  );
};
