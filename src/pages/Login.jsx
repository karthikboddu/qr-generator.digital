import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Seo from '../components/Seo';
import { LogoMark } from '../components/ui';
import OAuthButtons from '../components/OAuthButtons';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [signedIn, setSignedIn] = useState(false);

  // Leave the login page as soon as a session exists: after signing in here,
  // or when an already signed-in user opens /login.
  useEffect(() => {
    if (user) navigate(location.state?.from || '/dashboard', { replace: true });
  }, [user, signedIn, navigate, location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      // Navigate once the auth context has the user (see effect below);
      // navigating straight away raced the profile load and bounced back here.
      setSignedIn(true);
    } catch {
      setError('Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="Sign In | QR Gen"
        description="Sign in to your QR Gen workspace to manage dynamic QR codes, analytics, and saved links."
        path="/login"
        robots="noindex,nofollow"
      />
      <div className="flex-1 flex items-center justify-center px-5 py-16 sm:py-24">
        <div className="w-full max-w-[400px] animate-fadeInUp">
          <div className="text-center mb-8">
            <LogoMark size={40} className="mx-auto mb-6 text-fg" />
            <h1 className="text-display-md">
              Sign in to QR Gen
            </h1>
            <p className="text-sm text-fg-muted mt-1.5">
              Access your dynamic QR codes and scan analytics
            </p>
          </div>

          <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-soft">
            {error && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-danger/5 border border-danger/20 text-[13px] text-danger">
                {error}
              </div>
            )}

            <OAuthButtons onError={setError} />

            <form method="post" onSubmit={handleSubmit} className="space-y-5">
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
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="password" className="form-label mb-0">Password</label>
                  <Link to="/forgot-password" className="tap-target text-xs text-fg-muted hover:text-fg transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
                  <input
                    type="password"
                    id="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="dark-input pl-10 h-11"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full h-11 text-sm"
              >
                <span>{loading ? 'Signing in...' : 'Sign in'}</span>
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-line text-center text-sm text-fg-muted ">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="tap-target text-fg hover:underline font-medium transition-colors">
                Create one
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
