import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

const UPDATED = 'December 21, 2026';
const CONTACT_EMAIL = 'hello@qr-generator.cloud';

function Section({ id, title, children }) {
  return (
    <section id={id} className="space-y-3 scroll-mt-24">
      <h2 className="font-display font-semibold text-xl text-fg">{title}</h2>
      <div className="space-y-3 text-sm sm:text-base text-fg-muted leading-relaxed">{children}</div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const strong = (text) => <strong className="text-fg">{text}</strong>;

function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy | QR Gen"
        description="How QR Gen (website and Android app) handles your account, QR codes, scan analytics, payments, camera and photos, and how to delete your account."
        path="/privacy-policy"
      />

      <div className="bg-canvas py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto animate-fadeInUp">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-success mb-3">Privacy</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-tight">Privacy Policy</h1>
            <p className="mt-3 text-sm text-fg-subtle">Last updated: {UPDATED}</p>
          </div>

          <div className="bg-surface border border-line rounded-[20px] p-7 sm:p-10 space-y-9 shadow-card">
            <Section id="who" title="1. Who we are">
              <p>
                This policy covers QR Gen: the website at qr-generator.cloud and the QR Gen Android app (package
                cloud.qrgenerator.app). In this policy, “we” means the QR Gen team. Questions go to{' '}
                <a className="text-fg underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or our{' '}
                <Link className="text-fg underline" to="/contact">contact page</Link>.
              </p>
            </Section>

            <Section id="no-account" title="2. What stays on your device">
              <p>
                You can make static QR codes and scan codes without an account. These never leave your device:
              </p>
              <List
                items={[
                  <>{strong('Static QR codes.')} They are drawn in your browser or in the app. What you type (links, Wi-Fi passwords, UPI IDs, contact details) is not sent to us.</>,
                  <>{strong('Logos')} you add to a code are processed in your browser.</>,
                  <>{strong('Codes you scan')} and your scan history in the app. Scanning happens on the phone.</>,
                  <>{strong('Codes you save in the app')} without signing in.</>,
                ]}
              />
            </Section>

            <Section id="collect" title="3. What we collect">
              <p>{strong('Your account.')} When you register: your email address, your name if you give it, and a password (stored only as a secure hash by our database provider). If you sign in with Google, we receive your name and email from Google.</p>
              <p>{strong('Codes you save to your account.')} Dynamic QR codes (title and destination link) and QR codes you choose to save in your dashboard.</p>
              <p>
                {strong('Scans of your dynamic codes.')} When someone scans a dynamic code, the visit passes through our server so it can
                redirect them. We record the time, IP address, device type, operating system, browser, and approximate city and country
                worked out from the IP address. You see this as analytics for your own codes.
              </p>
              <p>{strong('Website visits.')} The page visited, the referring page, the browser’s user agent and the IP address, to understand traffic and stop abuse.</p>
              <p>
                {strong('Payments.')} Pro is paid through Razorpay on the website or Google Play in the app. We never see or store card or bank
                details. We store the order or purchase reference, the plan, the amount, and when Pro ends.
              </p>
              <p>{strong('Messages you send us')} through the contact form: your name, email and message.</p>
            </Section>

            <Section id="android" title="4. The Android app">
              <List
                items={[
                  <>{strong('Camera.')} Used only to scan codes while the Scan screen is open. Images are read on the phone and are not saved or uploaded.</>,
                  <>{strong('Photos.')} If you choose “Scan from a photo”, the system photo picker gives the app only the one photo you pick, which is read on the phone. When you tap “Save image”, the app adds the QR code image to your photos. It does not read your other photos.</>,
                  <>{strong('Sharing to QR Gen.')} Text or a link you share from another app is turned into a code on the phone.</>,
                  <>{strong('Screen brightness.')} Counter mode brightens the screen only while it is open.</>,
                  <>{strong('Signing in')} is optional and uses the same account and data described above.</>,
                ]}
              />
              <p>The app has no ads, no advertising ID and no third-party analytics or tracking.</p>
            </Section>

            <Section id="use" title="5. How we use it">
              <List
                items={[
                  'To run your account, show your codes and redirect scans of your dynamic codes.',
                  'To show you scan analytics for your own codes.',
                  'To process payments and switch Pro on or off.',
                  'To answer messages and keep the service secure (for example, blocking abuse).',
                ]}
              />
              <p>We do not sell your data, use it for advertising, or share it with advertisers.</p>
            </Section>

            <Section id="processors" title="6. Services that process data for us">
              <List
                items={[
                  <>{strong('Supabase')}: database, sign-in and server functions.</>,
                  <>{strong('Netlify')}: website hosting.</>,
                  <>{strong('Razorpay')}: website payments.</>,
                  <>{strong('Google')}: Google sign-in, and Google Play for app downloads and in-app payments.</>,
                ]}
              />
              <p>Each handles data under its own privacy policy. Data may be processed outside India. Data is sent over encrypted connections (HTTPS).</p>
            </Section>

            <Section id="retention" title="7. How long we keep data">
              <p>
                Account data, saved codes and scan analytics are kept while your account exists. Website visit logs are kept only as long as
                they are useful for understanding traffic and preventing abuse. Payment providers (Razorpay, Google Play) keep their own
                payment records as the law requires.
              </p>
            </Section>

            <Section id="delete" title="8. Deleting your account and data">
              <p>
                You can delete your account at any time on the{' '}
                <Link className="text-fg underline" to="/delete-account">Delete account</Link> page, or in the app under Account → Delete
                account. This permanently deletes your account, profile, saved and dynamic QR codes, their scan analytics, and your payment
                records held by us. Dynamic codes stop redirecting. Pro time left is not refunded.
              </p>
              <p>
                If you can’t sign in, email {CONTACT_EMAIL} from the address on your account and we will delete it within 30 days.
                Static codes and history on your phone are removed by uninstalling the app or clearing its storage.
              </p>
            </Section>

            <Section id="children" title="9. Children">
              <p>QR Gen is not directed at children under 13, and we do not knowingly collect their data. If you think a child has given us data, contact us and we will delete it.</p>
            </Section>

            <Section id="cookies" title="10. Cookies and local storage">
              <p>We use no advertising or third-party tracking cookies. Local storage keeps you signed in and remembers small settings.</p>
            </Section>

            <Section id="changes" title="11. Changes">
              <p>If we change this policy, we will update the date at the top. Significant changes will be shown on the site or in the app.</p>
            </Section>
          </div>
        </div>
      </div>
    </>
  );
}

export default PrivacyPolicyPage;
