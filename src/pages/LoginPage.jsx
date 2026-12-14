import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name] || errors.form) {
      setErrors((prev) => ({ ...prev, [name]: '', form: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const result = login(formData);

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    navigate('/dashboard');
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Log In</h1>
        <p className="page-subtitle">
          Sign in to view and manage your upcoming events.
        </p>

        {errors.form && (
          <p className="status-banner status-error" role="alert">
            {errors.form}
          </p>
        )}

        <form onSubmit={handleSubmit} className="form-stack" noValidate>
          <div className="form-group">
            <label htmlFor="login-identifier" className="field-label">
              Email or Username
            </label>
            <input
              id="login-identifier"
              name="identifier"
              type="text"
              value={formData.identifier}
              onChange={handleChange}
              className="input-field"
              placeholder="jane@example.com or janedoe"
            />
            {errors.identifier && (
              <p className="field-error">{errors.identifier}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="field-label">
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter your password"
            />
            {errors.password && <p className="field-error">{errors.password}</p>}
          </div>

          <button type="submit" className="btn btn-primary">
            Log In
          </button>
        </form>

        <p className="auth-footer-text">
          Need an account? <Link to="/register">Create one now</Link>.
        </p>
      </div>
    </section>
  );
}