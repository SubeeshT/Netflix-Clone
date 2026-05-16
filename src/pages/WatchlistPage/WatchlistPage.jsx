import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import { useWatchlist } from '../../context/WatchlistContext'
import { useAuth } from '../../context/AuthContext'
import './WatchlistPage.css'

const WatchlistPage = () => {
  const navigate  = useNavigate()
  const { user }  = useAuth()
  const { watchlist, removeFromWatchlist, watchlistCount } = useWatchlist()

  return (
    <div className="watchlist-page">
      <Navbar />

      <div className="watchlist-page__content">
        {/* Header */}
        <div className="watchlist-page__header">
          <h1 className="watchlist-page__title">My List</h1>
          {user && (
            <p className="watchlist-page__subtitle">
              {user.name}'s saved movies · {watchlistCount} title{watchlistCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Empty state */}
        {watchlist.length === 0 ? (
          <div className="watchlist-page__empty">
            <div className="watchlist-page__empty-icon">☰</div>
            <h2>Your list is empty</h2>
            <p>Add movies from the home page by clicking the + button</p>
            <button
              className="watchlist-page__browse-btn"
              onClick={() => navigate('/home')}
            >
              Browse Movies
            </button>
          </div>
        ) : (
          /* Movie grid */
          <div className="watchlist-page__grid">
            {/* .map() renders one card per saved movie */}
            {watchlist.map((movie) => (
              <div key={movie.id} className="watchlist-card">
                {/* Thumbnail */}
                <div className="watchlist-card__image-wrapper">
                  <img
                    src={movie.thumbnail}
                    alt={movie.title}
                    className="watchlist-card__image"
                    onClick={() => navigate(`/movie/${movie.id}`)}
                  />

                  {/* Hover overlay */}
                  <div className="watchlist-card__overlay">
                    <button
                      className="watchlist-card__play-btn"
                      onClick={() => navigate(`/watch/${movie.id}`)}
                    >
                      ▶ Play
                    </button>
                    <button
                      className="watchlist-card__info-btn"
                      onClick={() => navigate(`/movie/${movie.id}`)}
                    >
                      ℹ Info
                    </button>
                  </div>

                  {/* Remove button (top-right X) */}
                  <button
                    className="watchlist-card__remove-btn"
                    onClick={() => removeFromWatchlist(movie.id)}
                    title="Remove from My List"
                  >
                    ✕
                  </button>
                </div>

                {/* Card info */}
                <div className="watchlist-card__info">
                  <h4 className="watchlist-card__title">{movie.title}</h4>
                  <div className="watchlist-card__meta">
                    <span className="watchlist-card__score">⭐ {movie.score}</span>
                    <span className="watchlist-card__year">{movie.year}</span>
                    <span className="watchlist-card__rating">{movie.rating}</span>
                  </div>
                  {/* genre is array - join with "·" */}
                  <p className="watchlist-card__genre">
                    {Array.isArray(movie.genre)
                      ? movie.genre.join(' · ')
                      : movie.genre}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default WatchlistPage
