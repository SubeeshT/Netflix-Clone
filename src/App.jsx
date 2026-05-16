import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { WatchlistProvider } from './context/WatchlistContext'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'


const LoginPage = lazy(() => import('./pages/LoginPage/LoginPage'))
const HomePage = lazy(() => import('./pages/HomePage/HomePage'))
const MovieDetailPage = lazy(() => import('./pages/MovieDetailPage/MovieDetailPage'))
const WatchPage = lazy(() => import('./pages/WatchPage/WatchPage'))
const WatchlistPage = lazy(() => import('./pages/WatchlistPage/WatchlistPage'))


const PageLoader = () => (
  <div style={{
    minHeight: '100vh',
    background: '#141414',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}>
    <div style={{
      color: '#e50914',
      fontSize: '1.8rem',
      fontFamily: "'Bebas Neue', cursive",
      letterSpacing: '4px',
      animation: 'pulse 1.2s ease infinite',
    }}>
      NETFLIX
    </div>
  </div>
)

const App = () => {
  return (
    <AuthProvider>
      <WatchlistProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/home"
                element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/movie/:id"
                element={
                  <ProtectedRoute>
                    <MovieDetailPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/watch/:id"
                element={
                  <ProtectedRoute>
                    <WatchPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/watchlist"
                element={
                  <ProtectedRoute>
                    <WatchlistPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </WatchlistProvider>
    </AuthProvider>
  )
}

export default App



