'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            {t.howItWorks.title}
          </p>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight">
            {t.howItWorks.subtitle}
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[calc(16.67%+1.5rem)] right-[calc(16.67%+1.5rem)] h-px bg-gradient-to-r from-blue-200 via-violet-200 to-blue-200" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {t.howItWorks.steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-6">
                {/* Step circle */}
                <div className="relative flex-shrink-0">
                  <div className="w-24 h-24 rounded-full bg-white border-2 border-blue-100 shadow-lg shadow-blue-500/10 flex flex-col items-center justify-center gap-0.5">
                    <span className="text-xs font-semibold text-blue-500 tracking-widest">
                      {step.number}
                    </span>
                    <span className="text-xl font-extrabold text-neutral-900">
                      {step.title}
                    </span>
                  </div>
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-full bg-blue-400/10 blur-xl -z-10" />
                </div>

                {/* Content */}
                <div className="max-w-xs">
                  <p className="text-neutral-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
