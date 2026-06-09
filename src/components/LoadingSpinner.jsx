import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="glass-card p-5" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="h-4 w-24 rounded-md shimmer" />
              <div className="w-9 h-9 rounded-lg shimmer" />
            </div>
            <div className="h-8 w-36 rounded-md shimmer mb-2" />
            <div className="h-3 w-20 rounded-md shimmer" />
          </div>
        ))}
      </div>

      {/* Chart skeleton */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="h-5 w-48 rounded-md shimmer mb-2" />
            <div className="h-3 w-32 rounded-md shimmer" />
          </div>
          <div className="h-8 w-24 rounded-lg shimmer" />
        </div>
        <div className="w-full h-[400px] rounded-xl shimmer flex items-center justify-center">
          <div className="text-center">
            <svg className="w-12 h-12 text-gray-700 mx-auto mb-3 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
            </svg>
            <p className="text-sm text-gray-600 font-medium">Memuat data & menjalankan model...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
