import { useState, useRef } from 'react';
import { photoService } from '../services/api';
import '../styles/UploadPhoto.css';

interface UploadPhotoProps {
  onPhotoUploaded: () => void;
}

export const UploadPhoto = ({ onPhotoUploaded }: UploadPhotoProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setShowForm(true);
      setError(null);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('title', title || 'Sin título');
      formData.append('description', description || '');
      formData.append('date', date || new Date().toISOString().split('T')[0]);

      await photoService.createPhoto(formData);

      // Limpiar formulario
      setTitle('');
      setDescription('');
      setDate('');
      setSelectedFile(null);
      setPreview(null);
      setShowForm(false);

      // Notificar que se subió la foto
      onPhotoUploaded();
    } catch (err) {
      console.error('Error al subir foto:', err);
      setError('Error al subir la foto. Intenta de nuevo.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedFile(null);
    setPreview(null);
    setTitle('');
    setDescription('');
    setDate('');
    setError(null);
  };

  if (showForm) {
    return (
      <div className="upload-form-container">
        <form onSubmit={handleSubmit} className="upload-form">
          {preview && (
            <div className="preview-container">
              <img src={preview} alt="Preview" className="preview-image" />
            </div>
          )}

          <div className="form-group">
            <input
              type="text"
              placeholder="Título del momento"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <textarea
              placeholder="Descripción..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
              rows={2}
            />
          </div>

          <div className="form-group">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
            />
          </div>

          {error && <p className="upload-error">{error}</p>}

          <div className="form-buttons">
            <button
              type="button"
              onClick={handleCancel}
              className="btn-cancel"
              disabled={isUploading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={isUploading}
            >
              {isUploading ? 'Subiendo...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="upload-container">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="file-input-hidden"
      />

      <div className="upload-button" onClick={handleUploadClick}>
        <div className="upload-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17,8 12,3 7,8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <p className="upload-text">Agregar foto</p>
        <p className="upload-hint">Haz clic para subir una imagen</p>
      </div>
    </div>
  );
};
