import { useState, useEffect } from 'react'
import { FlipBook } from './components/FlipBook'
import { photoService } from './services/api'
import type { Photo } from './types/Photo'
import './App.css'

function App() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadPhotos()
  }, [])

  const loadPhotos = async () => {
    try {
      setLoading(true)
      const data = await photoService.getAllPhotos()
      setPhotos(data)
    } catch (err) {
      setError('Error al cargar las fotos')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Cargando álbum...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="error-container">
          <p>{error}</p>
          <button onClick={loadPhotos}>Reintentar</button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <FlipBook photos={photos} onPhotoUploaded={loadPhotos} onPhotoDeleted={loadPhotos} />
    </div>
  )
}

export default App
