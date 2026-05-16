import React, { createContext, useContext, useReducer, useEffect } from 'react'
import {
  loginUser,
  registerUser,
  logoutUser,
  onAuthChange,
} from '../firebase/authService'

export const AuthContext = createContext(null)

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, isLoggedIn: !!action.payload, loading: false }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'LOGOUT':
      return { ...state, user: null, isLoggedIn: false, loading: false }
    default:
      return state
  }
}

const initialState = { user: null, isLoggedIn: false, loading: true }

export const AuthProvider = ({ children }) => {
  const [authState, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    const unsubscribe = onAuthChange((firebaseUser) => {
      if (firebaseUser) {
        dispatch({
          type: 'SET_USER',
          payload: {
            uid:   firebaseUser.uid,
            email: firebaseUser.email,
            name:  firebaseUser.email?.split('@')[0] || 'User',
          },
        })
      } else {
        dispatch({ type: 'LOGOUT' })
      }
    })
    return () => unsubscribe()
  }, [])

  const login = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      await loginUser(email, password)
      return { success: true }
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      return { success: false, message: getErrorMessage(error.code) }
    }
  }

  const register = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      await registerUser(email, password)
      return { success: true }
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      return { success: false, message: getErrorMessage(error.code) }
    }
  }

  const logout = async () => {
    await logoutUser()
    dispatch({ type: 'LOGOUT' })
  }

  const contextValue = {
    user: authState.user,
    isLoggedIn: authState.isLoggedIn,
    loading: authState.loading,
    login,
    register,
    logout,
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {authState.loading ? <LoadingScreen /> : children}
    </AuthContext.Provider>
  )
}

const LoadingScreen = () => (
  <div style={{ minHeight:'100vh', background:'#141414', display:'flex', alignItems:'center', justifyContent:'center' }}>
    <div style={{ color:'#e50914', fontSize:'2rem', fontFamily:"'Bebas Neue', cursive", letterSpacing:'4px' }}>NETFLIX</div>
  </div>
)

const getErrorMessage = (code) => {
  const messages = {
    'auth/wrong-password':       'Incorrect password. Please try again.',
    'auth/user-not-found':       'No account found with this email.',
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/weak-password':        'Password must be at least 6 characters.',
    'auth/invalid-email':        'Please enter a valid email address.',
    'auth/invalid-credential':   'Invalid email or password.',
  }
  return messages[code] || 'Something went wrong. Please try again.'
}

//custom Hook
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
