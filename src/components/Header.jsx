import React from 'react';

export default function Header() {
  return (
    <header className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 via-blue-600/15 to-purple-600/10" />
      <div className="absolute inset-0 bg-dark-900/60 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">
              <span className="gradient-text">Crypto</span>
              <span className="text-white">Predict</span>
            </h1>
            <p className="text-xs text-gray-500 font-medium tracking-wide hidden sm:block">
              Prediksi Harga Cryptocurrency • Linear Regression
            </p>
          </div>
        </div>

        {/* Right side badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-gray-400 font-medium">Live Data</span>
        </div>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
    </header>
  );
}
