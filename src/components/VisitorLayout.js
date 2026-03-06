import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function VisitorLayout() {
  return (
    <div className="visitor-layout">
      <header className="visitor-header">
        <Link to="/" className="visitor-logo">Game Guide CRM</Link>
        <nav>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>
      <main className="visitor-main">
        <Outlet />
      </main>
    </div>
  );
}
