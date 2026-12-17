import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppSelector } from '../hooks/storeHooks'
import { selectSession } from '../store/authSlice'

const RequireAuth = () => {
  const session = useAppSelector(selectSession)
  const location = useLocation()
  return session ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />
}

export default RequireAuth
