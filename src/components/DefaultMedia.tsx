import React, { useState, useEffect } from 'react';

// Ресурсы по умолчанию внутри проекта (в соответствии с методичкой для карточек с пустым URL или ошибок)
export const DEFAULT_SCENARIO_IMAGE = '/assets/img/default.svg';
export const DEFAULT_SCENARIO_VIDEO = '/assets/video/default.mp4';

interface DefaultScenarioImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt: string;
}

/**
 * Компонент изображения сценария:
 * При изменении prop `src` синхронизирует состояние и пробует загрузить фото из MinIO.
 * Если URL пустой или ресурс недоступен, подставляется default.svg по методичке.
 */
export const DefaultScenarioImage: React.FC<DefaultScenarioImageProps> = ({
  src,
  alt,
  className,
  ...restProps
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(
    src && src.trim() !== '' ? src : DEFAULT_SCENARIO_IMAGE,
  );
  const [hasError, setHasError] = useState<boolean>(false);

  // Синхронизация при смене prop src (переключение карточек/сценариев)
  useEffect(() => {
    setHasError(false);
    setCurrentSrc(src && src.trim() !== '' ? src : DEFAULT_SCENARIO_IMAGE);
  }, [src]);

  const handleError = () => {
    if (!hasError && currentSrc !== DEFAULT_SCENARIO_IMAGE) {
      setHasError(true);
      setCurrentSrc(DEFAULT_SCENARIO_IMAGE);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
      {...restProps}
    />
  );
};

interface DefaultScenarioVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src?: string;
}

/**
 * Компонент видеоролика сценария:
 * При смене prop `src` (листание ленты "Следующий") синхронизирует видео и запускает его.
 * Если URL пустой или ресурс недоступен, подставляется default.mp4 по методичке.
 */
export const DefaultScenarioVideo: React.FC<DefaultScenarioVideoProps> = ({
  src,
  className,
  ...restProps
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(
    src && src.trim() !== '' ? src : DEFAULT_SCENARIO_VIDEO,
  );

  // Синхронизация при листании ленты
  useEffect(() => {
    setCurrentSrc(src && src.trim() !== '' ? src : DEFAULT_SCENARIO_VIDEO);
  }, [src]);

  const handleVideoError = () => {
    if (currentSrc !== DEFAULT_SCENARIO_VIDEO) {
      setCurrentSrc(DEFAULT_SCENARIO_VIDEO);
    }
  };

  return (
    <video
      key={currentSrc}
      src={currentSrc}
      className={className}
      onError={handleVideoError}
      autoPlay
      muted
      loop
      playsInline
      {...restProps}
    />
  );
};
