import React from 'react';
import { Spinner } from 'react-bootstrap';

interface LoadingOverlayProps {
  show: boolean;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  show,
  message = 'Загрузка данных...',
}) => {
  if (!show) return null;

  return (
    <div className="global-loading-overlay" aria-live="assertive" role="alert">
      <div className="loading-card">
        <Spinner animation="border" variant="info" role="status" />
        <span className="loading-text">{message}</span>
      </div>
    </div>
  );
};
