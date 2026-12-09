import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This function handles fetching the user profile and setting the final state.
    const processSession = async (session) => {
      try {
        if (session?.user) {
          let { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('name, plan, plan_expires_at')
            .eq('id', session.user.id)
            .single();
          // Before the plans migration runs, the plan columns don't exist yet.
          if (profileError && !profile) {
            ({ data: profile } = await supabase.from('profiles').select('name').eq('id', session.user.id).single());
          }
          setUser({ ...session.user, ...profile });
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Error processing session:", error);
        setUser(null);
      } finally {
        // Always stop loading, even if there's an error.
        setLoading(false);
      }
    };

    // onAuthStateChange is the single source of truth for the user's session.
    // It fires on initial load and on every auth event.
    // We removed the redundant getSession() call to prevent race conditions.
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        // The callback itself is synchronous, but it calls an async function.
        // This avoids the deadlocks warned about in the Supabase docs when awaiting
        // other Supabase calls inside the onAuthStateChange callback.
        processSession(session);
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  /** Re-read the profile (e.g. after a payment) without signing in again. */
  const refreshProfile = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return;
    const { data: profile } = await supabase
      .from('profiles')
      .select('name, plan, plan_expires_at')
      .eq('id', session.user.id)
      .single();
    if (profile) setUser((prev) => (prev ? { ...prev, ...profile } : prev));
  };

  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const register = async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name,
        },
      },
    });
    if (error) throw error;
    return data;
  };

  // Requires the Google provider to be enabled in Supabase (Auth > Providers)
  // with https://qr-generator.cloud/dashboard in the allowed redirect URLs.
  const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) throw error;
  };

  // Sends a reset link that returns to /reset-password with a recovery session.
  const resetPassword = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  };

  const updatePassword = async (password) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    loginWithGoogle,
    resetPassword,
    updatePassword,
    logout,
    refreshProfile,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
