Pilihan yang sangat tepat! Kombinasi **React.js (Frontend)** dan **FastAPI (Backend)** adalah standar arsitektur modern di industri (*decoupled architecture*). React sangat tangguh untuk merender grafik interaktif, sementara FastAPI luar biasa cepat untuk melayani model *Machine Learning* berbasis Python.

Berikut adalah draf **Product Requirements Document (PRD)** yang dirancang khusus untuk proyek prediksi kripto kamu. Kamu bisa menyalin dan memodifikasi dokumen ini untuk portofolio, presentasi proyek, atau panduan kerjamu sendiri.

---

# 📄 Product Requirements Document (PRD)

**Nama Proyek:** CryptoPredict Web Dashboard

**Versi:** 1.0

**Tujuan Dokumen:** Mendefinisikan spesifikasi fitur, arsitektur, dan antarmuka untuk aplikasi web prediksi harga *cryptocurrency* menggunakan Regresi Linear.

## 1. Ringkasan Produk (*Product Overview*)

**CryptoPredict** adalah aplikasi web dasbor interaktif yang memungkinkan pengguna (investor kripto, pelajar, atau peneliti) untuk melihat tren harga historis mata uang kripto dan mendapatkan prediksi harga jangka pendek. Aplikasi ini menggunakan data langsung dari **CoinGecko API** dan menerapkan algoritma **Linear Regression** untuk menghasilkan garis tren prediksi.

## 2. Arsitektur Teknologi (*Tech Stack*)

Aplikasi ini menggunakan arsitektur terpisah (*Client-Server*):

* **Frontend:** React.js (Vite/Create React App), Tailwind CSS (untuk *styling*), Chart.js atau Recharts (untuk visualisasi grafik).
* **Backend:** FastAPI (Python), Uvicorn (Server).
* **Machine Learning & Data:** Scikit-Learn (Regresi Linear), Pandas, NumPy.
* **External API:** CoinGecko API (Demo Plan).

---

## 3. Alur Kerja Sistem (*System Architecture*)

1. **User Input:** Pengguna memilih jenis koin (misal: Bitcoin) dan rentang waktu (misal: 30 Hari) di antarmuka React.
2. **API Request (Frontend -> Backend):** React mengirimkan *HTTP GET Request* ke server FastAPI.
3. **Data Fetching (Backend -> CoinGecko):** FastAPI memanggil API CoinGecko untuk mengambil data historis (Harga & Volume) sesuai parameter.
4. **Data Processing & ML:** FastAPI membersihkan data JSON dari CoinGecko menjadi *Dataframe*, melatih model *Linear Regression*, dan menghitung harga prediksi esok hari.
5. **API Response (Backend -> Frontend):** FastAPI mengembalikan data JSON terstruktur yang berisi titik kordinat historis, titik kordinat regresi, dan angka prediksi final.
6. **Rendering:** React menerima data dan menggambarkannya ke dalam grafik *candlestick* atau *line chart* yang interaktif.

---

## 4. Kebutuhan Fitur (*Functional Requirements*)

### F1. Panel Kontrol Input (*Control Panel*)

* **Pilih Mata Uang (Dropdown):** Pengguna dapat memilih aset (minimal: Bitcoin, Ethereum, Solana).
* **Rentang Waktu (Dropdown/Radio):** Pilihan historis data (7 Hari, 30 Hari, 90 Hari).

### F2. Visualisasi Grafik Utama (*Main Chart Area*)

* Harus menampilkan **Grafik Garis (Line Chart)** dari harga historis (Sumbu X: Tanggal, Sumbu Y: Harga dalam USD).
* Harus menampilkan **Garis Regresi (Trendline)** yang digambar menyambung dari data historis menuju 1 hari ke depan (garis putus-putus atau warna berbeda).
* *Hover tooltip:* Saat pengguna mengarahkan kursor ke grafik, detail harga pada tanggal tersebut akan muncul.

### F3. Kartu Ringkasan Prediksi (*Prediction Cards*)

* Menampilkan **Harga Saat Ini (Current Price)**.
* Menampilkan **Prediksi Harga Besok (Predicted Price)**.
* Menampilkan metrik akurasi model, seperti **R² Score** (agar pengguna tahu seberapa akurat/cocok garis regresi dengan data historis).

---

## 5. Kebutuhan Non-Fungsional (*Non-Functional Requirements*)

* **Performa Respons:** Pengambilan data dan kalkulasi ML dari FastAPI ke React harus selesai di bawah 3 detik (di luar latensi jaringan pengguna).
* **Responsivitas UI:** Tampilan harus tetap terbaca dengan baik saat diakses menggunakan *smartphone* (tabel dan grafik bisa digeser/otomatis menyesuaikan layar).
* **Penanganan Error (*Error Handling*):** Jika batas kuota CoinGecko API habis (*Rate Limit Exceeded*), React harus menampilkan pesan *error* yang ramah (misal: *"Sistem sedang sibuk, mohon coba lagi dalam 1 menit"*), bukan *blank screen*.

---

## 6. Desain Kontrak API (*API Endpoint Design*)

Ini adalah rancangan *endpoint* FastAPI yang akan diakses oleh React.

**Endpoint:** `GET /api/v1/predict`
**Query Parameters:**

* `coin_id` (string) -> contoh: `bitcoin`
* `days` (integer) -> contoh: `30`

**Contoh Response Sukses (JSON):**

```json
{
  "status": "success",
  "data": {
    "coin": "bitcoin",
    "current_price": 64500.50,
    "predicted_price_tomorrow": 65120.00,
    "model_metrics": {
      "r2_score": 0.85,
      "mse": 120.5
    },
    "chart_data": [
      {"date": "2023-10-01", "actual_price": 61000, "regression_line": 61200},
      {"date": "2023-10-02", "actual_price": 61500, "regression_line": 61400}
      // ... data titik kordinat lainnya ...
    ]
  }
}

```

---

## 7. Referensi Tata Letak (*UI Wireframe Concept*)

* **Header:** Logo proyek & Judul di tengah atas.
* **Sidebar Kiri (Atau Card Atas di Mobile):** * Formulir pilihan koin.
* Tombol "Mulai Prediksi".


* **Area Konten Kanan (Utama):**
* 3 Kotak Data (*Current Price*, *Prediction*, *Akurasi*).
* Kanvas Grafik (Chart.js / Recharts) berukuran besar dan lebar di bawah kotak data.