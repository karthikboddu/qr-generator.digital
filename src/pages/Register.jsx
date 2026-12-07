import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, QrCode, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Seo from '../components/Seo';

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

      <div className="flex-1 bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md animate-fadeInUp">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-[14px] bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B] flex items-center justify-center mx-auto mb-4">
              <QrCode size={24} />
            </div>
            <h1 className="font-display font-bold text-3xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Create your account
            </h1>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1.5">
              Start creating dynamic QR codes and tracking scans
            </p>
          </div>

          <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 sm:p-8 shadow-card">
            {error && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400">
                {error}
              </div>
            )}

            {successMessage && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 text-xs text-[#34D399]">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="form-label">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="dark-input pl-10 h-11"
                    placeholder="Alex Rivera"
                    required
                  />
                </div>
              </div>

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
                <label className="form-label">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="dark-input pl-10 h-11"
                    placeholder="At least 6 characters"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Confirm Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
                  <input
                    type="password"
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
                <span>{loading ? 'Creating account...' : 'Create Account'}</span>
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-[#E4E4E7] dark:border-white/[0.08] text-center text-sm text-[#52525B] dark:text-[#A1A1AA]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#09090B] dark:text-[#FAFAFA] hover:underline font-medium transition-colors">
                Sign in
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[#71717A]">
            By creating an account, you agree to our{' '}
            <Link to="/privacy-policy" className="text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] underline">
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
