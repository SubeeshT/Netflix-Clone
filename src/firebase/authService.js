import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from './firebaseConfig'

//register a new user, Returns Firebase UserCredential
export const registerUser = async (email, password) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password)
  return userCredential.user
}

//login existing user
export const loginUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password)
  return userCredential.user
}

export const logoutUser = async () => {
  await signOut(auth)
}

//listen to auth state changes, Calls callback whenever user logs in or out, returns an unsubscribe function 
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback)
}


