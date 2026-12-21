import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Seo from '../components/Seo';
import { LogoMark } from '../components/ui';
import { useAuth } from '../context/AuthContext';

/**
 * Landing page for the email reset link. Supabase reads the recovery token
 * from the URL and signs the user in; here they set the new password.
 */
function ResetPasswordPage() {
  const { user, loading: authLoading, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 8) return setError('Use at least 8 characters.');
    if (password !== confirm) return setError('The passwords do not match.');
    setSaving(true);
    try {
      await updatePassword(password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Could not update your password. Please try again.');
      setSaving(false);
    }
  };

  const linkInvalid = !authLoading && !user;

  return (
    <>
      <Seo title="Choose a new password | QR Gen" description="Set a new password for your QR Gen account." path="/reset-password" robots="noindex,nofollow" />
      <div className="flex flex-1 items-center justify-center px-5 py-16 sm:py-24">
        <div className="w-full max-w-[400px] animate-fadeInUp">
          <div className="mb-8 text-center">
            <LogoMark size={40} className="mx-auto mb-6 text-fg" />
            <h1 className="text-display-md">Choose a new password</h1>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
            {linkInvalid ? (
              <div className="text-center">
                <p className="text-[15px] text-fg">This reset link has expired or was already used.</p>
                <Link to="/forgot-password" className="btn-primary mt-5 w-full">Send a new link</Link>
              </div>
            ) : (
              <form method="post" onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div role="alert" className="rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-[13px] text-danger">{error}</div>
                )}
                <div>
                  <label htmlFor="new-password" className="form-label">New password</label>
                  <input id="new-password" type="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="dark-input" />
                </div>
                <div>
                  <label htmlFor="confirm-new-password" className="form-label">Confirm new password</label>
                  <input id="confirm-new-password" type="password" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="dark-input" />
                </div>
                <button type="submit" disabled={saving || authLoading} className="btn-primary h-11 w-full">
                  {saving ? 'Saving…' : 'Save new password'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ResetPasswordPage;
