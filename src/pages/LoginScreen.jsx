import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthScreens.css';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isValid = email.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault();
    if (isValid) {
      navigate('/profile');
    }
  };

  return (
    <div className="auth-screen">
      <form className="auth-content" onSubmit={handleLogin}>
        <h1 className="auth-title">
          Signin to your<br />PopX account
        </h1>
        <p className="auth-subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <div className="field">
          <label className="field-label">Email Address</label>
          <input
            type="email"
            className="field-input"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label className="field-label">Password</label>
          <input
            type="password"
            className="field-input"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className={`btn btn-submit ${isValid ? 'btn-active' : 'btn-disabled'}`}
          disabled={!isValid}
        >
          Login
        </button>
      </form>
    </div>
  );
}
