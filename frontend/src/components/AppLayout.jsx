import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/students', label: 'Students' },
  { to: '/teachers', label: 'Teachers' },
  { to: '/classes', label: 'Classes' },
  { to: '/reports', label: 'Reports' },
]

function AppLayout({ children, user, onLogout }) {
  const initials = (user?.username || 'US').slice(0, 2).toUpperCase()

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <p className="sidebar-kicker">School Operations</p>
          <h2>EduManage</h2>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-divider" />

          <button type="button" className="nav-item nav-button logout-link" onClick={onLogout}>
            <span>Logout</span>
          </button>

          <div className="sidebar-user-card">
            <div className="sidebar-user-avatar">{initials}</div>
            <div className="sidebar-user-copy">
              <strong>{user?.username || 'User'}</strong>
            </div>
          </div>
        </div>
      </aside>

      {children}
    </div>
  )
}

export default AppLayout
