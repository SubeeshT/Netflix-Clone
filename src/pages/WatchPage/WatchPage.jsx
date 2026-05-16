import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import VideoPlayer from '../../components/VideoPlayer/VideoPlayer'
import { getMovieById } from '../../data/movies'
import './WatchPage.css'

const WatchPage = () => {
  const { id }   = useParams()   
  const navigate = useNavigate()

  const movie = getMovieById(id)

  if (!movie) {
    return (
      <div className="watch-page watch-page--error">
        <h2>Video not found</h2>
        <button onClick={() => navigate('/home')}>← Go Home</button>
      </div>
    )
  }

  return (
    <div className="watch-page">
      {/* Top bar with back button + title */}
      <div className="watch-page__topbar">
        <button
          className="watch-page__back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
        <div className="watch-page__header-info">
          <h2 className="watch-page__movie-title">{movie.title}</h2>
          <span className="watch-page__movie-meta">
            {movie.year} · {movie.duration} · {movie.rating}
          </span>
        </div>
      </div>

      {/* Video Player */}
      <div className="watch-page__player-wrapper">
        <VideoPlayer
          videoUrl={movie.videoUrl}
          title={movie.title}
        />
      </div>

      {/* Movie info below player */}
      <div className="watch-page__info">
        <h3 className="watch-page__info-title">{movie.title}</h3>
        <p className="watch-page__info-desc">{movie.description}</p>

        <div className="watch-page__info-tags">
          {movie.genre.map((g) => (
            <span key={g} className="watch-page__tag">{g}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WatchPage
