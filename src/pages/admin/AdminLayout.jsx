/**
 * AdminLayout — sidebar navigation + content area for admin pages.
 */
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './AdminLayout.css'

export default function AdminLayout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin">
      {/* Sidebar */}
      <aside className="admin__sidebar">
        <div className="admin__sidebar-header">
          <span className="admin__sidebar-mark">A</span>
          <span className="admin__sidebar-title">Admin</span>
        </div>

        <nav className="admin__nav">
          <NavLink
            to="/admin/projects"
            className={({ isActive }) =>
              `admin__nav-link ${isActive ? 'admin__nav-link--active' : ''}`
            }
          >
            <span className="admin__nav-icon">▦</span>
            Projects
          </NavLink>
          <NavLink
            to="/admin/enquiries"
            className={({ isActive }) =>
              `admin__nav-link ${isActive ? 'admin__nav-link--active' : ''}`
            }
          >
            <span className="admin__nav-icon">✉</span>
            Enquiries
          </NavLink>
        </nav>

        <button className="admin__logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="admin__content">
        <Outlet />
      </main>
    </div>
  )
}
