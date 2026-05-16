import React, { useMemo } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import MovieRow from '../../components/MovieRow/MovieRow'
import { movies, categories, featuredMovie } from '../../data/movies'
import { useNavigate } from 'react-router-dom'
import { useWatchlist } from '../../context/WatchlistContext'
import './HomePage.css'

const HomePage = () => {
  const navigate    = useNavigate()
  const { addToWatchlist, isInWatchlist } = useWatchlist()
  const featured    = featuredMovie

  const groupedMovies = useMemo(() => {
    return categories.reduce((acc, category) => {
      acc[category] = movies.filter((m) => m.category === category)
      return acc
    }, {})
  }, [])

  return (
    <div className="home-page">
      <Navbar />

      {/* ── Hero / Banner Section ── */}
      {featured && (
        <section className="hero">
          {/* Background image */}
          <div
            className="hero__backdrop"
            style={{ backgroundImage: `url(${featured.backdrop})` }}
          />
          {/* Dark gradient overlay */}
          <div className="hero__overlay" />

          {/* Hero content */}
          <div className="hero__content">
            <h1 className="hero__title">{featured.title}</h1>

            <div className="hero__meta">
              <span className="hero__score">⭐ {featured.score}</span>
              <span className="hero__year">{featured.year}</span>
              <span className="hero__duration">{featured.duration}</span>
              <span className="hero__rating">{featured.rating}</span>
            </div>

            <p className="hero__description">{featured.description}</p>

            {/* Genres as pills */}
            <div className="hero__genres">
              {featured.genre.map((g) => (
                <span key={g} className="hero__genre-tag">{g}</span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="hero__buttons">
              <button
                className="hero__btn hero__btn--play"
                onClick={() => navigate(`/watch/${featured.id}`)}
              >
                ▶ Play
              </button>

              <button
                className="hero__btn hero__btn--info"
                onClick={() => navigate(`/movie/${featured.id}`)}
              >
                ℹ More Info
              </button>

              <button
                className={`hero__btn hero__btn--watchlist ${isInWatchlist(featured.id) ? 'active' : ''}`}
                onClick={() => addToWatchlist(featured)}
              >
                {isInWatchlist(featured.id) ? '✓ Added' : '+ My List'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── Movie Category Rows ── */}
      <div className="home-page__rows">
        {/* Object.entries() gives [categoryName, moviesArray] pairs */}
        {Object.entries(groupedMovies).map(([category, categoryMovies]) => (
          <MovieRow
            key={category}
            title={category}
            movies={categoryMovies}
          />
        ))}
      </div>
    </div>
  )
}

export default HomePage


