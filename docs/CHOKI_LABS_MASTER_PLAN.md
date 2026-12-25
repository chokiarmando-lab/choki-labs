# CHOKI LABS
## Master Project Plan & Technical Documentation

**Project:** Choki Labs  
**Owner:** Choki Armando  
**Version:** 2.0  
**Status:** Planning & Foundation Development  
**Architecture:** Modular Monolith  
**Platform:** Personal Portfolio & Experimentation Platform

---

# 1. PROJECT OVERVIEW

Choki Labs merupakan platform portfolio pribadi sekaligus experimentation platform yang berfokus pada pengembangan teknologi, data science, machine learning, dan financial analysis.

Platform ini menjadi tempat untuk menampilkan pengalaman profesional, mendokumentasikan penelitian, membangun proyek, serta mengembangkan eksperimen berbasis data.

### Main Objectives

1. Menampilkan profil, pengalaman, dan proyek profesional.
2. Mendokumentasikan penelitian dan eksperimen.
3. Mengembangkan interactive laboratory untuk data science.
4. Mengimplementasikan machine learning dan data analytics.
5. Mengembangkan financial analysis dan quantitative research.
6. Menjadi personal technology platform yang dapat dikembangkan secara bertahap.

### Main Modules

| Module | Responsibility |
|---|---|
| Portfolio | Profil, pengalaman, dan proyek |
| Research | Dokumentasi penelitian dan artikel |
| Analytics Lab | Eksplorasi dan visualisasi data |
| Machine Learning Lab | Eksperimen dan implementasi ML |
| NLP Lab | Eksperimen Natural Language Processing |
| Financial Lab | Analisis pasar keuangan dan backtesting |
| Authentication | Login dan pengelolaan akses |

---

# 2. SYSTEM ARCHITECTURE

## 2.1 Architecture: Modular Monolith

Choki Labs menggunakan pendekatan Modular Monolith.

Seluruh backend dijalankan dalam satu aplikasi FastAPI. Setiap fitur dikelompokkan ke dalam modul tersendiri dengan pemisahan tanggung jawab yang jelas.

Arsitektur ini dipilih karena project dikembangkan secara mandiri dan membutuhkan struktur yang mudah dikelola, diuji, serta dikembangkan.

### Architecture Overview

```text
                 CHOKI LABS
                      |
          +-----------+-----------+
          |                       |
       FRONTEND                 BACKEND
       Next.js                  FastAPI
          |                       |
          |                 +-----+------+
          |                 |            |
          |               Core        Modules
          |                 |            |
          |              Config    +-----+------+
          |                        |            |
          |                    Portfolio     Analytics
          |                        |
          |                   Financial
          |                        |
          |                  Machine Learning
          |                        |
          |                    Research
          |                        |
          |                 Authentication
          |
          +------ REST API ------+
                                  |
                              PostgreSQL
```

### Architecture Principles

1. Satu aplikasi backend FastAPI.
2. Setiap fitur memiliki modul tersendiri.
3. Setiap modul memiliki tanggung jawab yang jelas.
4. Router menangani endpoint API.
5. Schema menangani validasi dan struktur data.
6. Service menangani business logic.
7. Database access dikelola melalui lapisan yang terorganisasi.
8. Modul tidak boleh saling bergantung secara berlebihan.
9. Pemisahan modul memungkinkan migrasi ke Microservices di masa depan jika diperlukan.

## 2.2 Future Architecture

Microservices bukan bagian dari implementasi awal.

Apabila kebutuhan sistem berkembang, modul tertentu dapat dipisahkan menjadi service independen tanpa harus mengubah keseluruhan sistem sekaligus.

---

# 3. TECHNOLOGY STACK

## 3.1 Frontend

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components (planned) |

## 3.2 Backend

| Technology | Purpose |
|---|---|
| Python 3.12.10 | Main programming language |
| FastAPI | Backend framework |
| Pydantic | Data validation |
| Pydantic Settings | Application configuration |
| Uvicorn | ASGI server |
| SQLAlchemy | ORM (planned) |
| Alembic | Database migration (planned) |

## 3.3 Database

| Technology | Purpose |
|---|---|
| PostgreSQL 19 | Relational database |

Database akan digunakan untuk menyimpan informasi portfolio, pengguna, penelitian, eksperimen, dan data pendukung lainnya.

## 3.4 Data Science & Machine Learning

| Technology | Purpose |
|---|---|
| NumPy | Numerical computing |
| Pandas | Data manipulation |
| Scikit-learn | Machine learning |
| Matplotlib | Data visualization |
| Seaborn | Statistical visualization |
| Jupyter Notebook | Experimentation |

Package data science akan ditambahkan sesuai kebutuhan modul terkait.

