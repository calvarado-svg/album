import { useState, useEffect, useRef, type ReactNode } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { BookCover } from './BookCover';
import { PhotoPage } from './PhotoPage';
import { EmptyPage } from './EmptyPage';
import type { Photo } from '../types/Photo';
import { photoService } from '../services/api';
import '../styles/PhotoBook.css';

export const PhotoBook = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const bookRef = useRef<any>(null);

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      setLoading(true);
      const data = await photoService.getAllPhotos();
      setPhotos(data);
    } catch (err) {
      setError('Error al cargar las fotos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando álbum...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={loadPhotos}>Reintentar</button>
      </div>
    );
  }

  // Construir páginas del libro
  const pages: ReactNode[] = [];

  // Primera página interior (reverso de la portada)
  pages.push(
    <EmptyPage key="inner-front" message="Bienvenidos a nuestro álbum" />
  );

  if (photos.length === 0) {
    // Si no hay fotos, agregar páginas vacías
    pages.push(
      <EmptyPage key="empty-1" message="¡Añade tu primera foto!" />
    );
    pages.push(
      <EmptyPage key="empty-2" message="Las memorias comienzan aquí..." />
    );
  } else {
    // Agregar las fotos como páginas
    photos.forEach((photo, index) => {
      pages.push(
        <PhotoPage key={photo._id} photo={photo} pageNumber={index + 1} />
      );
    });
  }

  // Asegurar número par de páginas para el libro
  while (pages.length % 2 !== 0) {
    pages.push(
      <EmptyPage key={`empty-pad-${pages.length}`} message="Más memorias por venir..." />
    );
  }

  // Última página interior (antes de la contraportada)
  pages.push(
    <EmptyPage key="inner-back" message="Fin de nuestras memorias... por ahora" />
  );

  return (
    <div className="book-container">
      {/* @ts-ignore */}
      <HTMLFlipBook
        ref={bookRef}
        width={450}
        height={600}
        size="stretch"
        minWidth={300}
        maxWidth={500}
        minHeight={400}
        maxHeight={700}
        showCover={true}
        mobileScrollSupport={true}
        className="photo-book"
        style={{ backgroundColor: '#1a1a1a' }}
        startPage={0}
        drawShadow={true}
        flippingTime={800}
        usePortrait={true}
        startZIndex={0}
        autoSize={true}
        maxShadowOpacity={0.5}
        showPageCorners={false}
        disableFlipByClick={false}
        swipeDistance={20}
        clickEventForward={true}
        useMouseEvents={true}
      >
        <BookCover type="front" />
        {pages}
        <BookCover type="back" />
      </HTMLFlipBook>

      <div className="book-instructions">
        <p>Haz clic en las esquinas o arrastra para pasar las páginas</p>
      </div>
    </div>
  );
};
