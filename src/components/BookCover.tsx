import { forwardRef } from 'react';
import '../styles/BookCover.css';

interface BookCoverProps {
  type: 'front' | 'back';
}

export const BookCover = forwardRef<HTMLDivElement, BookCoverProps>(
  ({ type }, ref) => {
    if (type === 'front') {
      return (
        <div className="book-cover front-cover" ref={ref} data-density="hard">
          <div className="cover-content">
            <h1 className="cover-title">Memories</h1>
            <h2 className="cover-names">Cielito & Mi Princesa</h2>
            <div className="camera-icon">
              <svg viewBox="0 0 100 80" className="camera-svg">
                <rect x="15" y="25" width="70" height="50" rx="8" fill="none" stroke="white" strokeWidth="3"/>
                <circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="3"/>
                <path d="M42 50 L50 42 L58 50 L50 58 Z" fill="white"/>
                <rect x="30" y="15" width="25" height="12" rx="3" fill="none" stroke="white" strokeWidth="2"/>
                <circle cx="75" cy="35" r="4" fill="white"/>
                <line x1="45" y1="10" x2="50" y2="15" stroke="white" strokeWidth="2"/>
                <line x1="50" y1="8" x2="50" y2="15" stroke="white" strokeWidth="2"/>
                <line x1="55" y1="10" x2="50" y2="15" stroke="white" strokeWidth="2"/>
              </svg>
            </div>
            <p className="cover-subtitle">Nuestro Primer Año</p>
          </div>
          <div className="cover-ribbon"></div>
        </div>
      );
    }

    return (
      <div className="book-cover back-cover" ref={ref} data-density="hard">
        <div className="cover-content">
          <p className="back-text">Con amor,</p>
          <p className="back-names">Tu principe Azul</p>
          <p className="back-year">2025</p>
        </div>
      </div>
    );
  }
);

BookCover.displayName = 'BookCover';
