import { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import UserJourneyPage from './UserJourneyPage';
import { prefetchReportsToday, clearReportsCache } from './utils';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => {
    const ok = localStorage.getItem('isLoggedIn') === 'true';
    if (ok) prefetchReportsToday();
    return ok;
  });
  const [page, setPage] = useState('reports');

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

  if (page === 'userjourney') {
    return <UserJourneyPage onLogout={handleLogout} onNavigate={setPage} />;
  }

  return <Dashboard onLogout={handleLogout} onNavigate={setPage} />;
}
