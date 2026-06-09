import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { formatUSD, formatDateShort, formatUSDCompact } from '../utils/formatters';

/**
 * Custom tooltip component for the chart
 */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="glass-card p-3 !bg-dark-700/95 !border-white/15 min-w-[180px]">
      <p className="text-xs font-medium text-gray-400 mb-2">{label}</p>
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 mb-1 last:mb-0">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-gray-300">{entry.name}</span>
          </div>
          <span className="text-xs font-mono font-semibold text-white">
            {formatUSD(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Custom legend component
 */
function CustomLegend({ payload }) {
  if (!payload) return null;
  return (
    <div className="flex items-center justify-center gap-6 mt-2">
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <span
            className="w-3 h-0.5 rounded-full"
            style={{
              backgroundColor: entry.color,
              ...(entry.value === 'Garis Regresi' && {
                backgroundImage: `repeating-linear-gradient(90deg, ${entry.color} 0, ${entry.color} 4px, transparent 4px, transparent 8px)`,
                backgroundColor: 'transparent',
                width: '16px',
              }),
            }}
          />
          <span className="text-xs text-gray-400 font-medium">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function PriceChart({ data }) {
  if (!data || !data.chart_data || data.chart_data.length === 0) return null;

  const chartData = data.chart_data.map((point) => ({
    ...point,
    date: formatDateShort(point.date),
    fullDate: point.date,
  }));

  // Calculate Y-axis domain with some padding
  const allPrices = data.chart_data.flatMap((p) => [p.actual_price, p.regression_line].filter(Boolean));
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const padding = (maxPrice - minPrice) * 0.1;

  return (
    <div className="glass-card p-5 sm:p-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
      {/* Chart Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
            </svg>
            Grafik Harga & Trendline
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {data.coin?.charAt(0).toUpperCase() + data.coin?.slice(1)} • {data.chart_data.length} data points
          </p>
        </div>

        {/* MSE Badge */}
        {data.model_metrics?.mse != null && (
          <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-dark-700/60 border border-white/5">
            <span className="text-xs text-gray-500">MSE: </span>
            <span className="text-xs font-mono font-semibold text-gray-300">
              {data.model_metrics.mse.toLocaleString('en-US', { maximumFractionDigits: 2 })}
            </span>
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="w-full" style={{ height: '400px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={{ stroke: '#334155' }}
              axisLine={{ stroke: '#1e293b' }}
              interval="preserveStartEnd"
              minTickGap={40}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={{ stroke: '#334155' }}
              axisLine={{ stroke: '#1e293b' }}
              tickFormatter={formatUSDCompact}
              domain={[minPrice - padding, maxPrice + padding]}
              width={70}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />

            {/* Actual Price Line */}
            <Line
              type="monotone"
              dataKey="actual_price"
              name="Harga Aktual"
              stroke="#06b6d4"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                fill: '#06b6d4',
                stroke: '#0e7490',
                strokeWidth: 2,
              }}
            />

            {/* Regression Line */}
            <Line
              type="monotone"
              dataKey="regression_line"
              name="Garis Regresi"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
              activeDot={{
                r: 4,
                fill: '#f59e0b',
                stroke: '#d97706',
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
