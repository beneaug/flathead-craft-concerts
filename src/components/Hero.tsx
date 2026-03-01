"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Dark gradient base */}
        <div className="absolute inset-0 bg-gradient-to-b from-warm-950 via-[#0d0906] to-[#0d0906]" />

        {/* Mountain silhouette SVG */}
        <svg
          className="absolute bottom-0 w-full h-[60vh] opacity-10"
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 600L120 520L240 560L360 440L480 500L600 380L720 460L840 340L960 420L1080 300L1200 380L1320 280L1440 360L1440 600Z"
            fill="url(#mountain-grad)"
          />
          <defs>
            <linearGradient id="mountain-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6b4f2d" />
              <stop offset="1" stopColor="#1a1008" />
            </linearGradient>
          </defs>
        </svg>

        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ember-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Tagline */}
        <div
          className={`transition-all duration-1000 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 border border-warm-700/30 rounded-full text-warm-500 text-xs tracking-[0.3em] uppercase font-mono mb-8">
            Flathead Valley, Montana
          </span>
        </div>

        {/* Main heading */}
        <h1
          className={`transition-all duration-1000 delay-200 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-warm-100 leading-[0.9]">
            TIMBER
          </span>
          <span className="block text-warm-500 text-2xl sm:text-3xl md:text-4xl font-mono tracking-[0.5em] my-2">
            &
          </span>
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-stroke text-ember-400 leading-[0.9]">
            TONE
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`mt-10 text-lg sm:text-xl text-warm-400 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          Where hand-hewn craftsmanship meets the raw power of live music.
          <br className="hidden sm:block" />
          Custom woodwork & unforgettable concerts under Montana skies.
        </p>

        {/* CTAs */}
        <div
          className={`mt-12 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-700 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="#carpentry"
            className="group px-8 py-4 bg-warm-100 text-warm-950 font-semibold text-sm uppercase tracking-wider rounded-sm hover:bg-ember-400 hover:text-warm-50 transition-all duration-300"
          >
            Explore the Craft
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
          <a
            href="#concerts"
            className="group px-8 py-4 border border-warm-600/30 text-warm-300 font-semibold text-sm uppercase tracking-wider rounded-sm hover:border-ember-500 hover:text-ember-400 transition-all duration-300"
          >
            Upcoming Shows
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-all duration-1000 delay-1000 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-warm-600 text-[10px] tracking-[0.4em] uppercase font-mono">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-warm-600 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
