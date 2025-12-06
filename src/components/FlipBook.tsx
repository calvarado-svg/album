import { useState, forwardRef } from 'react';
import type { Photo } from '../types/Photo';
import { UploadPhoto } from './UploadPhoto';
import { photoService } from '../services/api';
import '../styles/FlipBook.css';

interface FlipBookProps {
  photos: Photo[];
  onPhotoUploaded?: () => void;
  onPhotoDeleted?: () => void;
}

interface PageProps {
  children: React.ReactNode;
  className?: string;
}

const Page = forwardRef<HTMLDivElement, PageProps>(({ children, className = '' }, ref) => (
  <div className={`flip-page ${className}`} ref={ref}>
    {children}
  </div>
));
Page.displayName = 'Page';

const MIN_EMPTY_PAGES = 3; // Mínimo de páginas vacías para subir fotos

export const FlipBook = ({ photos, onPhotoUploaded, onPhotoDeleted }: FlipBookProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [extraPages, setExtraPages] = useState(0);

  // Calcular cuántas páginas vacías mostrar
  const emptyPagesCount = Math.max(MIN_EMPTY_PAGES, extraPages);

  const addMorePages = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExtraPages(prev => prev + 3);
  };

  const handleDeletePhoto = async (photoId: string, e: React.MouseEvent) => {
    e.stopPropagation();

    if (!confirm('¿Estás seguro de que quieres eliminar esta foto?')) {
      return;
    }

    setIsDeleting(true);
    try {
      await photoService.deletePhoto(photoId);
      if (onPhotoDeleted) {
        onPhotoDeleted();
      }
      // Si estamos en una página que ya no existirá, retroceder
      if (currentPage > 0) {
        setCurrentPage(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Error al eliminar foto:', error);
      alert('Error al eliminar la foto');
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Construir todas las páginas
  const allPages = [
    // Portada frontal
    <div key="front-cover" className="page-content cover-page front">
      <h1 className="cover-title">Memories</h1>
      <h2 className="cover-names">Cielito & Mi Princesa</h2>
      <div className="camera-icon">
        <svg viewBox="0 0 100 80">
          <rect x="15" y="25" width="70" height="50" rx="8" fill="none" stroke="white" strokeWidth="3"/>
          <circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="3"/>
          <path d="M42 50 L50 42 L58 50 L50 58 Z" fill="white"/>
          <rect x="30" y="15" width="25" height="12" rx="3" fill="none" stroke="white" strokeWidth="2"/>
          <circle cx="75" cy="35" r="4" fill="white"/>
        </svg>
      </div>
      <p className="cover-subtitle">Nuestro Primer Año</p>
    </div>,

    // Página interior inicial
    <div key="inner-front" className="page-content inner-page">
      <p className="welcome-text">Mi niña, este album lo hice para ti 
        para que puedas ver todas nuestras memorias juntos y recuerdes 
        todo lo que hemos pasado juntos.
      </p>
      <div className="page-decoration tl"></div>
      <div className="page-decoration tr"></div>
      <div className="page-decoration bl"></div>
      <div className="page-decoration br"></div>
    </div>,

    // Páginas con fotos
    ...photos.map((photo, index) => (
      <div key={photo._id} className="page-content inner-page photo-page">
        <button
          className="delete-photo-btn"
          onClick={(e) => handleDeletePhoto(photo._id, e)}
          disabled={isDeleting}
          title="Eliminar foto"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14zM10 11v6M14 11v6" />
          </svg>
        </button>
        <div className="photo-frame">
          <img src={photo.imageUrl} alt={photo.title} />
          <div className="tape"></div>
        </div>
        <div className="photo-info">
          <h3>{photo.title}</h3>
          <p className="description">{photo.description}</p>
          <span className="date">{formatDate(photo.date)}</span>
        </div>
        <span className="page-number">{index + 1}</span>
        <div className="page-decoration tl"></div>
        <div className="page-decoration tr"></div>
        <div className="page-decoration bl"></div>
        <div className="page-decoration br"></div>
      </div>
    )),

    // Páginas vacías para subir nuevas fotos
    ...Array.from({ length: emptyPagesCount }, (_, i) => (
      <div key={`upload-page-${i}`} className="page-content inner-page upload-page">
        {onPhotoUploaded && <UploadPhoto onPhotoUploaded={onPhotoUploaded} />}
        {!onPhotoUploaded && <p className="empty-message">Agrega más memorias...</p>}
        <div className="page-decoration tl"></div>
        <div className="page-decoration tr"></div>
        <div className="page-decoration bl"></div>
        <div className="page-decoration br"></div>
      </div>
    )),

    // Página para agregar más páginas
    <div key="add-more-pages" className="page-content inner-page add-pages-page">
      <div className="add-pages-container">
        <p className="add-pages-text">¿Necesitas más espacio?</p>
        <button className="add-pages-btn" onClick={addMorePages}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Agregar más páginas
        </button>
      </div>
      <div className="page-decoration tl"></div>
      <div className="page-decoration tr"></div>
      <div className="page-decoration bl"></div>
      <div className="page-decoration br"></div>
    </div>,

    // Página interior final
    <div key="inner-back" className="page-content inner-page">
      <p className="welcome-text">Fin de nuestras memorias... por ahora</p>
      <div className="page-decoration tl"></div>
      <div className="page-decoration tr"></div>
      <div className="page-decoration bl"></div>
      <div className="page-decoration br"></div>
    </div>,

    // Contraportada
    <div key="back-cover" className="page-content cover-page back">
      <p className="back-text">Con amor,</p>
      <p className="back-names">Tu principe Azul</p>
      <p className="back-year">2025</p>
    </div>
  ];

  // Funciones de navegación (usando allPages.length real)
  const nextPage = () => {
    if (currentPage < allPages.length - 1 && !isFlipping) {
      setIsFlipping(true);
      setCurrentPage(prev => prev + 1);
      setTimeout(() => setIsFlipping(false), 1200);
    }
  };

  const prevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true);
      setCurrentPage(prev => prev - 1);
      setTimeout(() => setIsFlipping(false), 1200);
    }
  };

  // Determinar qué mostrar en la página izquierda
  const getLeftPageContent = () => {
    if (currentPage === 0) {
      // Si estamos en la portada, la página izquierda no se muestra
      return null;
    }
    if (currentPage === 1) {
      // Después de pasar la portada, mostrar el reverso de la portada (interior de la tapa)
      return (
        <div className="page-content inner-page cover-inside">
          <div className="page-decoration tl"></div>
          <div className="page-decoration tr"></div>
          <div className="page-decoration bl"></div>
          <div className="page-decoration br"></div>
        </div>
      );
    }
    // Para las demás páginas, mostrar la página anterior
    return allPages[currentPage - 1] || null;
  };

  const leftContent = getLeftPageContent();

  // Determinar si ocultar la página izquierda y el lomo
  const hideLeftSide = currentPage === 0;

  return (
    <div className="flipbook-container">
      <div className="flipbook-wrapper">
        {/* Página izquierda (ya volteada) - click para retroceder */}
        <div
          className={`left-page ${hideLeftSide ? 'hidden' : ''}`}
          onClick={prevPage}
        >
          {leftContent && (
            <div className="left-page-content">
              {leftContent}
            </div>
          )}
        </div>

        {/* División central (lomo del libro) */}
        <div className={`book-spine ${hideLeftSide ? 'hidden' : ''}`}></div>

        {/* Páginas que se voltean (lado derecho) */}
        <div className="flipbook">
          {allPages.map((pageContent, index) => {
            const isFlipped = index < currentPage;
            const isCover = index === 0 || index === allPages.length - 1;
            // Páginas de upload van desde photos.length + 2 hasta photos.length + 2 + emptyPagesCount
            // También incluye la página de "agregar más"
            const uploadStartIndex = photos.length + 2;
            const uploadEndIndex = uploadStartIndex + emptyPagesCount;
            const addMorePagesIndex = uploadEndIndex;
            const isUploadPage = index >= uploadStartIndex && index <= addMorePagesIndex;

            const handlePageClick = (e: React.MouseEvent) => {
              // Si es la página de upload o agregar más, no avanzar automáticamente
              if (isUploadPage) {
                e.stopPropagation();
                return;
              }
              if (index === currentPage) {
                nextPage();
              }
            };

            return (
              <div
                key={index}
                className={`flip-page ${isFlipped ? 'flipped' : ''} ${isCover ? 'cover' : ''}`}
                style={{ zIndex: allPages.length - index }}
                onClick={handlePageClick}
              >
                <div className="page-front">
                  {pageContent}
                </div>
                <div className="page-back">
                  <div className="page-content inner-page back-side"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="book-controls">
        <button onClick={prevPage} disabled={currentPage === 0 || isFlipping}>
          ← Anterior
        </button>
        <span className="page-indicator">
          {currentPage + 1} / {allPages.length}
        </span>
        <button onClick={nextPage} disabled={currentPage >= allPages.length - 1 || isFlipping}>
          Siguiente →
        </button>
      </div>

      <p className="book-hint">Haz clic en la página para avanzar</p>
    </div>
  );
};
