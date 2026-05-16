import React, { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import { getMovieById, movies } from '../../data/movies'
import { useWatchlist } from '../../context/WatchlistContext'
import './MovieDetailPage.css'

const MovieDetailPage = () => {
  const { id }    = useParams()     
  const navigate  = useNavigate()
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist()

  const movie = useMemo(() => getMovieById(id), [id])

  const related = useMemo(() => {
    if (!movie) return []
    return movies
      .filter((m) => m.category === movie.category && m.id !== movie.id)
      .slice(0, 4)
  }, [movie])

  if (!movie) {
    return (
      <div className="detail-page">
        <Navbar />
        <div className="detail-page__not-found">
          <h2>Movie not found</h2>
          <button onClick={() => navigate('/home')}>← Go Back</button>
        </div>
      </div>
    )
  }

  const inWatchlist = isInWatchlist(movie.id)

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(movie.id)
    } else {
      addToWatchlist(movie)
    }
  }

  return (
    <div className="detail-page">
      <Navbar />

      {/* ── Backdrop Header ── */}
      <div className="detail-page__hero">
        <div
          className="detail-page__backdrop"
          style={{ backgroundImage: `url(${movie.backdrop})` }}
        />
        <div className="detail-page__hero-overlay" />

        {/* Back button */}
        <button
          className="detail-page__back-btn"
          onClick={() => navigate(-1)}   // go back in browser history
        >
          ← Back
        </button>
      </div>

      {/* ── Main Content ── */}
      <div className="detail-page__content">
        {/* Thumbnail + Info side by side */}
        <div className="detail-page__top">
          {/* Poster */}
          <div className="detail-page__poster">
            <img src={movie.thumbnail} alt={movie.title} />
          </div>

          {/* Info */}
          <div className="detail-page__info">
            <h1 className="detail-page__title">{movie.title}</h1>

            {/* Meta row */}
            <div className="detail-page__meta">
              <span className="detail-page__score">⭐ {movie.score} / 10</span>
              <span className="detail-page__year">{movie.year}</span>
              <span className="detail-page__duration">{movie.duration}</span>
              <span className="detail-page__rating-badge">{movie.rating}</span>
            </div>

            {/* Genres */}
            <div className="detail-page__genres">
              {movie.genre.map((g) => (
                <span key={g} className="detail-page__genre-tag">{g}</span>
              ))}
            </div>

            {/* Description */}
            <p className="detail-page__description">{movie.description}</p>

            {/* Category */}
            <p className="detail-page__category">
              <span>Category:</span> {movie.category}
            </p>

            {/* Action Buttons */}
            <div className="detail-page__buttons">
              {/* Watch now */}
              <button
                className="detail-page__btn detail-page__btn--play"
                onClick={() => navigate(`/watch/${movie.id}`)}
              >
                ▶ Watch Now
              </button>

              {/* Watchlist toggle */}
              <button
                className={`detail-page__btn detail-page__btn--watchlist ${inWatchlist ? 'active' : ''}`}
                onClick={handleWatchlistToggle}
              >
                {inWatchlist ? '✓ In My List' : '+ Add to My List'}
              </button>
            </div>
          </div>
        </div>

        {/* ── Related Movies ── */}
        {related.length > 0 && (
          <div className="detail-page__related">
            <h3 className="detail-page__related-title">More Like This</h3>
            <div className="detail-page__related-grid">
              {related.map((relMovie) => (
                <div
                  key={relMovie.id}
                  className="detail-page__related-card"
                  onClick={() => navigate(`/movie/${relMovie.id}`)}
                >
                  <img src={relMovie.thumbnail} alt={relMovie.title} />
                  <p>{relMovie.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MovieDetailPage
