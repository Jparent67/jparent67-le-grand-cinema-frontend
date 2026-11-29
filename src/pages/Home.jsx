
import { useEffect, useState } from 'react'
import { getFilms } from '../services/filmService'
import FilmDetails from './FilmDetails'

function Home() {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedFilm, setSelectedFilm] = useState(null)

  useEffect(() => {
    async function loadFilms() {
      try {
        const data = await getFilms()
        setFilms(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadFilms()
  }, [])

  if (loading) {
    return <p className="status-message">Chargement des films...</p>
  }

  if (error) {
    return <p className="status-message">Erreur : {error}</p>
  }

  // Affichage de la fiche détaillée du film sélectionné
  if (selectedFilm) {
    return (
      <>
        <header className="navbar">
          <a
            href="#accueil"
            className="brand"
            onClick={(event) => {
              event.preventDefault()
              setSelectedFilm(null)
            }}
          >
            LE GRAND <span>CINÉMA</span>
          </a>
        </header>

        <FilmDetails
          film={selectedFilm}
          onBack={() => setSelectedFilm(null)}
        />

        <footer className="footer">
          <p>Le plaisir du cinéma, tout simplement.</p>
          <p>© 2026 Le Grand Cinéma — Tous droits réservés.</p>
        </footer>
      </>
    )
  }

  return (
    <>
      <header className="navbar">
        <a href="#accueil" className="brand">
          LE GRAND <span>CINÉMA</span>
        </a>

        <nav>
          <a href="#accueil">Accueil</a>
          <a href="#films">Films</a>
          <a href="#seances">Séances</a>
        </nav>

        <a href="#connexion" className="login-button">
          Connexion
        </a>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-content">
            <p className="hero-subtitle">VOTRE CINÉMA, VOTRE ÉMOTION</p>

            <h1>
              Le grand écran.
              <br />
              Les grandes <span>émotions.</span>
            </h1>

            <p className="hero-description">
              Découvrez les films qui font vibrer vos soirées.
              Retrouvez toute notre programmation et profitez
              d'une expérience cinéma unique.
            </p>

            <a href="#films" className="hero-button">
              Découvrir les films
            </a>
          </div>
        </section>

        <section className="catalogue" id="films">
          <div className="section-heading">
            <div>
              <p className="section-subtitle">NOTRE SÉLECTION</p>
              <h2>À l'affiche</h2>
            </div>

            <span className="film-count">
              {films.length} films disponibles
            </span>
          </div>

          <div className="films-list">
            {films.map((film) => (
              <article
                className="film-card"
                key={film.id}
                onClick={() => setSelectedFilm(film)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedFilm(film)
                  }
                }}
                aria-label={`Consulter les détails du film ${film.title}`}
              >
                <img
                  src={film.poster}
                  alt={`Affiche du film ${film.title}`}
                  className="film-poster"
                />

                <div className="film-info">
                  <span className="film-genre">{film.genre}</span>

                  <h3>{film.title}</h3>

                  <p>{film.synopsis}</p>

                  <div className="film-duration">
                    Durée : {film.duration} minutes
                  </div>

                  <span className="film-details-link">
                    Découvrir le film →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer" id="seances">
          <a href="#accueil" className="brand">
            LE GRAND <span>CINÉMA</span>
          </a>

          <p>Le plaisir du cinéma, tout simplement.</p>

          <p>© 2026 Le Grand Cinéma — Tous droits réservés.</p>
        </footer>
      </main>
    </>
  )
}

export default Home
