import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import RequireAuth from './components/RequireAuth'
import DevicesPage from './pages/DevicesPage'
import DeviceCreatePage from './pages/DeviceCreatePage'
import DeviceDetailPage from './pages/DeviceDetailPage'
import DeviceWorkOrdersPage from './pages/DeviceWorkOrdersPage'
import DeviceEditPage from './pages/DeviceEditPage'
import ClientsPage from './pages/ClientsPage'
import ClientDetailPage from './pages/ClientDetailPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/devices" replace />} />
        <Route path="devices">
          <Route index element={<DevicesPage />} />
          <Route element={<RequireAuth />}>
            <Route path="new" element={<DeviceCreatePage />} />
          </Route>
          <Route path=":id" element={<DeviceDetailPage />}>
            <Route index element={<DeviceWorkOrdersPage />} />
            <Route element={<RequireAuth />}>
              <Route path="edit" element={<DeviceEditPage />} />
            </Route>
          </Route>
        </Route>
        <Route path="clients">
          <Route index element={<ClientsPage />} />
          <Route path=":id" element={<ClientDetailPage />} />
        </Route>
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
)

export default App
