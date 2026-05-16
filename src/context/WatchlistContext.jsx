import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react'
import { useAuth } from './AuthContext'
import {
  addMovieToFirestore,
  removeMovieFromFirestore,
  fetchWatchlistFromFirestore,
} from '../firebase/watchlistService'

export const WatchlistContext = createContext(null)

const watchlistReducer = (state, action) => {
  switch (action.type) {
    case 'SET_WATCHLIST':
      return { ...state, watchlist: action.payload, loading: false }
    case 'ADD_MOVIE': {
      const exists = state.watchlist.some((m) => m.id === action.payload.id)
      if (exists) return state
      return { ...state, watchlist: [...state.watchlist, action.payload] }
    }
    case 'REMOVE_MOVIE':
      return { ...state, watchlist: state.watchlist.filter((m) => m.id !== action.payload) }
    case 'CLEAR':
      return { ...state, watchlist: [] }
    default:
      return state
  }
}

export const WatchlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(watchlistReducer, { watchlist: [], loading: true })
  const { user, isLoggedIn } = useAuth()

  useEffect(() => {
    if (isLoggedIn && user?.uid) {
      fetchWatchlistFromFirestore(user.uid)
        .then((movies) => dispatch({ type: 'SET_WATCHLIST', payload: movies }))
        .catch(() => dispatch({ type: 'SET_WATCHLIST', payload: [] }))
    } else {
      dispatch({ type: 'CLEAR' })
    }
  }, [isLoggedIn, user?.uid])

  const addToWatchlist = useCallback(async (movie) => {
    if (!user?.uid) return
    dispatch({ type: 'ADD_MOVIE', payload: movie })        
    await addMovieToFirestore(user.uid, movie)            
  }, [user?.uid])

  const removeFromWatchlist = useCallback(async (movieId) => {
    if (!user?.uid) return
    dispatch({ type: 'REMOVE_MOVIE', payload: movieId })
    await removeMovieFromFirestore(user.uid, movieId)
  }, [user?.uid])

  const isInWatchlist = useCallback((movieId) => 
    state.watchlist.some((m) => m.id === movieId),
    [state.watchlist]
  )

  const contextValue = {
    watchlist: state.watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    watchlistCount: state.watchlist.length,
  }

  return (
    <WatchlistContext.Provider value={contextValue}>
      {children}
    </WatchlistContext.Provider>
  )
}

export const useWatchlist = () => {
  const context = useContext(WatchlistContext)
  if (!context) throw new Error('useWatchlist must be used inside WatchlistProvider')
  return context
}




