import { supabase } from '../supabaseClient';

const CHECKOUT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';
let checkoutPromise;

/** Loads Razorpay Checkout once, only when someone starts a payment. */
function loadCheckout() {
  if (typeof window !== 'undefined' && window.Razorpay) return Promise.resolve(window.Razorpay);
  if (!checkoutPromise) {
    checkoutPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = CHECKOUT_SRC;
      script.async = true;
      script.onload = () => resolve(window.Razorpay);
      script.onerror = () => {
        checkoutPromise = null;
        reject(new Error('Could not load the payment window. Check your connection and try again.'));
      };
      document.body.appendChild(script);
    });
  }
  return checkoutPromise;
}

async function callFunction(name, body) {
  const { data, error } = await supabase.functions.invoke(name, { body });
  if (error) {
    let message = 'Something went wrong. Please try again.';
    try {
      const detail = await error.context?.json?.();
      if (detail?.error) message = detail.error;
    } catch {
      /* keep the generic message */
    }
    throw new Error(message);
  }
  return data;
}

/**
 * Opens Razorpay Checkout for Pro. Resolves with { plan, plan_expires_at }
 * once the payment is verified, or null if the customer closes the window.
 */
export async function startProCheckout({ period, user }) {
  const [Razorpay, order] = await Promise.all([loadCheckout(), callFunction('razorpay-order', { period })]);

  return new Promise((resolve, reject) => {
    let lastFailure = null;
    const checkout = new Razorpay({
      key: order.key_id,
      order_id: order.order_id,
      amount: order.amount,
      currency: order.currency,
      name: 'QR Gen',
      description: period === 'yearly' ? 'Pro, 1 year' : 'Pro, 1 month',
      prefill: { email: order.email || user?.email || '', name: user?.name || '' },
      notes: { period },
      theme: { color: '#2F54EB' },
      handler: async (response) => {
        try {
          resolve(await callFunction('razorpay-verify', response));
        } catch (err) {
          reject(err);
        }
      },
      // Closed without paying. If an attempt failed, say why.
      modal: { ondismiss: () => (lastFailure ? reject(lastFailure) : resolve(null)) },
    });
    // Razorpay keeps the window open so the customer can retry another method.
    checkout.on('payment.failed', (res) => {
      lastFailure = new Error(res?.error?.description || 'The payment failed. You have not been charged.');
    });
    checkout.open();
  });
}
