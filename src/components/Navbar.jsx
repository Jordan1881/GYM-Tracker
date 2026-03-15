export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#exercises" className="navbar-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">GymTracker</span>
        </a>
        <div className="navbar-links">
          <a href="#exercises" className="nav-link">Exercises</a>
          <a href="#timer" className="nav-link">Rest Timer</a>
        </div>
      </div>
    </nav>
  )
}
