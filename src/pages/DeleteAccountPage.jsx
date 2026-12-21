import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import Seo from '../components/Seo';
import { LogoMark } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';

const CONTACT_EMAIL = 'hello@qr-generator.cloud';

/**
 * Account deletion page. Google Play requires a web page where users of the
 * Android app can request deletion of their account and data.
 */
function DeleteAccountPage() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const handleDelete = async (e) => {
    e.preventDefault();
    if (confirm !== 'DELETE') return;
    setBusy(true);
    setError('');
    const { error: fnError } = await supabase.functions.invoke('delete-account', { body: { confirm: 'DELETE' } });
    if (fnError) {
      let message = 'Your account could not be deleted right now. Please try again.';
      try {
        const detail = await fnError.context?.json?.();
        if (detail?.error) message = detail.error;
      } catch {
        /* keep the generic message */
      }
      setError(message);
      setBusy(false);
      return;
    }
    await logout().catch(() => {});
    setDone(true);
    setBusy(false);
  };

  return (
    <>
      <Seo
        title="Delete your account | QR Gen"
        description="Delete your QR Gen account and its data, for the website and the QR Gen Android app."
        path="/delete-account"
      />
      <div className="flex flex-1 items-center justify-center px-5 py-16 sm:py-24">
        <div className="w-full max-w-[480px] animate-fadeInUp">
          <div className="mb-8 text-center">
            <LogoMark size={40} className="mx-auto mb-6 text-fg" />
            <h1 className="text-display-md">Delete your QR Gen account</h1>
            <p className="mt-2 text-[15px] text-fg-muted">For accounts used on qr-generator.cloud and in the QR Gen Android app.</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 space-y-5">
            {done ? (
              <div className="text-center" role="status">
                <p className="text-[15px] font-medium text-fg">Your account has been deleted.</p>
                <p className="mt-1 text-[13px] text-fg-muted">Your codes and data are gone. Thanks for using QR Gen.</p>
                <button type="button" onClick={() => navigate('/')} className="btn-primary mt-5 h-11 w-full">
                  Back to home
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-2 text-[14px] text-fg-muted leading-relaxed">
                  <p className="font-medium text-fg">What gets deleted, permanently:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Your account (email, name and sign-in)</li>
                    <li>Your saved QR codes and dynamic QR codes. Printed dynamic codes stop working.</li>
                    <li>Scan analytics for your codes</li>
                    <li>Your plan and payment records held by QR Gen. Remaining Pro time is not refunded.</li>
                  </ul>
                  <p>Static codes and history saved on your phone stay there until you uninstall the app.</p>
                </div>

                {loading ? null : user ? (
                  <form method="post" onSubmit={handleDelete} className="space-y-4">
                    {error && (
                      <div role="alert" className="rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-[13px] text-danger">
                        {error}
                      </div>
                    )}
                    <p className="text-[13px] text-fg-muted">
                      Signed in as <strong className="text-fg">{user.email}</strong>
                    </p>
                    <div>
                      <label htmlFor="confirm" className="form-label">Type DELETE to confirm</label>
                      <input
                        id="confirm"
                        autoComplete="off"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        className="dark-input"
                        placeholder="DELETE"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={busy || confirm !== 'DELETE'}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-danger px-4 text-sm font-medium text-white disabled:opacity-50"
                    >
                      <Trash2 size={16} /> {busy ? 'Deleting…' : 'Delete my account'}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-3">
                    <Link to="/login" state={{ from: '/delete-account' }} className="btn-primary flex h-11 w-full items-center justify-center">
                      Sign in to delete your account
                    </Link>
                    <p className="text-[13px] text-fg-muted">
                      Can’t sign in? Email <a className="text-fg underline" href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20QR%20Gen%20account`}>{CONTACT_EMAIL}</a>{' '}
                      from the address on your account and we’ll delete it within 30 days.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          <Link to="/privacy-policy" className="mt-6 flex items-center justify-center gap-1.5 text-sm text-fg-muted hover:text-fg">
            <ArrowLeft size={14} /> Privacy policy
          </Link>
        </div>
      </div>
    </>
  );
}

export default DeleteAccountPage;
