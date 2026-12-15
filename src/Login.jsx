import { useState } from 'react';

const LOGIN_EMAIL = 'rohitbeatz@gmail.com';
// SHA-256 of the login password (never store plaintext in source)
const LOGIN_PASSWORD_HASH =
  'fe6cad6f8575bae78a2d0e5b2eae2ccd2d0fbd3bef6538ac0d5dbda048686ab4';

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const passwordHash = await sha256Hex(password);
      if (email === LOGIN_EMAIL && passwordHash === LOGIN_PASSWORD_HASH) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('loginTime', new Date().toISOString());
        onLogin();
      } else {
        setError('Invalid email or password. Please try again.');
        setPassword('');
      }
    } catch {
      setError('Login failed. Please try again.');
      setPassword('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="login-body">
      <div className="login-box">
        <h1 className="login-title">📊 INTR1 Dashboard</h1>
        <h2 className="login-subtitle">Login to Continue</h2>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email" required autoComplete="email" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password" required autoComplete="current-password" />
          </div>
          {error && <div className="error-msg">{error}</div>}
          <button type="submit" className="login-button" disabled={submitting}>
            {submitting ? 'Logging in…' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
