// src/components/Header/Header.jsx

import React from 'react';
import { Menu } from 'react-feather';
import './Header.scss';

const Header = ({ isSidebarOpen, onMenuClick }) => {
  return (
    <header className="header">
      {!isSidebarOpen && (
        <button className="header-menu-toggle" onClick={onMenuClick}>
          <Menu />
        </button>
      )}
    </header>
  );
};

export default Header;