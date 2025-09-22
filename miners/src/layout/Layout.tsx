// src/layout/Layout.tsx
import React from 'react';
import Sidebar from '../components/Sidebar';
import AppBar from '../components/Tobar';
import { Outlet } from 'react-router-dom'; // important for nested routes

const Layout: React.FC = () => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <AppBar />
        <main>
          <Outlet /> {/* nested routes render here */}
        </main>
      </div>
    </div>
  );
};

export default Layout;