## 3.5 Development Tools

- Visual Studio Code
- Git
- GitHub
- PowerShell
- Python Virtual Environment
- Node.js
- npm
- PostgreSQL
- Swagger / OpenAPI

## 3.6 Infrastructure

Untuk tahap awal, pengembangan dilakukan menggunakan environment lokal Windows.

Teknologi berikut belum digunakan:

- Docker
- Nginx
- Redis
- RabbitMQ
- Kubernetes
- CI/CD
- Cloud deployment

Teknologi infrastruktur akan dipertimbangkan setelah aplikasi memiliki kebutuhan yang jelas.

---

# 4. PROJECT STRUCTURE

Struktur utama project:

```text
choki-labs/
│
├── api/
│   ├── .venv/
│   ├── app/
│   │   ├── main.py
│   │   │
│   │   ├── core/
│   │   │   └── config.py
│   │   │
│   │   └── modules/
│   │       └── portfolio/
│   │           ├── router.py
│   │           ├── schemas.py
│   │           └── service.py
│   │
│   ├── .env.example
│   └── requirements.txt
│
├── web/
│   ├── public/
│   ├── src/
│   │   └── app/
│   │       ├── globals.css
│   │       ├── layout.tsx
│   │       └── page.tsx
│   │
│   ├── .env.local
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   └── CHOKI_LABS_MASTER_PLAN.md
│
├── .gitignore
└── README.md
```

Struktur tersebut merupakan struktur awal. Folder dan modul tambahan akan dibuat ketika fitur mulai dikembangkan.

---

# 5. BACKEND DESIGN

## 5.1 Backend Framework

Backend menggunakan FastAPI dengan pendekatan modular.

### Initial API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/projects` | Mengambil daftar project |

Data project pada implementasi awal masih menggunakan sample data.

## 5.2 API Documentation

FastAPI menyediakan dokumentasi API melalui:

- `/docs` — Swagger UI
- `/redoc` — ReDoc
- `/openapi.json` — OpenAPI specification

## 5.3 Backend Module Structure

Setiap modul memiliki pemisahan tanggung jawab:

| File | Responsibility |
|---|---|
| router.py | API endpoints |
| schemas.py | Request dan response validation |
| service.py | Business logic |
| models.py | Database models (ketika database diintegrasikan) |

## 5.4 Database Strategy

PostgreSQL digunakan sebagai database utama.

SQLAlchemy digunakan untuk ORM dan Alembic digunakan untuk mengelola perubahan struktur database.

Database akan diintegrasikan setelah API dan frontend berhasil berjalan.

---

# 6. DEVELOPMENT ROADMAP

## PHASE 1 — FOUNDATION & ENVIRONMENT

**Target: Week 1**

- [ ] Memastikan struktur project.
- [ ] Menyiapkan Python virtual environment.
- [ ] Menyusun backend dependencies.
- [ ] Menyusun frontend dependencies.
- [ ] Memastikan FastAPI berjalan.
- [ ] Memastikan Next.js berjalan.
- [ ] Menghubungkan frontend dengan backend.
- [ ] Memastikan Swagger tersedia.
- [ ] Memeriksa konfigurasi Git.
- [ ] Membuat initial commit.

**Expected Result:** Backend dan frontend dapat berjalan secara lokal.

## PHASE 2 — DATABASE INTEGRATION

**Target: Week 2**

- [ ] Menghubungkan PostgreSQL.
- [ ] Membuat konfigurasi database.
- [ ] Mengintegrasikan SQLAlchemy.
- [ ] Membuat database models.
- [ ] Mengonfigurasi Alembic.
- [ ] Menjalankan initial migration.
- [ ] Menguji koneksi database.

**Expected Result:** Backend terhubung dengan PostgreSQL.

## PHASE 3 — PORTFOLIO MODULE

**Target: Weeks 3–4**

- [ ] Membuat project model.
- [ ] Membuat project schemas.
- [ ] Membuat project service.
- [ ] Membuat CRUD project API.
- [ ] Mengimplementasikan pagination.
- [ ] Menghubungkan frontend dengan database.
- [ ] Menguji seluruh endpoint.

**Expected Result:** Data portfolio dapat dikelola secara dinamis.

## PHASE 4 — AUTHENTICATION & AUTHORIZATION

**Target: Week 5**

- [ ] Membuat user model.
- [ ] Membuat registration endpoint.
- [ ] Membuat login endpoint.
- [ ] Mengimplementasikan password hashing.
- [ ] Mengimplementasikan JWT.
- [ ] Membuat authorization.
- [ ] Melindungi endpoint administratif.
- [ ] Menguji authentication.

**Expected Result:** Sistem autentikasi dan pengelolaan akses tersedia.

