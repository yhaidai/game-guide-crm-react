import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { actions } from '../../context/AppStateContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { state, dispatch } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  if (state.currentAdmin) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const admin = state.admins.find((a) => a.username === username && a.password === password);
    if (!admin) {
      setError('Invalid username or password');
      return;
    }
    dispatch(actions.login(username, password));
    navigate(from, { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card-header">
          <h1>Admin Login</h1>
          <p className="login-subtitle">Sign in to manage games and guides</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
              placeholder="Enter your username"
            />
          </div>
          <div className="login-form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="Enter your password"
            />
          </div>
          {error && <p className="form-error login-error">{error}</p>}
          <button type="submit" className="login-submit">Log in</button>
        </form>
        <p className="login-hint">Demo: vibetillidie / vibetillidie</p>
      </div>
    </div>
  );
}
