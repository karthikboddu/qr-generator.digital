import React from 'react';
import Seo from '../components/Seo';
import { Target, Zap, ShieldCheck, Award, Users, Rocket } from 'lucide-react';

function AboutPage() {
  return (
    <>
      <Seo
        title="About | QR Gen"
        description="Learn about QR Gen, our privacy-first QR code generator, and how we help creators and businesses bridge physical and digital."
        path="/about"
      />

      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto animate-fadeInUp">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Our Mission
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              The clean bridge between physical and digital
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              We build fast, privacy-respecting QR infrastructure that helps teams and creators connect print touchpoints to measurable digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Target,
                title: 'Powerful & Free',
                desc: 'Create high-resolution static QR codes for any purpose with zero watermarks.',
                color: 'text-[#09090B] dark:text-[#FAFAFA]',
              },
              {
                icon: Zap,
                title: 'Instant Rendering',
                desc: 'Generated directly in your browser in milliseconds with immediate PNG and SVG downloads.',
                color: 'text-[#71717A]',
              },
              {
                icon: ShieldCheck,
                title: 'Privacy First',
                desc: 'Static QR payloads and uploaded logos stay local on your device—never stored without consent.',
                color: 'text-[#10B981]',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 text-center"
              >
                <div className={`w-12 h-12 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center mx-auto mb-5 ${item.color}`}>
                  <item.icon size={22} />
                </div>
                <h2 className="font-display font-semibold text-lg text-[#09090B] dark:text-[#FAFAFA] mb-2">{item.title}</h2>
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-8">
              <h2 className="font-display font-bold text-2xl text-[#09090B] dark:text-[#FAFAFA] mb-4">Why QR Gen</h2>
              <div className="space-y-4 text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                <p>
                  Most QR generators either clutter the screen with ads or lock basic exports behind surprise paywalls. We built QR Gen to deliver a modern, trustworthy tool that feels like real developer-grade SaaS.
                </p>
                <p>
                  Whether you are printing a restaurant menu, sharing Wi-Fi credentials, collecting wedding RSVPs, or managing dynamic marketing campaigns, every workflow stays fast and reliable.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              {[
                { icon: Award, title: 'Level-H Reliability', desc: 'Maximum 30% error correction keeps codes scannable with embedded logos.' },
                { icon: Users, title: 'Built for Teams & Creators', desc: 'Clean templates, bulk CSV generation, and dynamic links.' },
                { icon: Rocket, title: 'Continuous Improvement', desc: 'Regularly refined for speed, accessibility, and print fidelity.' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[16px] p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA] shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">{item.title}</h3>
                    <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutPage;
