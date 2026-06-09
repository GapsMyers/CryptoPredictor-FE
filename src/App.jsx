import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import PredictionCards from './components/PredictionCards';
import PriceChart from './components/PriceChart';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBanner from './components/ErrorBanner';
import { fetchPrediction } from './api/predictApi';

export default function App() {
  const [coinId, setCoinId] = useState('bitcoin');
  const [days, setDays] = useState(30);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initial fetch on mount
  useEffect(() => {
    handlePredict();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      // Small artificial delay for smoother UX if API is too fast
      const [data] = await Promise.all([
        fetchPrediction(coinId, days),
        new Promise(resolve => setTimeout(resolve, 600))
      ]);
      setPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDismissError = () => {
    setError(null);
  };

  return (
    <>
      <div className="ambient-bg" />
      
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Sidebar - Control Panel */}
            <aside className="w-full lg:w-80 flex-shrink-0">
              <div className="sticky top-8">
                <ControlPanel
                  coinId={coinId}
                  setCoinId={setCoinId}
                  days={days}
                  setDays={setDays}
                  onPredict={handlePredict}
                  loading={loading}
                />
              </div>
            </aside>

            {/* Right Main Content */}
            <section className="flex-1 min-w-0 flex flex-col gap-6">
              
              {/* Error State */}
              {error && (
                <ErrorBanner 
                  message={error} 
                  onRetry={handlePredict}
                  onDismiss={handleDismissError} 
                />
              )}

              {/* Loading State */}
              {loading ? (
                <LoadingSpinner />
              ) : prediction ? (
                /* Success State */
                <div className="animate-fade-in space-y-6">
                  <PredictionCards data={prediction} />
                  <PriceChart data={prediction} />
                </div>
              ) : (
                /* Empty / Initial State (if error before first load) */
                !error && (
                  <div className="glass-card p-12 text-center">
                    <p className="text-gray-400">Silakan klik "Mulai Prediksi" untuk melihat data.</p>
                  </div>
                )
              )}

            </section>
          </div>
        </main>
      </div>
    </>
  );
}
