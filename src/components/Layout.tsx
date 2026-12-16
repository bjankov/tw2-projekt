import { Outlet } from 'react-router'
import Header from './Header'

const Layout = () => (
  <>
    <a className="visually-hidden-focusable position-absolute top-0 start-0 m-2 btn btn-light" href="#main">
      Preskoči na sadržaj
    </a>
    <Header />
    <main id="main" className="container py-4" tabIndex={-1}>
      <Outlet />
    </main>
  </>
)

export default Layout
