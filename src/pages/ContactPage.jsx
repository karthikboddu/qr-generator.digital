import React, { useState } from 'react';
import Seo from '../components/Seo';
import { Container, PageHero } from '../components/ui';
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

      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        description="Questions about dynamic campaigns, export formats, volume plans or partnerships? Send us a note."
      />
      <section className="pb-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-soft">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-canvas border border-line flex items-center justify-center text-fg ">
                  <Send size={18} />
                </div>
                <h2 className="text-lg font-semibold">Send a Message</h2>
              </div>

              <form onSubmit={formik.handleSubmit} className="space-y-5">
                {submitted && (
                  <div className="p-4 rounded-xl bg-success-soft border border-success/20 text-success text-sm flex items-center gap-2.5">
                    <CheckCircle2 size={17} />
                    Thank you! Your message has been sent.
                  </div>
                )}

                {error && (
                  <div className="p-4 rounded-xl bg-danger/5 border border-danger/20 text-danger text-sm flex items-center gap-2.5">
                    <AlertCircle size={17} />
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.name}
                    className={cn('dark-input', formik.touched.name && formik.errors.name && 'border-danger/60')}
                    placeholder="Your name"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <p className="text-danger text-xs mt-1.5">{formik.errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className={cn('dark-input', formik.touched.email && formik.errors.email && 'border-danger/60')}
                    placeholder="you@company.com"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-danger text-xs mt-1.5">{formik.errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.message}
                    className={cn('dark-textarea', formik.touched.message && formik.errors.message && 'border-danger/60')}
                    placeholder="How can we help?"
                  />
                  {formik.touched.message && formik.errors.message && (
                    <p className="text-danger text-xs mt-1.5">{formik.errors.message}</p>
                  )}
                </div>

                <button type="submit" disabled={formik.isSubmitting} className="btn-primary w-full h-11 text-sm">
                  <span>{formik.isSubmitting ? 'Sending...' : 'Send message'}</span>
                  {!formik.isSubmitting && <Send size={15} />}
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-surface border border-line rounded-2xl p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <LifeBuoy size={18} className="text-fg-subtle" />
                  <h3 className="text-[15px] font-semibold">How we can help</h3>
                </div>
                <ul className="space-y-3 text-sm text-fg-muted ">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck size={15} className="text-success shrink-0 mt-0.5" />
                    <span>Technical support for exports or scan testing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MessageSquare size={15} className="text-fg shrink-0 mt-0.5" />
                    <span>Custom volume plans &amp; partnership inquiries</span>
                  </li>
                </ul>
              </div>

              <div className="bg-surface border border-line rounded-2xl p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <CheckCircle2 size={18} className="text-success" />
                  <h3 className="text-[15px] font-semibold">Response Time</h3>
                </div>
                <p className="text-sm text-fg-muted leading-relaxed">
                  We typically reply within 24–48 hours. Include your QR type and device when reporting a bug.
                </p>
              </div>

              <div className="bg-surface border border-line rounded-2xl p-6 text-center">
                <Mail size={20} className="mx-auto mb-2 text-fg " />
                <p className="text-sm font-medium text-fg ">Direct Email</p>
                <a href="mailto:hello@qr-generator.cloud" className="mt-1 inline-block text-xs text-fg-muted underline hover:text-fg">hello@qr-generator.cloud</a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default ContactPage;
