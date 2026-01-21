'use client';

import { useRouter } from 'next/navigation';
import { useTranslation } from '../lib/i18n-client';

/**
 * Hero Section Component
 * BORBÓR water brand hero section with blue background, water bubbles, and modern design
 * Fully responsive - large image for desktop, optimized for mobile
 */
export function HeroCarousel() {
  const router = useRouter();
  const { t } = useTranslation();

  const handleShopNow = () => {
    router.push('/products');
  };

  const handleLearnMore = () => {
    router.push('/about');
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden bg-[#4A90E2]">
      {/* Water Bubbles Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        {/* Large bubbles for desktop */}
        <div className="hidden md:block">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/20 blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-40 h-40 rounded-full bg-white/15 blur-xl animate-pulse delay-300"></div>
          <div className="absolute bottom-32 left-1/4 w-36 h-36 rounded-full bg-white/25 blur-xl animate-pulse delay-700"></div>
          <div className="absolute bottom-20 right-1/3 w-28 h-28 rounded-full bg-white/20 blur-xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-44 h-44 rounded-full bg-white/10 blur-xl animate-pulse delay-500"></div>
        </div>
        {/* Smaller bubbles for mobile */}
        <div className="md:hidden">
          <div className="absolute top-16 left-4 w-20 h-20 rounded-full bg-white/20 blur-lg animate-pulse"></div>
          <div className="absolute top-32 right-8 w-24 h-24 rounded-full bg-white/15 blur-lg animate-pulse delay-300"></div>
          <div className="absolute bottom-24 left-1/4 w-22 h-22 rounded-full bg-white/25 blur-lg animate-pulse delay-700"></div>
          <div className="absolute bottom-16 right-1/3 w-18 h-18 rounded-full bg-white/20 blur-lg animate-pulse delay-1000"></div>
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32">
        <div className="text-center max-w-4xl">
          {/* Small label above title */}
          <div className="mb-4 md:mb-6">
            <span className="inline-block px-4 py-1.5 bg-[#6BA3E8] text-white text-xs md:text-sm font-medium uppercase tracking-wider rounded">
              {t('home.hero_experience_purity')}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
            {t('home.hero_title_line1')}{' '}
            <span className="text-[#6BA3E8]">{t('home.hero_title_line2')}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 mb-6 md:mb-8 font-medium">
            {t('home.hero_subtitle')}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
            <button
              onClick={handleShopNow}
              className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-[#6BA3E8] text-white rounded-lg hover:bg-[#5A93D8] transition-all font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {t('home.hero_button_shop_now')}
            </button>
            <button
              onClick={handleLearnMore}
              className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-white text-[#4A90E2] border-2 border-[#4A90E2] rounded-lg hover:bg-gray-50 transition-all font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {t('home.hero_button_learn_more')}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
        <svg
          className="w-6 h-6 md:w-8 md:h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
}

