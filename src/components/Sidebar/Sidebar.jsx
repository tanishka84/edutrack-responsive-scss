// src/components/Sidebar/Sidebar.jsx 

import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'react-feather'; 
import './Sidebar.scss';

const Sidebar = ({ isOpen, onToggleClick }) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h3 className="sidebar-title">EduTrack</h3>
        <button className="sidebar-toggle" onClick={onToggleClick}>
          <ChevronLeft />
        </button>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li><Link to="/"><span>Dashboard</span></Link></li>
          <li><Link to="/courses"><span>Courses</span></Link></li>
          <li><Link to="/students"><span>Students</span></Link></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;