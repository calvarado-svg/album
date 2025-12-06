import { forwardRef } from 'react';
import '../styles/PhotoPage.css';

interface EmptyPageProps {
  message?: string;
}

export const EmptyPage = forwardRef<HTMLDivElement, EmptyPageProps>(
  ({ message = 'Página en blanco' }, ref) => {
    return (
      <div className="photo-page empty-page" ref={ref}>
        <div className="page-content empty-content">
          <p className="empty-message">{message}</p>
        </div>
        <div className="page-decoration top-left"></div>
        <div className="page-decoration top-right"></div>
        <div className="page-decoration bottom-left"></div>
        <div className="page-decoration bottom-right"></div>
      </div>
    );
  }
);

EmptyPage.displayName = 'EmptyPage';
