import React from 'react';
import { formatUSD, formatChange, formatR2 } from '../utils/formatters';

function StatCard({ title, value, subtitle, icon, colorClass, delay = '0s', id }) {
  return (
    <div
      id={id}
      className="glass-card-hover p-5 animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-gray-400">{title}</p>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorClass}`}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold font-mono text-white tracking-tight">{value}</p>
      {subtitle && (
        <p className="mt-1.5 text-sm font-medium">{subtitle}</p>
      )}
    </div>
  );
}

export default function PredictionCards({ data }) {
  if (!data) return null;

  const { current_price, predicted_price_tomorrow, model_metrics } = data;
  const change = formatChange(current_price, predicted_price_tomorrow);
  const r2 = model_metrics?.r2_score;

  // Determine R² quality label
  let r2Quality = { label: 'Rendah', color: 'text-red-400' };
  if (r2 >= 0.8) r2Quality = { label: 'Sangat Baik', color: 'text-emerald-400' };
  else if (r2 >= 0.6) r2Quality = { label: 'Baik', color: 'text-yellow-400' };
  else if (r2 >= 0.4) r2Quality = { label: 'Cukup', color: 'text-orange-400' };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Current Price */}
      <StatCard
        id="card-current-price"
        title="Harga Saat Ini"
        value={formatUSD(current_price)}
        subtitle={<span className="text-gray-500">Harga terakhir tercatat</span>}
        delay="0s"
        colorClass="bg-cyan-500/15"
        icon={
          <svg className="w-5 h-5 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />

      {/* Predicted Price */}
      <StatCard
        id="card-predicted-price"
        title="Prediksi Harga Besok"
        value={formatUSD(predicted_price_tomorrow)}
        subtitle={
          <span className={change.isPositive ? 'text-emerald-400' : 'text-red-400'}>
            {change.isPositive ? '▲' : '▼'} {change.value}
          </span>
        }
        delay="0.1s"
        colorClass={change.isPositive ? 'bg-emerald-500/15' : 'bg-red-500/15'}
        icon={
          change.isPositive ? (
            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6L9 12.75l4.286-4.286a11.948 11.948 0 015.834 5.47l2.74 1.22m0 0l-5.94 2.28m5.94-2.28l-2.28-5.941" />
            </svg>
          )
        }
      />

      {/* R² Score */}
      <StatCard
        id="card-r2-score"
        title="Akurasi Model (R²)"
        value={formatR2(r2)}
        subtitle={<span className={r2Quality.color}>● {r2Quality.label}</span>}
        delay="0.2s"
        colorClass="bg-amber-500/15"
        icon={
          <svg className="w-5 h-5 text-accent-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
          </svg>
        }
      />
    </div>
  );
}
