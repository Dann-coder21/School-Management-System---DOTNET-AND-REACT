import { useState } from 'react'
import StudentsDirectory from './components/StudentsDirectory'
import TeachersDirectory from './components/TeachersDirectory'
import './App.css'

function App() {
  const [view, setView] = useState('students'); // 'students' or 'teachers'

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
        </nav>
      </aside>

      <div className="main-wrapper" style={{ flex: 1 }}>
        {view === 'students' && <StudentsDirectory />}
        {view === 'teachers' && <TeachersDirectory />}
        {view === 'dashboard' && (
          <div className="main-content">
            <h1>Welcome to EduManage</h1>
            <p>Select a directory from the sidebar to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App
