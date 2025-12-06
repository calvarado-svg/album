import { forwardRef } from 'react';
import type { Photo } from '../types/Photo';
import '../styles/PhotoPage.css';

interface PhotoPageProps {
  photo: Photo;
  pageNumber: number;
}

export const PhotoPage = forwardRef<HTMLDivElement, PhotoPageProps>(
  ({ photo, pageNumber }, ref) => {
    const formatDate = (dateString: string) => {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    };

    return (
      <div className="photo-page" ref={ref}>
        <div className="page-content">
          <div className="photo-frame">
            <img
              src={photo.imageUrl}
              alt={photo.title}
              className="photo-image"
            />
          </div>
          <div className="photo-info">
            <h3 className="photo-title">{photo.title}</h3>
            <p className="photo-description">{photo.description}</p>
            <span className="photo-date">{formatDate(photo.date)}</span>
          </div>
        </div>
        <div className="page-number">{pageNumber}</div>
        <div className="page-decoration top-left"></div>
        <div className="page-decoration top-right"></div>
        <div className="page-decoration bottom-left"></div>
        <div className="page-decoration bottom-right"></div>
      </div>
    );
  }
);

PhotoPage.displayName = 'PhotoPage';
