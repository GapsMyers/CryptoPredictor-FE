import axios from 'axios';

// Base URL — Vite dev server proxies /api to backend (localhost:8000)
const api = axios.create({
  baseURL: '',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch prediction data from the backend
 * @param {string} coinId - e.g. "bitcoin"
 * @param {number} days - e.g. 30
 * @returns {Promise<object>} Prediction data matching PRD response schema
 */
export async function fetchPrediction(coinId, days) {
  try {
    const response = await api.get('/api/v1/predict', {
      params: {
        coin_id: coinId,
        days: days,
      },
    });

    const body = response.data;

    if (body.status === 'success' && body.data) {
      return body.data;
    }

    // Backend returned an error status
    throw new Error(body.message || 'Terjadi kesalahan pada server.');
  } catch (error) {
    // Map specific errors to user-friendly messages
    if (error.response) {
      const status = error.response.status;
      const serverMessage = error.response.data?.message;

      if (status === 429) {
        throw new Error('Sistem sedang sibuk, mohon coba lagi dalam 1 menit.');
      }
      if (status === 400) {
        throw new Error(serverMessage || `Koin "${coinId}" tidak ditemukan.`);
      }
      if (status === 502 || status === 503) {
        throw new Error('Layanan data sedang tidak tersedia. Silakan coba lagi nanti.');
      }
      throw new Error(serverMessage || `Server error (${status}). Silakan coba lagi.`);
    }

    if (error.code === 'ECONNABORTED') {
      throw new Error('Koneksi timeout. Pastikan server backend sedang berjalan.');
    }

    if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
      throw new Error(
        'Tidak dapat terhubung ke server. Pastikan backend FastAPI berjalan di http://localhost:8000'
      );
    }

    // Re-throw if already a user-friendly error
    throw error;
  }
}
