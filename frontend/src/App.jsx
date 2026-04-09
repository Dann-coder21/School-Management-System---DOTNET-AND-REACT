import { useState, useEffect } from 'react'
import StudentsDirectory from './components/StudentsDirectory'
import TeachersDirectory from './components/TeachersDirectory'
import Login from './components/Login'
import Signup from './components/Signup'
import './App.css'

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('eduUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('eduUser'));
  const [view, setView] = useState('dashboard'); // Default to dashboard
  const [authMode, setAuthMode] = useState('login');

  const handleLogin = (loginData) => {
    localStorage.setItem('eduUser', JSON.stringify(loginData)); 
    setIsLoggedIn(true);
    setUser(loginData);
  };

  const handleLogout = () => {
    localStorage.removeItem('eduUser');
    setIsLoggedIn(false);
    setUser(null);
  };

  if (!isLoggedIn) {
    return authMode === 'login' ? (
      <Login onLogin={handleLogin} onSwitch={() => setAuthMode('signup')} />
    ) : (
      <Signup onSwitch={() => setAuthMode('login')} />
    );
  }

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>EduManage</h2>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className={`nav-item ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')}>Dashboard</a>
          <a href="#" className={`nav-item ${view === 'students' ? 'active' : ''}`} onClick={() => setView('students')}>Students</a>
          <a href="#" className={`nav-item ${view === 'teachers' ? 'active' : ''}`} onClick={() => setView('teachers')}>Teachers</a>
          <a href="#" className="nav-item">Classes</a>
          <a href="#" className="nav-item">Reports</a>
          <div className="sidebar-divider"></div>
          <a href="#" className="nav-item logout-link" onClick={handleLogout}>Logout</a>
        </nav>
      </aside>

      {/* Main Content Area */}
      {view === 'students' && <StudentsDirectory />}
      {view === 'teachers' && <TeachersDirectory />}
      {view === 'dashboard' && (
        <div className="main-wrapper">
          <header className="top-banner">
            <div className="banner-title-area">
              <h1>Admin Dashboard</h1>
              <p>Overview of the school management system.</p>
            </div>
          </header>
          <main className="main-content">
            <div className="card">
              <h3>Welcome, {user?.username || 'User'}</h3>
              <p>Select a directory from the sidebar to begin managing students and teachers.</p>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}

export default App
