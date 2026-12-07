import React, { useState } from 'react';
import Seo from '../components/Seo';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { cn } from '../lib/utils';
import { Mail, Send, MessageSquare, CheckCircle2, ShieldCheck, LifeBuoy, AlertCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

const ContactSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Too short').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  message: Yup.string().min(10, 'Message is too short').required('Required'),
});

function ContactPage() {
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      message: '',
    },
    validationSchema: ContactSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setError(null);
      try {
        const { error: submitError } = await supabase
          .from('contact_submissions')
          .insert([
            {
              name: values.name,
              email: values.email,
              message: values.message,
              user_id: user?.id || null,
            },
          ]);

        if (submitError) throw submitError;

        setSubmitted(true);
        resetForm();
        setTimeout(() => setSubmitted(false), 5000);
      } catch (err) {
        console.error('Error submitting contact form:', err);
        setError('Failed to send message. Please try again later.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <>
      <Seo
        title="Contact | QR Gen"
        description="Contact QR Gen with support questions, bug reports, feature requests, or partnership inquiries."
        path="/contact"
      />

      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto animate-fadeInUp">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Contact &amp; Support
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Get in touch
            </h1>
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              Questions about dynamic campaigns, export formats, or partnerships? Send us a note and our team will respond.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 sm:p-9 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA]">
                  <Send size={18} />
                </div>
                <h2 className="font-display font-semibold text-xl text-[#09090B] dark:text-[#FAFAFA]">Send a Message</h2>
              </div>

              <form onSubmit={formik.handleSubmit} className="space-y-5">
                {submitted && (
                  <div className="p-4 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 text-[#34D399] text-sm flex items-center gap-2.5">
                    <CheckCircle2 size={17} />
                    Thank you! Your message has been sent.
                  </div>
                )}

                {error && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm flex items-center gap-2.5">
                    <AlertCircle size={17} />
                    {error}
                  </div>
                )}

                <div>
                  <label className="form-label">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.name}
                    className={cn('dark-input', formik.touched.name && formik.errors.name && 'border-red-500/50')}
                    placeholder="Your name"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <p className="text-red-400 text-xs mt-1">{formik.errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="form-label">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className={cn('dark-input', formik.touched.email && formik.errors.email && 'border-red-500/50')}
                    placeholder="you@company.com"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-red-400 text-xs mt-1">{formik.errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.message}
                    className={cn('dark-textarea', formik.touched.message && formik.errors.message && 'border-red-500/50')}
                    placeholder="How can we help?"
                  />
                  {formik.touched.message && formik.errors.message && (
                    <p className="text-red-400 text-xs mt-1">{formik.errors.message}</p>
                  )}
                </div>

                <button type="submit" disabled={formik.isSubmitting} className="btn-primary w-full h-11 text-sm">
                  <span>{formik.isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!formik.isSubmitting && <Send size={15} />}
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <LifeBuoy size={18} className="text-[#71717A]" />
                  <h3 className="font-display font-semibold text-base text-[#09090B] dark:text-[#FAFAFA]">How we can help</h3>
                </div>
                <ul className="space-y-3 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck size={15} className="text-[#10B981] shrink-0 mt-0.5" />
                    <span>Technical support for exports or scan testing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MessageSquare size={15} className="text-[#09090B] dark:text-[#FAFAFA] shrink-0 mt-0.5" />
                    <span>Custom volume plans &amp; partnership inquiries</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <CheckCircle2 size={18} className="text-[#10B981]" />
                  <h3 className="font-display font-semibold text-base text-[#09090B] dark:text-[#FAFAFA]">Response Time</h3>
                </div>
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                  We typically reply within 24–48 hours. Include your QR type and device when reporting a bug.
                </p>
              </div>

              <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6 text-center">
                <Mail size={20} className="mx-auto mb-2 text-[#09090B] dark:text-[#FAFAFA]" />
                <p className="text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">Direct Email</p>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] mt-1">info@qr-generator.digital</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactPage;
