import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, QrCode, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Seo from '../components/Seo';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/');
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
      <div className="flex-1 bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md animate-fadeInUp">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-[14px] bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B] flex items-center justify-center mx-auto mb-4">
              <QrCode size={24} />
            </div>
            <h1 className="font-display font-bold text-3xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Sign in to QR Gen
            </h1>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1.5">
              Access your dynamic QR codes and scan analytics
            </p>
          </div>

          <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 sm:p-8 shadow-card">
            {error && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="form-label">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
                  <input
                    type="email"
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
                  <label className="form-label mb-0">Password</label>
                  <Link to="/contact" className="text-xs text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
                  <input
                    type="password"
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
                <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-[#E4E4E7] dark:border-white/[0.08] text-center text-sm text-[#52525B] dark:text-[#A1A1AA]">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="text-[#09090B] dark:text-[#FAFAFA] hover:underline font-medium transition-colors">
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
