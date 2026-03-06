import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import { actions } from '../context/AppStateContext';

export default function AdminLayout() {
  const { state, dispatch } = useAppState();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(actions.logout());
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="admin-layout">
      <header className="admin-header">
        <Link to="/admin" className="admin-logo">Game Guide CRM</Link>
        <nav>
          <Link to="/admin" style={isActive('/admin') && !isActive('/admin/games') ? { background: 'rgba(255,255,255,0.1)', color: '#fff' } : undefined}>
            Dashboard
          </Link>
          <Link to="/admin/games" style={isActive('/admin/games') ? { background: 'rgba(255,255,255,0.1)', color: '#fff' } : undefined}>
            Games
          </Link>
          <Link to="/" style={{ opacity: 0.7 }}>View site</Link>
          {state.currentAdmin && (
            <>
              <Link to="/admin/profile" className="admin-profile-link" style={isActive('/admin/profile') ? { background: 'rgba(255,255,255,0.1)', color: '#fff' } : undefined}>
                {state.currentAdmin.profilePicture ? (
                  <img src={state.currentAdmin.profilePicture} alt="" className="admin-header-avatar" />
                ) : (
                  <span className="admin-header-avatar admin-header-avatar-placeholder">
                    {(state.currentAdmin.displayName || state.currentAdmin.username).charAt(0).toUpperCase()}
                  </span>
                )}
                <span>{state.currentAdmin.displayName || state.currentAdmin.username}</span>
              </Link>
              <button type="button" className="btn-link logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </header>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
