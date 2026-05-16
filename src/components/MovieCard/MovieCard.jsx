import React, { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWatchlist } from '../../context/WatchlistContext'
import './MovieCard.css'


const MovieCard = memo(({ movie }) => {
  const navigate = useNavigate()
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist()

  const { id, title, thumbnail, genre, rating, score, year } = movie

  const inWatchlist = isInWatchlist(id)


  const handleClick = () => {
    navigate(`/movie/${id}`)
  }

  const handleWatchlistToggle = (e) => {
    e.stopPropagation()
    if (inWatchlist) {
      removeFromWatchlist(id)
    } else {
      addToWatchlist(movie)
    }
  }

  return (
    <div className="movie-card" onClick={handleClick}>
      {/* Thumbnail image */}
      <div className="movie-card__image-wrapper">
        <img
          src={thumbnail}
          alt={title}
          className="movie-card__image"
          loading="lazy" // native lazy loading for performance
        />

        {/* Overlay - appears on hover */}
        <div className="movie-card__overlay">
          <button className="movie-card__play-btn">▶</button>

          <button
            className={`movie-card__watchlist-btn ${inWatchlist ? 'active' : ''}`}
            onClick={handleWatchlistToggle}
            title={inWatchlist ? 'Remove from My List' : 'Add to My List'}
          >
            {inWatchlist ? '✓' : '+'}
          </button>

          {/* Movie meta info */}
          <div className="movie-card__meta">
            <div className="movie-card__score">⭐ {score}</div>
            <span className="movie-card__rating">{rating}</span>
            <span className="movie-card__year">{year}</span>
          </div>
        </div>
      </div>

      {/* Card info below image */}
      <div className="movie-card__info">
        <h4 className="movie-card__title">{title}</h4>
        {/* genre is an array - we join with "·" separator */}
        <p className="movie-card__genre">{genre.join(' · ')}</p>
      </div>
    </div>
  )
})


MovieCard.displayName = 'MovieCard'

export default MovieCard



