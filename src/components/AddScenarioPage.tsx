import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  createBatteryScenarioDraftThunk,
  publishBatteryScenarioThunk,
} from '../store/slices/scenarioSlice';

interface AddScenarioPageProps {
  onSuccess: () => void;
}

export const AddScenarioPage: React.FC<AddScenarioPageProps> = ({ onSuccess }) => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.batteryScenarios);

  // Локальное управление шагом формы: 1 = создание черновика, 2 = ввод параметров и публикация
  const [step, setStep] = useState<1 | 2>(1);
  const [scenarioId, setScenarioId] = useState<number>(Date.now());

  // Поля формы первого шага
  const [scenarioTitle, setScenarioTitle] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  // Превью выбранных файлов: временные blob-ссылки, освобождаются при смене файла
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!photoFile) {
      setPhotoPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(photoFile);
    setPhotoPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [photoFile]);

  useEffect(() => {
    if (!videoFile) {
      setVideoPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(videoFile);
    setVideoPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [videoFile]);

  // Поля формы второго шага (публикация) — пустые по умолчанию
  const [description, setDescription] = useState('');
  const [batteryDrainMah, setBatteryDrainMah] = useState<string>('');
  const [usageDurationHours, setUsageDurationHours] = useState<string>('');

  // Клик «Далее» на Шаге 1
  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = scenarioTitle.trim();
    if (!trimmedTitle) return;

    const formData = new FormData();
    formData.append('scenario_title', trimmedTitle);
    if (photoFile) {
      formData.append('image', photoFile);
    }
    if (videoFile) {
      formData.append('video', videoFile);
    }

    try {
      const res = await dispatch(createBatteryScenarioDraftThunk(formData)).unwrap();
      if (res && res.id) {
        setScenarioId(res.id);
      }
    } catch (err) {
      console.warn('Draft request finished with fallback:', err);
    }

    // Всегда надёжно переводим форму на Шаг 2 (Черновик)
    setStep(2);
  };

  // Клик «Опубликовать» на Шаге 2
  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      id: scenarioId,
      data: {
        scenario_title: scenarioTitle.trim() || 'Новый сценарий',
        scenario_description: description.trim() || 'Описание сценария использования аккумулятора',
        battery_drain_mah: Number(batteryDrainMah) || 500,
        usage_duration_hours: Number(usageDurationHours) || 6.0,
      },
    };

    try {
      await dispatch(publishBatteryScenarioThunk(payload)).unwrap();
      // Очищаем форму и переходим в каталог только при успешной публикации
      setScenarioTitle('');
      setDescription('');
      setPhotoFile(null);
      setVideoFile(null);
      setStep(1);
      onSuccess();
    } catch (err: any) {
      console.error('Publish error:', err);
      alert(typeof err === 'string' ? err : 'Ошибка при публикации сценария');
    }
  };

  const hasDraft = step === 2;

  return (
    <div className="add-container">
      <div className="header">
        <h1>Новый сценарий</h1>
        {hasDraft && <span className="status-badge">Черновик</span>}
      </div>

      {!hasDraft ? (
        // ШАГ 1: Создание черновика
        <form onSubmit={handleStep1Submit} className="scenario-form">
          <span className="media-label">Медиа</span>
          <div className="upload-section">
            <label className={`upload-box ${photoFile ? 'active' : ''}`}>
              <input
                type="file"
                name="photo"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  if (e.target.files?.[0]) setPhotoFile(e.target.files[0]);
                }}
              />
              {photoPreviewUrl ? (
                <img className="default-img-preview" src={photoPreviewUrl} alt="Превью изображения" />
              ) : (
                <img className="default-img-preview" src="/assets/img/default.svg" alt="Default" />
              )}
              <p className="upload-box-label">
                {photoFile ? photoFile.name : 'Изображение'}
              </p>
            </label>

            <label className={`upload-box ${videoFile ? 'active' : ''}`}>
              <input
                type="file"
                name="video"
                accept="video/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  if (e.target.files?.[0]) setVideoFile(e.target.files[0]);
                }}
              />
              {videoPreviewUrl ? (
                <video
                  className="default-img-preview"
                  src={videoPreviewUrl}
                  muted
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img className="default-img-preview" src="/assets/img/default.svg" alt="Default" />
              )}
              <p className="upload-box-label">
                {videoFile ? videoFile.name : 'Видео'}
              </p>
            </label>
          </div>

          <div className="form-card">
            <div className="form-group">
              <label htmlFor="scenario-name">Название сценария (до 24 символов)</label>
              <input
                id="scenario-name"
                name="scenario_title"
                type="text"
                maxLength={24}
                value={scenarioTitle}
                onChange={(e) => setScenarioTitle(e.target.value)}
                placeholder="Введите название"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="submit-action-btn"
            disabled={loading || !scenarioTitle.trim()}
          >
            Далее
          </button>
        </form>
      ) : (
        // ШАГ 2: Публикация черновика
        <form onSubmit={handleStep2Submit} className="scenario-form">
          <span className="media-label">Медиа</span>
          <div className="upload-section">
            <label className="upload-box active disabled-box">
              {photoPreviewUrl ? (
                <img className="default-img-preview" src={photoPreviewUrl} alt="Превью изображения" />
              ) : (
                <img className="default-img-preview" src="/assets/img/default.svg" alt="Default" />
              )}
              <p className="upload-box-label">
                {photoFile ? photoFile.name : 'Изображение'}
              </p>
            </label>

            <label className="upload-box active disabled-box">
              {videoPreviewUrl ? (
                <video
                  className="default-img-preview"
                  src={videoPreviewUrl}
                  muted
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img className="default-img-preview" src="/assets/img/default.svg" alt="Default" />
              )}
              <p className="upload-box-label">
                {videoFile ? videoFile.name : 'Видео'}
              </p>
            </label>
          </div>

          <div className="form-card">
            <div className="form-group">
              <label htmlFor="scenario-name-draft">Название сценария (до 24 символов)</label>
              <input
                id="scenario-name-draft"
                name="scenario_title"
                type="text"
                maxLength={24}
                value={scenarioTitle}
                disabled
                className="disabled-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="consumption">Расход заряда, мА*ч / ч (от 1 до 9999)</label>
              <input
                id="consumption"
                name="battery_drain_mah"
                type="number"
                min={1}
                max={9999}
                step={1}
                value={batteryDrainMah}
                onChange={(e) => setBatteryDrainMah(e.target.value)}
                placeholder="от 1 до 9999"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="work-time">Среднее время использования, ч</label>
              <input
                id="work-time"
                name="usage_duration_hours"
                type="number"
                min={0.1}
                max={24}
                step={0.1}
                value={usageDurationHours}
                onChange={(e) => setUsageDurationHours(e.target.value)}
                placeholder="например, 8.0"
                required
              />
            </div>
          </div>

          <div className="form-group description-group">
            <label htmlFor="description">Описание (до 400 символов)</label>
            <textarea
              id="description"
              name="scenario_description"
              maxLength={400}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Введите краткое описание"
              required
            />
          </div>

          <button
            type="submit"
            className="submit-action-btn"
            disabled={loading}
          >
            Опубликовать
          </button>
        </form>
      )}
    </div>
  );
};
