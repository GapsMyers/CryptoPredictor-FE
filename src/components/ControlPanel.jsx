import React from 'react';

const COINS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', icon: '₿' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', icon: 'Ξ' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', icon: '◎' },
];

const DAYS_OPTIONS = [
  { value: 7, label: '7 Hari' },
  { value: 30, label: '30 Hari' },
  { value: 90, label: '90 Hari' },
];

export default function ControlPanel({ coinId, setCoinId, days, setDays, onPredict, loading }) {
  return (
    <div className="glass-card p-6 animate-slide-in-left">
      {/* Title */}
      <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <svg className="w-5 h-5 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
        </svg>
        Panel Kontrol
      </h2>

      {/* Coin Selector */}
      <div className="mb-5">
        <label htmlFor="coin-select" className="block text-sm font-medium text-gray-400 mb-2">
          Mata Uang Kripto
        </label>
        <select
          id="coin-select"
          value={coinId}
          onChange={(e) => setCoinId(e.target.value)}
          disabled={loading}
          className="select-dark"
        >
          {COINS.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.icon} {coin.name} ({coin.symbol})
            </option>
          ))}
        </select>
      </div>

      {/* Days Selector */}
      <div className="mb-6">
        <label htmlFor="days-select" className="block text-sm font-medium text-gray-400 mb-2">
          Rentang Waktu
        </label>
        <select
          id="days-select"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          disabled={loading}
          className="select-dark"
        >
          {DAYS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Selected Coin Preview */}
      <div className="mb-6 p-4 rounded-xl bg-dark-700/60 border border-white/5">
        {(() => {
          const selected = COINS.find((c) => c.id === coinId);
          return (
            <div className="flex items-center gap-3">
              <span className="text-3xl">{selected?.icon}</span>
              <div>
                <p className="text-white font-semibold">{selected?.name}</p>
                <p className="text-xs text-gray-500">{selected?.symbol} • {DAYS_OPTIONS.find(d => d.value === days)?.label}</p>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Predict Button */}
      <button
        id="predict-button"
        onClick={onPredict}
        disabled={loading}
        className="btn-primary w-full flex items-center justify-center gap-2 text-base"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Memproses...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            Mulai Prediksi
          </>
        )}
      </button>

      {/* Info Footer */}
      <p className="mt-4 text-xs text-gray-600 text-center leading-relaxed">
        Data dari CoinGecko API<br/>
        Model: Linear Regression
      </p>
    </div>
  );
}
