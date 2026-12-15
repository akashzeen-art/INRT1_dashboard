import { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import { prefetchReportsToday, clearReportsCache } from './utils';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => {
    const ok = localStorage.getItem('isLoggedIn') === 'true';
    if (ok) prefetchReportsToday();
    return ok;
  });

  function handleLogin() {
    prefetchReportsToday();
    setLoggedIn(true);
  }

  function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('loginTime');
    clearReportsCache();
    setLoggedIn(false);
  }

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return <Dashboard onLogout={handleLogout} />;
}
