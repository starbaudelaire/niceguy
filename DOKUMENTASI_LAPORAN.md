# Dokumentasi Tugas 3 TCC — Deployment Aplikasi PaaS di GCP
**NIM: 123230137**

---

## 1. Penjelasan Teknologi Frontend

Pada proyek ini, frontend dikembangkan menggunakan **React** dengan bundler **Vite** dan framework CSS **Tailwind CSS**.

**React** dipilih sebagai library utama karena pendekatan berbasis komponen (*component-based architecture*) yang memudahkan pengelolaan UI secara modular dan efisien. React menggunakan *Virtual DOM* yang meminimalkan manipulasi DOM langsung sehingga performa aplikasi lebih optimal. Selain itu, ekosistem React yang matang menyediakan banyak library pendukung seperti `axios` untuk komunikasi HTTP dan `date-fns` untuk pemformatan tanggal.

**Vite** digunakan sebagai build tool karena menawarkan *development server* yang sangat cepat berbasis ES Modules native, serta proses build produksi yang efisien menggunakan Rollup. Dibandingkan dengan Create React App, Vite memiliki waktu startup yang jauh lebih singkat.

**Tailwind CSS** dipilih sebagai framework CSS karena pendekatan *utility-first* yang memungkinkan styling langsung di JSX tanpa menulis file CSS terpisah, sehingga mempercepat proses pengembangan dan menjaga konsistensi desain.

---

## 2. Skenario Deployment (Skenario 2)

Proyek ini menggunakan **Skenario 2**, yaitu:
- **Backend (Express.js)** → di-deploy ke **Google Cloud Run**
- **Frontend (React/Vite)** → di-deploy ke **Google App Engine**

### A. Backend di Cloud Run

Backend dikemas dalam **Docker container** menggunakan image `node:20-alpine`. Cloud Run akan menjalankan container tersebut sebagai *serverless service* yang otomatis melakukan *scaling* berdasarkan jumlah request. Langkah deployment:

```bash
# 1. Build dan push Docker image ke Container Registry
gcloud builds submit --tag gcr.io/[PROJECT_ID]/notes-backend

# 2. Deploy ke Cloud Run
gcloud run deploy notes-backend \
  --image gcr.io/[PROJECT_ID]/notes-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

Setelah deploy, Cloud Run akan memberikan URL publik berformat:
`https://notes-backend-xxxxxxxxxx-uc.a.run.app`

URL ini kemudian dimasukkan ke file `frontend/src/utils/api.js` sebagai `VITE_BACKEND_URL`, atau didefinisikan di file `.env` frontend sebelum build.

### B. Frontend di App Engine

Frontend di-build terlebih dahulu menggunakan `npm run build` yang menghasilkan folder `dist/`. Folder ini kemudian di-deploy ke App Engine menggunakan file konfigurasi `app.yaml` dengan runtime `nodejs20`. App Engine akan menyajikan file statis tersebut sebagai web hosting. Langkah deployment:

```bash
# 1. Build frontend (pastikan VITE_BACKEND_URL sudah diset)
VITE_BACKEND_URL=https://notes-backend-xxxxxxxxxx-uc.a.run.app npm run build

# 2. Deploy ke App Engine
gcloud app deploy app.yaml
```

### C. Alur Komunikasi Sistem

```
[Browser Pengguna]
       │
       ▼
[App Engine — Frontend React]
  (https://[PROJECT_ID].appspot.com)
       │  HTTP Request ke API
       ▼
[Cloud Run — Backend Express.js]
  (https://notes-backend-xxx.run.app)
       │  Query MySQL
       ▼
[Cloud SQL / MySQL Remote]
  (34.172.113.167)
```

---

## 3. Tabel Perbandingan: App Engine vs Cloud Run

| Aspek | App Engine (Frontend) | Cloud Run (Backend) |
|---|---|---|
| **Jenis Workload** | Cocok untuk aplikasi web & file statis | Cocok untuk API, microservice, containerized apps |
| **Model Deployment** | Deploy langsung dari source code | Deploy dari Docker container image |
| **Konfigurasi** | File `app.yaml` yang relatif sederhana | Dockerfile + konfigurasi Cloud Run |
| **Skalabilitas** | Auto-scaling bawaan, managed sepenuhnya | Auto-scaling hingga 0 instance (scale-to-zero) |
| **Cold Start** | Relatif lebih cepat untuk standard env | Bisa ada cold start jika instance = 0 |
| **Fleksibilitas Runtime** | Terbatas pada runtime yang tersedia (Node, Python, dll) | Sangat fleksibel, bisa pakai runtime/image apapun |
| **Kontrol Lingkungan** | Terbatas, dikelola GCP | Penuh, semua dikontrol via Dockerfile |
| **Harga** | Berbasis instance-hours, ada free tier | Berbasis request & CPU/memory saat aktif |
| **Cocok Untuk** | Frontend statis, aplikasi monolitik | Backend API, batch processing, custom runtime |
| **Kesimpulan** | ✅ Ideal untuk hosting frontend build | ✅ Ideal untuk REST API yang butuh fleksibilitas |
