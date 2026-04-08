'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function CTA() {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden bg-neutral-950">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
          {t.cta.title}
        </h2>
        <p className="text-lg text-neutral-400 mb-10 leading-relaxed">
          {t.cta.subtitle}
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/20 text-green-400 px-8 py-4 rounded-2xl font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {language === 'nl' ? 'Bedankt! We nemen snel contact op.' : "Thanks! We'll be in touch soon."}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jouw@email.com"
              className="flex-1 bg-white/5 border border-white/10 text-white placeholder-neutral-500 px-5 py-4 rounded-full focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-semibold px-7 py-4 rounded-full transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 whitespace-nowrap"
            >
              {t.cta.button}
            </button>
          </form>
        )}

        <p className="mt-5 text-sm text-neutral-600">
          {t.cta.note}
        </p>
      </div>
    </section>
  );
}
