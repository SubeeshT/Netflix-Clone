import {
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  collection,
} from 'firebase/firestore'
import { db } from './firebaseConfig'

//this creates a reference to the watchList sub-collection for a specific user. 
const watchlistRef = (userId) => collection(db, 'users', userId, 'watchlist')


export const addMovieToFirestore = async (userId, movie) => {
  const movieDocRef = doc(db, 'users', userId, 'watchlist', String(movie.id)) //creates a reference to a specific document at path
  await setDoc(movieDocRef, {
    id:        movie.id,
    title:     movie.title,
    thumbnail: movie.thumbnail,
    genre:     movie.genre,
    rating:    movie.rating,
    score:     movie.score,
    year:      movie.year,
    duration:  movie.duration,
    category:  movie.category,
    savedAt:   new Date().toISOString(), 
  })
}

export const removeMovieFromFirestore = async (userId, movieId) => {
  const movieDocRef = doc(db, 'users', userId, 'watchlist', String(movieId))
  await deleteDoc(movieDocRef)
}

export const fetchWatchlistFromFirestore = async (userId) => {
  const snapshot = await getDocs(watchlistRef(userId))
  return snapshot.docs.map((docSnap) => docSnap.data())
}
