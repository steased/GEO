'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Search, FileText, Award, BarChart3 } from 'lucide-react';

const icons = [Search, FileText, Award, BarChart3];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            {t.services.title}
          </p>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight">
            {t.services.subtitle}
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.services.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="group relative bg-white border border-neutral-100 rounded-3xl p-8 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
              >
                {/* Background accent on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-50/0 to-violet-50/0 group-hover:from-blue-50/60 group-hover:to-violet-50/30 transition-all duration-300 pointer-events-none" />

                <div className="relative">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center mb-6 group-hover:from-blue-200 group-hover:to-violet-200 transition-all duration-300">
                    <Icon size={22} className="text-blue-600" />
                  </div>

                  {/* Number */}
                  <span className="absolute top-0 right-0 text-6xl font-black text-neutral-50 select-none leading-none group-hover:text-blue-50 transition-colors duration-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-neutral-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
