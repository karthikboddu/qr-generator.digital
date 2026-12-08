import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

/**
 * Plan rules shown in the app. The database enforces the same limits
 * (supabase/migrations/20261208010000_user_plans_and_limits.sql); keep both in sync.
 */
export const FREE_DYNAMIC_QR_LIMIT = 5;

export function isProUser(user) {
  if (!user || user.plan !== 'pro') return false;
  return !user.plan_expires_at || new Date(user.plan_expires_at) > new Date();
}

/** Turn a database plan error into a sentence for people. */
export function planErrorMessage(error) {
  const msg = error?.message || '';
  const match = msg.match(/PLAN_(?:LIMIT|FEATURE):\s*(.*)$/);
  return match ? match[1] : null;
}

/**
 * Current user's plan and dynamic-QR usage.
 * `refresh()` re-counts after creating a code.
 */
export function usePlan() {
  const { user } = useAuth();
  const isPro = isProUser(user);
  const [dynamicCount, setDynamicCount] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!user) {
      setDynamicCount(null);
      return undefined;
    }
    let cancelled = false;
    supabase
      .from('dynamic_qrs')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .then(({ count }) => {
        if (!cancelled) setDynamicCount(count ?? 0);
      });
    return () => {
      cancelled = true;
    };
  }, [user, tick]);

  const limit = isPro ? null : FREE_DYNAMIC_QR_LIMIT;
  return {
    user,
    isPro,
    planName: isPro ? 'Pro' : 'Free',
    expiresAt: user?.plan_expires_at || null,
    dynamicCount,
    dynamicLimit: limit,
    atDynamicLimit: !isPro && dynamicCount !== null && dynamicCount >= FREE_DYNAMIC_QR_LIMIT,
    refresh: () => setTick((t) => t + 1),
  };
}
