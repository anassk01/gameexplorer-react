import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="logo" to="/">
        GameExplorer
      </NavLink>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/games">Games</NavLink>
        <NavLink to="/creators">Creators</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
