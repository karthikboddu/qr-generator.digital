import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MailCheck } from 'lucide-react';
import Seo from '../components/Seo';
import { LogoMark } from '../components/ui';
import { useAuth } from '../context/AuthContext';

function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await resetPassword(email.trim());
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not send the reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo title="Reset your password | QR Gen" description="Get a link to reset your QR Gen password." path="/forgot-password" robots="noindex,nofollow" />
      <div className="flex flex-1 items-center justify-center px-5 py-16 sm:py-24">
        <div className="w-full max-w-[400px] animate-fadeInUp">
          <div className="mb-8 text-center">
            <LogoMark size={40} className="mx-auto mb-6 text-fg" />
            <h1 className="text-display-md">Reset your password</h1>
            <p className="mt-2 text-[15px] text-fg-muted">We'll email you a link to choose a new one.</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
            {sent ? (
              <div className="text-center" role="status">
                <MailCheck size={28} className="mx-auto text-success" />
                <p className="mt-3 text-[15px] text-fg">Check your inbox</p>
                <p className="mt-1 text-[13px] text-fg-muted">
                  If an account exists for <strong className="text-fg">{email}</strong>, a reset link is on its way. It can take a minute to arrive.
                </p>
              </div>
            ) : (
              <form method="post" onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div role="alert" className="rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-[13px] text-danger">
                    {error}
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="dark-input"
                    placeholder="you@example.com"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary h-11 w-full">
                  {loading ? 'Sending…' : 'Send reset link'}
                </button>
              </form>
            )}
          </div>

          <Link to="/login" className="mt-6 flex items-center justify-center gap-1.5 text-sm text-fg-muted hover:text-fg">
            <ArrowLeft size={14} /> Back to sign in
          </Link>
        </div>
      </div>
    </>
  );
}

export default ForgotPasswordPage;
