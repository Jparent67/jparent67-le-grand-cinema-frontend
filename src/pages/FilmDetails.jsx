import { useEffect, useState } from 'react'
import { getSeances } from '../services/seanceService'

function FilmDetails({ film, onBack }) {
  const [seances, setSeances] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!film) return

    let cancelled = false

    async function loadSeances() {
      setLoading(true)
      setError('')

      try {
        const data = await getSeances(film.id)

        if (!cancelled) {
          setSeances(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadSeances()

    return () => {
      cancelled = true
    }
  }, [film])

  if (!film) {
    return <p className="status-message">Film introuvable.</p>
  }

  return (
    <main className="film-details">
      <button className="back-button" onClick={onBack}>
        ← Retour aux films
      </button>

      <div className="film-details-content">
        <img
          src={film.poster}
          alt={`Affiche du film ${film.title}`}
          className="film-details-poster"
        />

        <div className="film-details-info">
          <span className="film-genre">{film.genre}</span>

          <h1>{film.title}</h1>

          <p className="film-details-synopsis">
            {film.synopsis}
          </p>

          <div className="film-details-metadata">
            <p>
              <strong>Durée :</strong> {film.duration} minutes
            </p>

            <p>
              <strong>Date de sortie :</strong>{' '}
              {film.releaseDate
                ? new Date(film.releaseDate).toLocaleDateString('fr-FR')
                : 'Non renseignée'}
            </p>
          </div>

          <section className="film-seances">
            <h2>Séances disponibles</h2>

            {loading && (
              <p className="status-message">
                Chargement des séances...
              </p>
            )}

            {error && (
              <p className="status-message">
                {error}
              </p>
            )}

            {!loading && !error && seances.length === 0 && (
              <p className="status-message">
                Aucune séance disponible pour ce film.
              </p>
            )}

            {!loading && !error && seances.length > 0 && (
              <div className="seances-list">
                {seances.map((seance) => (
                  <article className="seance-card" key={seance.id}>
                    <div>
                      <strong>
                        {new Date(seance.startAt).toLocaleDateString('fr-FR')}
                      </strong>

                      <p>
                        {new Date(seance.startAt).toLocaleTimeString(
                          'fr-FR',
                          {
                            hour: '2-digit',
                            minute: '2-digit',
                          }
                        )}
                      </p>
                    </div>

                    <span>{seance.room}</span>

                    <div className="seance-availability">
                      {seance.available > 0 ? (
                        <p>
                          <strong>{seance.available}</strong>
                          {' '}places disponibles sur {seance.capacity}
                        </p>
                      ) : (
                        <p className="seance-full">
                          Séance complète
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default FilmDetails
