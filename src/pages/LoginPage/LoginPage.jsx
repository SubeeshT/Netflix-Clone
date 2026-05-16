import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './LoginPage.css'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const [mode, setMode] = useState('login')  
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = mode === 'login' ? await login(email, password) : await register(email, password)

    setLoading(false)

    if (result.success) {
      navigate('/home') 
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="login-page">
      {/* Full-screen background */}
      <div className="login-page__bg" />

      {/* Netflix logo top-left */}
      <div className="login-page__navbar">
        <span className="login-page__logo">NETFLIX</span>
      </div>

      {/* Centered form card */}
      <div className="login-page__wrapper">
        <div className="login-page__form-card">
          <h1 className="login-page__heading">
            {mode === 'login' ? 'Sign In' : 'Sign Up'}
          </h1>

          <form onSubmit={handleSubmit} className="login-page__form">
            {/* Email input */}
            <div className="login-page__field">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-page__input"
                required
                autoComplete="email"
              />
            </div>

            {/* Password input */}
            <div className="login-page__field">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-page__input"
                required
                autoComplete="current-password"
                minLength={6}
              />
            </div>

            {error && (
              <div className="login-page__error">
                ⚠ {error}
              </div>
            )}

            <button
              type="submit"
              className="login-page__submit-btn"
              disabled={loading}
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Sign Up'}
            </button>

          </form>

          {/* Toggle between login/register */}
          <p className="login-page__toggle">
            {mode === 'login' ? 'New to Netflix?' : 'Already have an account?'}
            <button
              className="login-page__toggle-btn"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login')
                setError('')
              }}
            >
              {mode === 'login' ? ' Sign up now.' : ' Sign in.'}
            </button>
          </p>

          <p className="login-page__hint">
            💡 First time? Click "Sign up now" to create an account.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
