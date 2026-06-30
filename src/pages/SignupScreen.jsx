import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthScreens.css';

export default function SignupScreen() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const isValid =
    form.fullName.trim() !== '' &&
    form.phone.trim() !== '' &&
    form.email.trim() !== '' &&
    form.password.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      navigate('/profile');
    }
  };

  return (
    <div className="auth-screen">
      <form className="auth-content" onSubmit={handleSubmit}>
        <h1 className="auth-title">
          Create your<br />PopX account
        </h1>

        <div className="field">
          <label className="field-label">
            Full Name<span className="required">*</span>
          </label>
          <input
            type="text"
            className="field-input"
            value={form.fullName}
            onChange={update('fullName')}
          />
        </div>

        <div className="field">
          <label className="field-label">
            Phone number<span className="required">*</span>
          </label>
          <input
            type="tel"
            className="field-input"
            value={form.phone}
            onChange={update('phone')}
          />
        </div>

        <div className="field">
          <label className="field-label">
            Email address<span className="required">*</span>
          </label>
          <input
            type="email"
            className="field-input"
            value={form.email}
            onChange={update('email')}
          />
        </div>

        <div className="field">
          <label className="field-label">
            Password<span className="required">*</span>
          </label>
          <input
            type="password"
            className="field-input"
            value={form.password}
            onChange={update('password')}
          />
        </div>

        <div className="field">
          <label className="field-label">Company name</label>
          <input
            type="text"
            className="field-input"
            value={form.company}
            onChange={update('company')}
          />
        </div>

        <div className="field radio-field">
          <label className="field-label">
            Are you an Agency?<span className="required">*</span>
          </label>
          <div className="radio-group">
            <label className="radio-option">
              <span
                className={`radio-circle ${form.isAgency === 'yes' ? 'checked' : ''}`}
                onClick={() => setForm((p) => ({ ...p, isAgency: 'yes' }))}
              />
              Yes
            </label>
            <label className="radio-option">
              <span
                className={`radio-circle ${form.isAgency === 'no' ? 'checked' : ''}`}
                onClick={() => setForm((p) => ({ ...p, isAgency: 'no' }))}
              />
              No
            </label>
          </div>
        </div>

        <button
          type="submit"
          className={`btn btn-submit-large ${isValid ? 'btn-active' : 'btn-disabled-light'}`}
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