## PHASE 5 — PORTFOLIO & RESEARCH DEVELOPMENT

**Target: Weeks 6–7**

- [ ] Mengembangkan profile module.
- [ ] Mengembangkan experience module.
- [ ] Mengembangkan skills module.
- [ ] Mengembangkan research module.
- [ ] Mengembangkan article module.
- [ ] Mengintegrasikan seluruh modul ke frontend.

**Expected Result:** Portfolio dan research platform berfungsi secara dinamis.

## PHASE 6 — DATA SCIENCE & MACHINE LEARNING LAB

**Target: Weeks 8–10**

- [ ] Membuat Analytics module.
- [ ] Membuat Machine Learning module.
- [ ] Menyiapkan data processing pipeline.
- [ ] Mengimplementasikan model prediction.
- [ ] Mengimplementasikan model evaluation.
- [ ] Membuat visualisasi hasil eksperimen.
- [ ] Mengintegrasikan modul ke frontend.

**Expected Result:** Platform mampu menjalankan eksperimen data science dan machine learning.

## PHASE 7 — FINANCIAL LAB

**Target: Weeks 11–13**

- [ ] Membuat Financial module.
- [ ] Membuat market data integration.
- [ ] Mengolah data OHLCV.
- [ ] Mengimplementasikan technical indicators.
- [ ] Mengembangkan financial visualization.
- [ ] Membuat backtesting sederhana.
- [ ] Mendokumentasikan hasil penelitian.

**Expected Result:** Financial Lab dapat digunakan untuk analisis pasar dan eksperimen strategi.

## PHASE 8 — TESTING & DEPLOYMENT

**Target: Weeks 14–15**

- [ ] Integration testing.
- [ ] API testing.
- [ ] Security testing.
- [ ] Performance review.
- [ ] Production configuration.
- [ ] Docker evaluation.
- [ ] Nginx configuration.
- [ ] CI/CD configuration.
- [ ] Deployment.
- [ ] Monitoring.

**Expected Result:** Choki Labs siap digunakan secara online.

---

# 7. DEVELOPMENT ENVIRONMENT

| Component | Configuration |
|---|---|
| Operating System | Windows 10 |
| Editor | Visual Studio Code |
| Terminal | PowerShell |
| Python | 3.12.10 |
| Node.js | 26 |
| Package Manager | npm |
| Backend Framework | FastAPI |
| Frontend Framework | Next.js |
| Database | PostgreSQL 19 |
| Project Directory | `D:\choki-labs` |
| Containerization | Not used initially |

---

# 8. DEVELOPMENT RULES

1. Mengembangkan satu phase dalam satu waktu.
2. Memastikan setiap tahap berhasil sebelum melanjutkan.
3. Tidak membuat modul yang belum diperlukan.
4. Menjaga pemisahan tanggung jawab setiap modul.
5. Menggunakan environment variables untuk konfigurasi sensitif.
6. Mendokumentasikan API dan perubahan arsitektur.
7. Menggunakan Git untuk version control.
8. Mengutamakan fungsionalitas sebelum optimasi.
9. Menghindari kompleksitas infrastruktur yang belum diperlukan.
10. Memperbarui Master Plan ketika ada keputusan teknis baru.

---

# 9. PROJECT STATUS

## Current Status

| Item | Status |
|---|---|
| Project concept | Completed |
| Architecture decision | Completed |
| Initial folder structure | Completed |
| Master Plan | Updated to v2.0 |
| Backend dependencies | In progress |
| Frontend dependencies | Pending |
| API execution | Not verified |
| Frontend execution | Not verified |
| PostgreSQL integration | Pending |

## Architecture Decision Log

| Decision | Selected Approach |
|---|---|
| Project type | Personal Portfolio & Experimentation Platform |
| Architecture | Modular Monolith |
| Frontend | Next.js + TypeScript |
| Backend | FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migration | Alembic |
| API documentation | Swagger / OpenAPI |
| Initial communication | REST API |
| Development environment | Local Windows |
| Containerization | Future consideration |

---

# 10. FUTURE DEVELOPMENT

Choki Labs dikembangkan menggunakan pendekatan modular agar dapat berkembang mengikuti kebutuhan.

Jika jumlah pengguna, beban pemrosesan, atau kebutuhan deployment meningkat, modul tertentu dapat dievaluasi untuk dipisahkan menjadi microservices.

Perubahan tersebut harus didasarkan pada kebutuhan nyata, bukan sekadar kompleksitas arsitektur.

---

**Document:** CHOKI_LABS_MASTER_PLAN.md  
**Version:** 2.0  
**Architecture:** Modular Monolith  
**Owner:** Choki Armando
