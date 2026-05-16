import React, { useRef, useCallback, memo } from 'react'
import MovieCard from '../MovieCard/MovieCard'
import './MovieRow.css'

const MovieRow = memo(({ title, movies }) => {

  const rowRef = useRef(null)

  const scroll = useCallback((direction) => {
    if (rowRef.current) {
      const amount = direction === 'left' ? -600 : 600
      rowRef.current.scrollBy({ left: amount, behavior: 'smooth' })
    }
  }, [])

  if (!movies || movies.length === 0) return null

  return (
    <section className="movie-row">
      {/* Category title */}
      <h2 className="movie-row__title">{title}</h2>

      <div className="movie-row__container">
        {/* Left scroll button */}
        <button
          className="movie-row__arrow movie-row__arrow--left"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          ‹
        </button>

        {/* Scrollable list of cards */}
        <div className="movie-row__list" ref={rowRef}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Right scroll button */}
        <button
          className="movie-row__arrow movie-row__arrow--right"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </section>
  )
})

MovieRow.displayName = 'MovieRow'

export default MovieRow
