import { useState } from 'react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ email: '', password: '', confirm: '' });
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    email: !form.email
      ? 'Email is required.'
      : !EMAIL_RE.test(form.email)
      ? 'Enter a valid email, like name@example.com.'
      : '',
    password: !form.password
      ? 'Password is required.'
      : form.password.length < 8
      ? 'Password must be at least 8 characters.'
      : '',
    confirm:
      mode === 'register' && form.confirm !== form.password
        ? 'Passwords do not match.'
        : '',
  };

  const isValid =
    !errors.email && !errors.password && (mode === 'login' || !errors.confirm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true, confirm: true });
    if (isValid) setSubmitted(true);
  };

  const switchMode = (next) => {
    setMode(next);
    setTouched({});
    setSubmitted(false);
  };

  const showError = (field) => touched[field] && errors[field];

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="tabs" role="tablist">
          <button
            role="tab"
            aria-selected={mode === 'login'}
            className={mode === 'login' ? 'tab active' : 'tab'}
            onClick={() => switchMode('login')}
          >
            Login
          </button>
          <button
            role="tab"
            aria-selected={mode === 'register'}
            className={mode === 'register' ? 'tab active' : 'tab'}
            onClick={() => switchMode('register')}
          >
            Register
          </button>
        </div>

        <h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(showError('email'))}
              aria-describedby="email-error"
            />
            <small id="email-error" className="error" role="alert">
              {showError('email')}
            </small>
          </label>

          <label className="field">
            <span>Password</span>
            <div className="password-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(showError('password'))}
                aria-describedby="password-error"
              />
              <button
                type="button"
                className="toggle"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <small id="password-error" className="error" role="alert">
              {showError('password')}
            </small>
          </label>

          {mode === 'register' && (
            <label className="field">
              <span>Confirm password</span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirm"
                value={form.confirm}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(showError('confirm'))}
                aria-describedby="confirm-error"
              />
              <small id="confirm-error" className="error" role="alert">
                {showError('confirm')}
              </small>
            </label>
          )}

          <button type="submit" className="submit" disabled={!isValid && touched.email}>
            {mode === 'login' ? 'Log in' : 'Register'}
          </button>
        </form>

        {submitted && (
          <p className="success" role="status">
            {mode === 'login' ? 'Logged in successfully.' : 'Account created successfully.'}
          </p>
        )}
      </div>
    </div>
  );
}
