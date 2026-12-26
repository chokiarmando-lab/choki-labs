# Choki Labs — Development Progress

**Dokumentasi progres:** 25 Desember 2026  
**Project path:** `D:\choki-labs`  
**Status terakhir:** Phase 2 — Database Integration selesai dan CRUD Projects berhasil diuji melalui Swagger UI.

---

## 1. Project Overview

Choki Labs merupakan personal portfolio sekaligus platform eksperimen untuk menampilkan dan mengembangkan proyek di bidang:

- Data Science
- Machine Learning
- Natural Language Processing
- Financial Analysis

Platform ini dirancang bukan hanya sebagai website portofolio statis, tetapi juga sebagai tempat untuk menampilkan hasil riset, analisis data, dan eksperimen interaktif.

## 2. Architecture

Arsitektur yang digunakan adalah **Modular Monolith**.

- Frontend dan backend merupakan aplikasi terpisah.
- Backend menggunakan satu aplikasi FastAPI yang dibagi ke dalam modul berdasarkan fitur.
- PostgreSQL digunakan sebagai database utama.
- Modul dapat dipisahkan menjadi service tersendiri di masa depan apabila kebutuhan dan kompleksitas sistem memang membutuhkannya.

### Gambaran arsitektur saat ini

```text
User
  |
  v
Next.js Frontend
  |
  | HTTP API (rencana integrasi pada Phase 3)
  v
FastAPI Backend
  |
  +-- Core
  |    +-- Configuration
  |    +-- Database
  |    +-- Dependencies
  |
  +-- Modules
  |    +-- Portfolio
  |         +-- Router
  |         +-- Schema
  |         +-- Service
  |         +-- Model
  |
  v
PostgreSQL
```

Pada akhir Phase 2, backend dan database sudah terhubung. Integrasi frontend dengan backend belum dikerjakan.

## 3. Technology Stack

| Area | Teknologi |
|---|---|
| Frontend | Next.js 16.5.3 |
| UI Framework | React 19.3.1 |
| Language | TypeScript 7.1.2 |
| Backend | FastAPI 0.168.4 |
| Backend Language | Python 3.12.10 |
| Data Validation | Pydantic 2.14.4 |
| Settings | Pydantic Settings |
| ASGI Server | Uvicorn 0.58.0 |
| Database | PostgreSQL 19 |
| Database Port | 5433 |
| ORM | SQLAlchemy |
| Database Driver | psycopg |
| Migration | Alembic |
| API Documentation | Swagger UI / OpenAPI |
| Version Control | Git |

Versi di atas mengikuti versi yang telah dikonfirmasi selama proses setup. Versi paket SQLAlchemy, psycopg, dan Alembic belum dicatat secara spesifik.

## 4. Project Structure

Struktur utama project pada akhir Phase 2:

```text
choki-labs/
│
├── api/
│   ├── .venv/
│   ├── .env
│   ├── .env.example
│   ├── alembic.ini
│   ├── requirements.txt
│   │
│   ├── migrations/
│   │   ├── versions/
│   │   └── env.py
│   │
│   └── app/
│       ├── main.py
│       │
│       ├── core/
│       │   ├── config.py
│       │   ├── database.py
│       │   └── dependencies.py
│       │
│       ├── db/
│       │   ├── __init__.py
│       │   └── base.py
│       │
│       └── modules/
│           └── portfolio/
│               ├── router.py
│               ├── schemas.py
│               ├── service.py
│               └── models.py
│
├── docs/
│   └── CHOKI_LABS_MASTER_PLAN.md
│
├── web/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   └── app/
│   │       ├── globals.css
│   │       ├── layout.tsx
│   │       └── page.tsx
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

Folder seperti `.venv`, `node_modules`, dan `.next` merupakan folder hasil instalasi/build dan tidak perlu dimasukkan ke Git.

## 5. Phase 1 — Project Foundation

**Status: Completed**

Pekerjaan yang telah dilakukan:

1. Menyiapkan struktur utama repository `choki-labs`.
2. Membuat aplikasi frontend menggunakan Next.js.
3. Menyiapkan aplikasi backend menggunakan FastAPI.
4. Membuat virtual environment Python pada folder `api`.
5. Menginstal dependency backend.
6. Menyiapkan `.gitignore`.
7. Menginisialisasi Git dan menghubungkan repository lokal dengan GitHub.
8. Membuat README dan master plan project.

### Frontend

Frontend menggunakan Next.js App Router dengan TypeScript.

File awal yang telah disiapkan:

- `web/src/app/layout.tsx`
- `web/src/app/page.tsx`
- `web/src/app/globals.css`

Halaman awal menampilkan identitas Choki Labs dan deskripsi singkat platform.

### Backend

Backend menggunakan FastAPI dan dapat dijalankan dari folder `api` dengan:

```cmd
.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Alamat development:

