// src/App.jsx

import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import Courses from './pages/Courses/Courses.jsx';
import Students from './pages/Students/Students.jsx';
import './App.scss';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`app-container ${isSidebarOpen ? 'sidebar-open' : ''}`}>
      <Sidebar isOpen={isSidebarOpen} onToggleClick={toggleSidebar} />
      <div className="main-content">
        <Header isSidebarOpen={isSidebarOpen} onMenuClick={toggleSidebar} />
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/students" element={<Students />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;