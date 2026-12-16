import { Link, NavLink } from 'react-router'

const navLinkClass = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? ' active' : ''}`

const Header = () => (
  <header className="navbar navbar-expand bg-body-tertiary border-bottom">
    <nav className="container flex-wrap" aria-label="Glavna navigacija">
      <Link className="navbar-brand" to="/">
        Servisna radionica
      </Link>
      <ul className="navbar-nav">
        <li className="nav-item">
          <NavLink className={navLinkClass} to="/devices">
            Uređaji
          </NavLink>
        </li>
      </ul>
    </nav>
  </header>
)

export default Header
