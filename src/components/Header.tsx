import { Link, NavLink, useLocation } from 'react-router'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { logout, selectSession } from '../store/authSlice'

const navLinkClass = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? ' active' : ''}`

const Header = () => {
  const dispatch = useAppDispatch()
  const location = useLocation()
  const session = useAppSelector(selectSession)

  return (
    <header className="navbar navbar-expand bg-body-tertiary border-bottom">
      <nav className="container flex-wrap gap-2" aria-label="Glavna navigacija">
        <Link className="navbar-brand" to="/">
          Servisna radionica
        </Link>
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <NavLink className={navLinkClass} to="/devices">
              Uređaji
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className={navLinkClass} to="/clients">
              Klijenti
            </NavLink>
          </li>
        </ul>
        {session ? (
          <div className="d-flex align-items-center gap-2">
            <span className="navbar-text d-none d-sm-inline">{session.user.name}</span>
            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => dispatch(logout())}>
              Odjava
            </button>
          </div>
        ) : (
          <NavLink className="btn btn-sm btn-primary" to="/login" state={{ from: location }}>
            Prijava
          </NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header
