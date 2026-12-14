import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleBatteryScenarioLikeThunk } from '../store/slices/scenarioSlice';
import { DefaultScenarioVideo } from './DefaultMedia';

interface FeedPageProps {
  onNextScenario: () => void;
}

/**
 * Страница "Лента" сценариев автономной работы.
 * Интегрирована с Redux Toolkit и асинхронными thunk-действиями.
 */
export const FeedPage: React.FC<FeedPageProps> = ({ onNextScenario }) => {
  const dispatch = useAppDispatch();
  const scenarios = useAppSelector((state) => state.batteryScenarios.items);
  const activeScenarioId = useAppSelector((state) => state.batteryScenarios.activeScenarioId);
  const [likedScenarioIds, setLikedScenarioIds] = useState<Set<number>>(new Set());
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState<boolean>(false);

  const publishedScenarios = scenarios.filter((s) => s.scenario_status === 'published');
  const currentScenario =
    publishedScenarios.find((s) => s.id === activeScenarioId) || publishedScenarios[0];

  if (!currentScenario) {
    return (
      <div className="feed-page d-flex align-items-center justify-content-center text-center p-4">
        <div>
          <h4>Нет доступных сценариев</h4>
          <p className="text-secondary">Опубликованные сценарии не найдены</p>
        </div>
      </div>
    );
  }

  const isLikedLocally = likedScenarioIds.has(currentScenario.id);

  const handleLike = () => {
    dispatch(toggleBatteryScenarioLikeThunk(currentScenario.id));
    setLikedScenarioIds((prev) => {
      const next = new Set(prev);
      if (next.has(currentScenario.id)) {
        next.delete(currentScenario.id);
      } else {
        next.add(currentScenario.id);
      }
      return next;
    });
  };

  const isLongDescription = currentScenario.scenario_description.length > 85;
  const shortDescriptionText = isLongDescription
    ? `${currentScenario.scenario_description.slice(0, 85)}...`
    : currentScenario.scenario_description;

  return (
    <div className="feed-page">
      {/* Фоновое видео сценария */}
      <div className="video-container">
        <DefaultScenarioVideo
          key={currentScenario.id}
          src={currentScenario.video_url}
          className="bg-video"
        />
      </div>

      {/* Боковая панель действий справа */}
      <div className="feed-actions-sidebar">
        {/* Кнопка Лайк */}
        <button
          type="button"
          className={`feed-like-action ${isLikedLocally ? 'liked' : ''}`}
          onClick={handleLike}
          aria-label="Поставить лайк сценарию"
          title="Нравится"
        >
          <svg width="32" height="28" viewBox="0 0 32 27" fill="none">
            <path
              d="M2.4522 4.52586C1.50639 5.87301 1.00003 7.46949 1 9.10444C1 12.4836 3.24999 14.9813 5.49999 17.1851L13.762 25.019C14.0455 25.33 14.3933 25.5782 14.7824 25.7474C15.1714 25.9165 15.5928 26.0026 16.0184 25.9999C16.444 25.9973 16.8642 25.906 17.251 25.732C17.6378 25.5581 17.9825 25.3055 18.2619 24.9911L26.4999 17.1851C28.7499 14.9813 30.9999 12.469 30.9999 9.10444C31.0079 7.46591 30.5062 5.86386 29.5616 4.51152C28.617 3.15917 27.2743 2.12068 25.7122 1.53426C24.1502 0.947843 22.4428 0.841308 20.8174 1.22884C19.192 1.61637 17.7256 2.47958 16.6135 3.70359C16.5349 3.78589 16.4399 3.8515 16.3343 3.89635C16.2288 3.94121 16.115 3.96435 16 3.96435C15.8849 3.96435 15.7711 3.94121 15.6656 3.89635C15.56 3.8515 15.465 3.78589 15.3865 3.70359C14.2708 2.48749 12.8048 1.63147 11.182 1.24859C9.55921 0.86571 7.85603 0.973986 6.2974 1.55912C4.73876 2.14425 3.398 3.1787 2.4522 4.52586Z"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="feed-like-count">{currentScenario.likes_count}</span>
        </button>

        {/* Кнопка Следующий */}
        <button
          type="button"
          className="feed-next-btn"
          onClick={() => {
            setIsDescriptionExpanded(false);
            onNextScenario();
          }}
          aria-label="Перейти к следующему сценарию"
          title="Следующий сценарий"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </button>
      </div>

      {/* Оверлей снизу: Заголовок, описание и теги */}
      <div className="feed-content-overlay">
        <h2 className="feed-scenario-title">{currentScenario.scenario_title}</h2>

        <p className="feed-description-text">
          {isDescriptionExpanded
            ? currentScenario.scenario_description
            : shortDescriptionText}
          {isLongDescription && (
            <button
              type="button"
              className="feed-expand-btn"
              onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
            >
              {isDescriptionExpanded ? '... меньше' : '... ещё'}
            </button>
          )}
        </p>

        {/* Теги по предметной области */}
        <div className="feed-tags-row">
          <span className="feed-badge">
            Расход = {currentScenario.battery_drain_mah} мА*ч
          </span>
          <span className="feed-badge">
            Время использования = {currentScenario.usage_duration_hours} ч
          </span>
        </div>
      </div>
    </div>
  );
};
