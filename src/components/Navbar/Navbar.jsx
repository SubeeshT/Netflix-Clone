import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useWatchlist } from '../../context/WatchlistContext'
import './Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { watchlistCount } = useWatchlist()
  const navigate = useNavigate()

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, []) 

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__left">
        <Link to="/home" className="navbar__logo">
          NETFLIX
        </Link>

        {/* Nav Links */}
        <ul className="navbar__links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/watchlist">My List</Link></li>
        </ul>
      </div>

      <div className="navbar__right">
        {/* WatchList badge */}
        <Link to="/watchlist" className="navbar__watchlist-btn">
          <span className="navbar__icon">☰</span>
          My List
          {watchlistCount > 0 && (
            <span className="navbar__badge">{watchlistCount}</span>
          )}
        </Link>

        {/* User Menu */}
        <div className="navbar__user" onClick={() => setMenuOpen(!menuOpen)}>
          <div className="navbar__avatar">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className="navbar__arrow">▾</span>

          {/* Dropdown menu */}
          {menuOpen && (
            <div className="navbar__dropdown">
              <p className="navbar__dropdown-name">{user?.name}</p>
              <p className="navbar__dropdown-email">{user?.email}</p>
              <hr />
              <button onClick={handleLogout} className="navbar__logout">
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
