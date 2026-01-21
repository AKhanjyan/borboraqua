'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide functionality for hero carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const featuredProducts = [
    {
      id: 1,
      name: 'Natural spring water',
      size: '19L',
      price: '1800 AMD',
      image: '/assets/figma-home/product-19l-7725c1.png',
    },
    {
      id: 2,
      name: 'Natural Spring Water',
      size: '0.5L',
      price: '247 AMD',
      image: '/assets/figma-home/product-05l-7e67ee.png',
    },
    {
      id: 3,
      name: 'Natural Spring Water for kids',
      size: '0.5L',
      price: '168 AMD',
      image: '/assets/figma-home/product-kids-033l-4a51f4.png',
    },
  ];

  const features = [
    {
      id: 1,
      title: 'NON-CARBONATED',
      description: 'Borbor Aqua does not infuse carbon dioxide in any of its bottled water.',
      icon: '🌿',
    },
    {
      id: 2,
      title: 'no artifical ingridients',
      description: 'Borbor Aqua does not include any artificial ingredients in its bottled water',
      icon: '⚠️',
    },
    {
      id: 3,
      title: 'RICH IN MINERALS',
      description: 'Rich in Natural Minerals that provide valuable health benefits.',
      icon: '💎',
    },
  ];

  const trustedBy = [
    { id: 1, name: 'kaiser supermarket', logo: '/assets/figma-home/partner1.png' },
    { id: 2, name: 'PARMA SUPERMARKET', logo: '/assets/figma-home/partner2.png' },
    { id: 3, name: 'SAS SUPERMARKET', logo: '/assets/figma-home/partner3.png' },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Section - Exact Figma Design */}
      <section className="relative w-full h-[500px] md:h-[600px] lg:h-[807px] overflow-hidden">
        {/* Background Images with Parallax Effect */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: currentSlide === 0 ? 1 : 0 }}
          >
            <Image
              src="/assets/figma-home/hero-bg-1-1790b0.png"
              alt="Hero Background 1"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div 
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: currentSlide === 1 ? 1 : 0 }}
          >
            <Image
              src="/assets/figma-home/hero-bg-2-1790b0.png"
              alt="Hero Background 2"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Gradient Overlay - Exact Figma gradient */}
        <div 
          className="absolute inset-0 backdrop-blur-[100px]"
          style={{
            background: 'linear-gradient(180deg, rgba(98, 179, 232, 1) 0%, rgba(221, 216, 216, 0.75) 100%)'
          }}
        />

        {/* Hero Content - Exact Figma positioning */}
        <div className="relative z-10 flex items-end justify-center h-full pb-16 px-6">
          <div className="max-w-[1111px] w-full flex flex-col items-center gap-6">
            {/* Experience Purity Badge - Exact Figma style */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-0.5 bg-white" />
              <span className="text-white text-sm font-bold tracking-[0.1em] uppercase font-montserrat">
                Experience Purity
              </span>
            </div>

            {/* Main Heading - Exact Figma typography */}
            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-[96px] font-black leading-[1em] text-center mb-6 font-montserrat px-4">
              YOUR DAILY DOSE OF FRESHNESS
            </h1>

            {/* Subtitle */}
            <p className="text-white text-base md:text-xl leading-[1.625em] text-center max-w-[512px] mb-4 px-4">
              Natural spring water
            </p>

            {/* CTA Buttons - Exact Figma dimensions */}
            <div className="flex items-center gap-4 flex-wrap justify-center mt-4">
              <Link
                href="/products"
                className="px-[63px] py-4 bg-[#1AC0FD] text-white font-bold text-base leading-[1.5em] rounded-[9999px] hover:bg-[#00D1FF] transition-colors duration-300"
              >
                Shop Now
              </Link>
              <Link
                href="/about"
                className="px-10 py-4 bg-transparent text-white font-bold text-base leading-[1.5em] rounded-[9999px] border-2 border-white hover:bg-white/10 transition-colors duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
          {[0, 1].map((index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-white w-16' : 'bg-white/50 w-6'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Featured Products Section - Exact Figma Design */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-[1536px] mx-auto px-6 py-20">
          {/* Section Header - Exact Figma typography */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[70px] font-black leading-[0.571em] tracking-[-0.012857em] uppercase text-[#0F172A] mb-4 font-montserrat">
              FEATURED_PRODUCTS
            </h2>
            <p className="text-sm md:text-base text-[#64748B] font-normal leading-[1.5em]">
              Premium water designed for modern living
            </p>
          </div>

          {/* Products Grid - Exact Figma layout with proper spacing */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-white rounded-[24px] p-2 hover:shadow-lg transition-all duration-300 group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Product Image Container - Exact Figma dimensions */}
                <div className="relative h-[564px] flex items-center justify-center mb-4 overflow-hidden rounded-[24px]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={277}
                    height={563}
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Product Info - Exact Figma spacing */}
                <div className="px-4 pb-4">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <h3 className="text-lg font-bold leading-[1.556em] text-[#0F172A] mb-1 font-montserrat">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#94A3B8] uppercase tracking-[0.1em] leading-[1.333em]">
                        {product.size}
                      </p>
                    </div>
                    <p className="text-xl font-black text-[#00D1FF] leading-[1.4em]">
                      {product.price}
                    </p>
                  </div>

                  {/* Add to Cart Button - Exact Figma dimensions */}
                  <button className="w-full py-3 bg-[#00D1FF] text-white font-bold text-base leading-[1.5em] rounded-[34px] hover:bg-[#1AC0FD] transition-colors duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Products Button - Exact Figma style */}
          <div className="flex justify-center">
            <Link
              href="/products"
              className="px-8 py-[10px] border-2 border-[#E2E8F0] text-[#0F172A] font-bold text-base leading-[1.5em] rounded-[9999px] hover:border-[#00D1FF] hover:text-[#00D1FF] transition-colors duration-300 inline-flex items-center gap-2"
            >
              View All Products
              <svg
                width="24"
                height="28"
                viewBox="0 0 24 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.23 6.22L15.56 6.22L15.56 15.56"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics Cards Section - 98% and 100% - Exact Figma Design */}
      <section className="relative py-20 px-6 bg-white overflow-hidden">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
            {/* 98% Card - Exact Figma dimensions */}
            <div className="relative w-full max-w-[794px] h-[343px] rounded-[37px] bg-[#1AC0FD] overflow-hidden">
              <div className="absolute inset-0">
                <Image
                  src="/assets/figma-home/stat-card-98-30a67e.png"
                  alt="Pure spring water from Armenia"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 p-12 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-[46px] font-black leading-[1.087em] tracking-[-0.019565em] uppercase text-white mb-2 font-montserrat">
                    Pure spring water<br />from Armenia
                  </h3>
                  <p className="text-base font-medium text-white leading-[1.5em] font-inter">
                    Natura Source
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[96px] font-black leading-[0.417em] tracking-[-0.009375em] uppercase text-white font-montserrat">
                    98%
                  </p>
                </div>
              </div>
            </div>

            {/* 100% Card - Exact Figma dimensions */}
            <div className="relative w-full max-w-[795px] h-[343px] rounded-[37px] bg-white border-2 border-[#00D1FF] overflow-hidden">
              <div className="absolute inset-0">
                <Image
                  src="/assets/figma-home/stat-card-100-100ccf.png"
                  alt="Balanced hydration every day"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 p-12 h-full flex flex-col justify-between">
                <div className="text-right">
                  <h3 className="text-[46px] font-black leading-[1.087em] tracking-[-0.019565em] uppercase text-[#00D1FF] mb-2 font-montserrat">
                    Balanced hydration<br />every day
                  </h3>
                  <p className="text-base font-medium text-[#00D1FF] leading-[1.5em] font-inter">
                    Clean Minerals
                  </p>
                </div>
                <div>
                  <p className="text-[96px] font-black leading-[0.417em] tracking-[-0.009375em] uppercase text-[#0F172A] font-montserrat">
                    100%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Water Energy Section - Complex Layout - Exact Figma Design */}
      <section 
        className="relative py-20 px-6 overflow-hidden"
        style={{
          background: 'linear-gradient(106deg, rgba(231, 236, 255, 1) 0%, rgba(161, 225, 240, 1) 55%, rgba(255, 255, 255, 0.46) 100%)'
        }}
      >
        <div className="max-w-[1536px] mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[70px] font-black leading-[0.571em] tracking-[-0.012857em] uppercase text-[#0F172A] text-center mb-16 font-montserrat">
            WATER ENERGY
          </h2>

          <div className="relative max-w-[914px] mx-auto">
            {/* Main Text - Exact Figma typography */}
            <div className="text-center mb-8">
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-black leading-[1.087em] tracking-[-0.019565em] uppercase text-[#0F172A] mb-4 font-montserrat">
                Pure<br />energy<br />drawn from nature, captured in every drop.
              </p>
              <p className="text-[66px] font-black leading-[0.758em] tracking-[-0.013636em] uppercase text-[#09C1FF] font-montserrat">
                balance
              </p>
            </div>
            
            {/* Subtitle */}
            <div className="text-right">
              <p className="text-sm md:text-base text-[#0F172A] uppercase font-normal leading-[1.188em] tracking-[-0.05625em] font-montserrat">
                Crystal clarity that refreshes<br />the body and restores
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Exact Figma Design */}
      <section className="relative py-20 px-6 bg-white overflow-hidden">
        <div className="max-w-[1536px] mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[70px] font-black leading-[0.571em] tracking-[-0.012857em] uppercase text-[#0F172A] text-center mb-16 font-montserrat">
            Why Choose Us
          </h2>

          {/* Features Grid - Exact Figma layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className="bg-white rounded-[37px] p-6 hover:shadow-xl transition-all duration-300 group border border-gray-100"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Icon - Exact Figma dimensions */}
                <div className="w-[116px] h-[116px] mx-auto mb-6 flex items-center justify-center text-6xl">
                  {feature.icon}
                </div>

                {/* Content - Exact Figma typography */}
                <div className="text-center">
                  <h3 className="text-xl font-bold uppercase text-[#0F172A] mb-4 leading-[1.4em] font-montserrat">
                    {feature.title}
                  </h3>
                  <p className="text-base text-[#64748B] leading-[1.25em] font-inter">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section - Exact Figma Design */}
      <section className="relative py-20 px-6 bg-white overflow-hidden">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[70px] font-black leading-[0.4em] uppercase text-[#0F172A] mb-4 font-montserrat">
              Trusted By
            </h2>
            <p className="text-base text-[#94A3B8] uppercase font-normal leading-[1em]">
              Industry leading partners
            </p>
          </div>

          {/* Partners Grid - Exact Figma spacing */}
          <div className="flex justify-center items-center gap-8 md:gap-16 lg:gap-[184px] flex-wrap">
            {trustedBy.map((partner) => (
              <div
                key={partner.id}
                className="w-[150px] h-[100px] md:w-[221px] md:h-[144px] bg-gray-100 rounded-lg flex items-center justify-center hover:scale-105 transition-transform duration-300"
              >
                <span className="text-gray-400 text-xs md:text-sm uppercase">{partner.name}</span>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            <div className="w-6 h-1.5 bg-[#E2E8F0] rounded-full" />
            <div className="w-16 h-1.5 bg-[#E2E8F0] rounded-full" />
            <div className="w-6 h-1.5 bg-[#E2E8F0] rounded-full" />
          </div>
        </div>
      </section>

      {/* Add CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