- API: `http://127.0.0.1:8000`
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## 6. Phase 2 — Database Integration

**Status: Completed berdasarkan pengujian yang telah dilakukan.**

### 6.1 Database Setup

PostgreSQL 19 telah dipasang dan service database berjalan pada port `5433`.

Database yang digunakan:

```text
Database name : choki_labs
Username      : postgres
Host          : localhost
Port          : 5433
```

Koneksi database telah diuji menggunakan SQLAlchemy dan berhasil. Query `SELECT 1` menghasilkan nilai `1`, dan informasi koneksi menunjukkan database `choki_labs` dengan user `postgres`.

### 6.2 Environment Configuration

Konfigurasi database disimpan pada `api/.env`.

Contoh format konfigurasi:

```env
APP_NAME=Choki Labs API
APP_VERSION=0.1.0
API_PREFIX=/api

DATABASE_URL=postgresql+psycopg://postgres:<password>@localhost:5433/choki_labs
```

Gunakan nilai password sesuai konfigurasi lokal. File `.env` tidak boleh dimasukkan ke repository publik. Simpan placeholder yang aman pada `.env.example`.

### 6.3 Application Configuration

File `app/core/config.py` menggunakan Pydantic Settings untuk membaca konfigurasi aplikasi dari environment.

Konfigurasi yang dikelola meliputi:

- Nama aplikasi.
- Versi aplikasi.
- Prefix API.
- Database URL.

### 6.4 SQLAlchemy Database Connection

File `app/core/database.py` bertanggung jawab untuk:

- Membuat SQLAlchemy engine.
- Mengatur koneksi ke PostgreSQL.
- Menyediakan `SessionLocal` untuk kebutuhan transaksi database.

`pool_pre_ping=True` digunakan untuk membantu memeriksa koneksi sebelum koneksi dari pool digunakan.

### 6.5 Database Dependency

File `app/core/dependencies.py` menyediakan dependency `get_db()` untuk endpoint FastAPI.

Dependency ini membuat session database ketika diperlukan dan menutupnya kembali setelah request selesai.

### 6.6 Database Base and Model Registration

File `app/db/base.py` mendefinisikan `DeclarativeBase` sebagai base class model SQLAlchemy.

`app/db/__init__.py` dibiarkan kosong untuk menghindari circular import. Model `Project` mengimpor `Base` langsung dari `app.db.base`.

Pada `migrations/env.py`, model `Project` diimpor agar metadata tabel terdaftar sebelum Alembic melakukan autogenerate atau menjalankan migrasi:

```python
from app.db.base import Base
from app.modules.portfolio.models import Project

target_metadata = Base.metadata
```

Pendekatan ini menyelesaikan circular import yang sebelumnya terjadi ketika `app/db/__init__.py` mengimpor `Project` saat modul `models.py` masih dalam proses inisialisasi.

### 6.7 Portfolio Project Model

Model `Project` disimpan pada:

`app/modules/portfolio/models.py`

Atribut yang disiapkan:

| Field | Tipe | Keterangan |
|---|---|---|
| id | Integer | Primary key |
| title | String(150) | Nama project |
| slug | String(180) | Identifier unik project |
| description | Text | Deskripsi, boleh kosong |
| category | String(100) | Kategori project, boleh kosong |
| status | String(30) | Status project, default `draft` |
| created_at | DateTime | Waktu pembuatan |
| updated_at | DateTime | Waktu pembaruan |

### 6.8 Pydantic Schemas

File `app/modules/portfolio/schemas.py` mendefinisikan skema validasi dan respons API:

- `ProjectBase`: struktur dasar data project.
- `ProjectCreate`: validasi data untuk membuat project.
- `ProjectUpdate`: validasi data untuk memperbarui project.
- `ProjectResponse`: struktur respons API, termasuk ID dan timestamp.

Pydantic digunakan untuk memastikan data request sesuai aturan sebelum diproses oleh service.

### 6.9 Service Layer

File `app/modules/portfolio/service.py` berisi operasi bisnis dan interaksi database untuk fitur Projects:

- Mengambil seluruh project.
- Mengambil project berdasarkan ID.
- Membuat project.
- Memperbarui project.
- Menghapus project.

Pemisahan service dari router membuat endpoint lebih terorganisasi dan memudahkan pengembangan fitur berikutnya.

### 6.10 API Router

File `app/modules/portfolio/router.py` menyediakan endpoint CRUD Projects.

