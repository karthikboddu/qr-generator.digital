import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

/** "Continue with Google" plus an "or" divider, shared by login and sign-up. */
function OAuthButtons({ onError }) {
  const { loginWithGoogle } = useAuth();
  const [pending, setPending] = useState(false);

  const handleGoogle = async () => {
    setPending(true);
    try {
      await loginWithGoogle();
    } catch {
      onError?.('Google sign-in is not available right now. Please use email instead.');
      setPending(false);
    }
  };

  return (
    <>
      <button type="button" onClick={handleGoogle} disabled={pending} className="btn-secondary h-11 w-full">
        {pending ? 'Redirecting to Google…' : 'Continue with Google'}
      </button>
      <div className="my-6 flex items-center gap-3 text-[12px] text-fg-subtle" role="separator">
        <span className="h-px flex-1 bg-line" />
        or use email
        <span className="h-px flex-1 bg-line" />
      </div>
    </>
  );
}

export default OAuthButtons;
