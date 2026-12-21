import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Seo from '../components/Seo';
import { LogoMark } from '../components/ui';
import OAuthButtons from '../components/OAuthButtons';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await register(name, email, password);
      setSuccessMessage('Registration successful. Please check your email inbox to verify your account.');
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="Create Account | QR Gen"
        description="Create a QR Gen account to save QR codes, manage dynamic links, and track scan analytics."
        path="/register"
        robots="noindex,nofollow"
      />

      <div className="flex-1 flex items-center justify-center px-5 py-16 sm:py-24">
        <div className="w-full max-w-[400px] animate-fadeInUp">
          <div className="text-center mb-8">
            <LogoMark size={40} className="mx-auto mb-6 text-fg" />
            <h1 className="text-display-md">
              Create your account
            </h1>
            <p className="text-sm text-fg-muted mt-1.5">
              Start creating dynamic QR codes and tracking scans
            </p>
          </div>

          <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-soft">
            {error && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-danger/5 border border-danger/20 text-[13px] text-danger">
                {error}
              </div>
            )}

            {successMessage && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-success-soft border border-success/20 text-[13px] text-success">
                {successMessage}
              </div>
            )}

            <OAuthButtons onError={setError} />

            <form method="post" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="form-label">Full name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
                  <input
                    type="text"
                    id="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="dark-input pl-10 h-11"
                    placeholder="Alex Rivera"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="form-label">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
                  <input
                    type="email"
                    id="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="dark-input pl-10 h-11"
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="form-label">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
                  <input
                    type="password"
                    id="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="dark-input pl-10 h-11"
                    placeholder="At least 6 characters"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirm-password" className="form-label">Confirm password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
                  <input
                    type="password"
                    id="confirm-password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="dark-input pl-10 h-11"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full h-11 text-sm mt-2"
              >
                <span>{loading ? 'Creating account...' : 'Create account'}</span>
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-line text-center text-sm text-fg-muted ">
              Already have an account?{' '}
              <Link to="/login" className="tap-target text-fg hover:underline font-medium transition-colors">
                Sign in
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-fg-subtle">
            By creating an account, you agree to our{' '}
            <Link to="/privacy-policy" className="text-fg-muted hover:text-fg underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;