Router didaftarkan pada aplikasi utama dengan prefix `/api`.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/projects/` | Mengambil seluruh project |
| GET | `/api/projects/{project_id}` | Mengambil detail project |
| POST | `/api/projects/` | Membuat project |
| PATCH | `/api/projects/{project_id}` | Memperbarui project |
| DELETE | `/api/projects/{project_id}` | Menghapus project |

Jika project yang diminta tidak ditemukan, API mengembalikan HTTP `404 Not Found`.

### 6.11 Database Migration

Alembic telah diinisialisasi pada folder `api/migrations`.

Perintah migrasi yang digunakan:

```cmd
.venv\Scripts\alembic.exe revision --autogenerate -m "create projects table"
.venv\Scripts\alembic.exe upgrade head
```

Alembic digunakan untuk mencatat dan menerapkan perubahan struktur database melalui migration revision.

## 7. API Testing

Pengujian API dilakukan melalui Swagger UI:

`http://127.0.0.1:8000/docs`

Operasi CRUD Projects telah dicoba melalui Swagger dan dinyatakan berhasil.

Contoh request untuk membuat project:

```json
{
  "title": "Customer Segmentation",
  "slug": "customer-segmentation",
  "description": "Customer segmentation using machine learning.",
  "category": "Machine Learning",
  "status": "published"
}
```

Pengujian CRUD mencakup:

1. Create — menambahkan data project.
2. Read — mengambil daftar dan detail project.
3. Update — memperbarui data project.
4. Delete — menghapus data project.

Catatan: dokumentasi ini mencatat keberhasilan pengujian CRUD berdasarkan konfirmasi selama development. Detail response aktual, screenshot, dan test otomatis belum dilampirkan.

## 8. Current Development Status

| Komponen | Status |
|---|---|
| Repository dan struktur project | Completed |
| Next.js initial setup | Completed |
| FastAPI initial setup | Completed |
| PostgreSQL installation and connection | Completed |
| SQLAlchemy setup | Completed |
| Database session dependency | Completed |
| Project model and schemas | Completed |
| Alembic setup | Completed |
| Projects CRUD API | Completed |
| CRUD testing via Swagger UI | Completed |
| Next.js to FastAPI integration | Not started |
| Projects data display on frontend | Not started |
| Authentication | Not started |
| Additional research and lab modules | Not started |

## 9. Known Notes and Decisions

1. Arsitektur yang digunakan adalah Modular Monolith, bukan microservices.
2. Frontend tetap menggunakan Next.js; tidak perlu migrasi ke Vite.
3. Backend menggunakan satu aplikasi FastAPI dengan pemisahan modul berdasarkan fitur.
4. PostgreSQL berjalan pada port `5433` di lingkungan development saat ini.
5. FastAPI berjalan pada port `8000` dan Next.js menggunakan port development default `3000`.
6. Swagger UI digunakan untuk dokumentasi dan pengujian API selama development.
7. Integrasi frontend-backend belum dilakukan.
8. File rahasia seperti `.env` harus tetap diabaikan oleh Git.

## 10. Next Phase — Phase 3: Frontend Integration

Tahap berikutnya adalah menghubungkan Next.js dengan FastAPI agar data yang tersimpan di PostgreSQL dapat ditampilkan melalui website Choki Labs.

Rencana pekerjaan:

### 3.1 API Client

Membuat satu tempat terpusat untuk mengelola request HTTP dari frontend ke backend.

### 3.2 Environment Configuration

Mengatur base URL backend melalui environment variable frontend, misalnya:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

### 3.3 Projects Data Fetching

Mengambil data project dari endpoint:

```text
GET /api/projects/
```

### 3.4 Projects Interface

Menampilkan data project secara dinamis di halaman Next.js. Data tidak ditulis secara manual di frontend, melainkan berasal dari API.

### 3.5 Loading and Error Handling

Menyiapkan tampilan untuk kondisi:

- Data sedang dimuat.
- Data berhasil ditampilkan.
- Belum ada project.
- API gagal diakses.

**Target Phase 3:** data Projects yang tersimpan di PostgreSQL dapat diambil melalui FastAPI dan ditampilkan secara dinamis pada frontend Next.js.

---

## 11. Development Resume Point

Dokumentasi ini menjadi titik lanjut pengerjaan Choki Labs.

Kondisi terakhir:

- Phase 1 selesai.
- Phase 2 selesai.
- FastAPI berjalan pada port `8000`.
- PostgreSQL berjalan pada port `5433`.
- CRUD Projects berhasil diuji melalui Swagger UI.
- Pekerjaan berikutnya dimulai dari Phase 3.1 — API Client pada frontend Next.js.

Jangan mengulang instalasi atau setup database tanpa alasan. Lanjutkan dari kondisi project yang sudah berjalan dan verifikasi file aktual sebelum mengubah konfigurasi.
