function FilmDetails({ film, onBack }) {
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
  
            <button className="hero-button" disabled>
              Séances disponibles prochainement
            </button>
          </div>
        </div>
      </main>
    )
  }
  
  export default FilmDetails
  