'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Zap, TrendingUp, Clock, Eye } from 'lucide-react';

const icons = [Zap, TrendingUp, Clock, Eye];

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section id="why-us" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
              {t.whyUs.title}
            </p>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight mb-6">
              {t.whyUs.subtitle}
            </h2>
            <p className="text-neutral-500 leading-relaxed mb-8 text-lg">
              {t.whyUs.reasons[0].description}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
            >
              {t.nav.cta}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right: reason cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.whyUs.reasons.map((reason, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={i}
                  className="bg-neutral-50 border border-neutral-100 rounded-2xl p-6 hover:bg-white hover:shadow-md hover:border-blue-100 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center mb-4">
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className="font-bold text-neutral-900 mb-2">{reason.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
