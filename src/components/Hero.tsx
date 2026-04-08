'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/60 via-white to-white pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Glow blobs */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-violet-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-blue-200 bg-blue-50 text-blue-700 text-xs font-semibold px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            {t.hero.badge}
          </div>

          {/* Headline */}
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-neutral-900 tracking-tight leading-[1.05]">
              {t.hero.headline}{' '}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                {t.hero.headlineAccent}
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <p className="max-w-2xl text-lg lg:text-xl text-neutral-500 leading-relaxed">
            {t.hero.subheadline}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-700 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 shadow-lg shadow-neutral-900/10 hover:shadow-xl hover:-translate-y-0.5"
            >
              {t.hero.cta}
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-neutral-700 hover:text-neutral-900 font-semibold px-8 py-4 rounded-full text-base border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-all duration-200"
            >
              {t.hero.ctaSecondary}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* AI logos strip */}
          <div className="flex items-center gap-2 text-xs text-neutral-400 font-medium mt-2">
            <span>Geoptimaliseerd voor</span>
            {['ChatGPT', 'Gemini', 'Perplexity', 'Claude'].map((ai) => (
              <span
                key={ai}
                className="px-2.5 py-1 bg-white border border-neutral-200 rounded-full text-neutral-600 text-xs font-medium shadow-sm"
              >
                {ai}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="w-full max-w-3xl mt-8 grid grid-cols-3 gap-4">
            {[
              { value: t.hero.stat1Value, label: t.hero.stat1Label },
              { value: t.hero.stat2Value, label: t.hero.stat2Label },
              { value: t.hero.stat3Value, label: t.hero.stat3Label },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm flex flex-col items-center gap-1"
              >
                <span className="text-2xl lg:text-3xl font-extrabold text-neutral-900">
                  {stat.value}
                </span>
                <span className="text-xs text-neutral-500 text-center leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
