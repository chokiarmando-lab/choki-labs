# Choki Labs

**A Personal Portfolio & Experimentation Platform**

Choki Labs is a personal technology platform built to showcase projects, document research, and explore experiments in data science, machine learning, and financial analysis.

The platform serves as both a professional portfolio and a practical environment for developing data-driven applications and exploring technical ideas.

## Overview

Choki Labs combines a personal portfolio with interactive research and experimentation modules.

The project is designed with a modular architecture to maintain clear separation of concerns while keeping development and maintenance manageable.

## Core Modules

| Module | Description |
|---|---|
| Portfolio | Personal profile, experience, skills, and projects |
| Research | Technical articles, research notes, and documentation |
| Analytics Lab | Data exploration, processing, and visualization |
| Machine Learning Lab | Machine learning experiments and model evaluation |
| NLP Lab | Natural language processing experiments |
| Financial Lab | Financial data analysis, technical indicators, and backtesting |

## Technology Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui (planned)

**Backend**
- Python
- FastAPI
- Pydantic
- SQLAlchemy (planned)
- Alembic (planned)

**Database**
- PostgreSQL

**Data Science & Machine Learning**
- NumPy
- Pandas
- Scikit-learn
- Matplotlib
- Seaborn
- Jupyter Notebook

## Architecture

Choki Labs uses a **Modular Monolith** architecture.

The frontend and backend are maintained as separate applications. The backend runs as a single FastAPI application, with features organized into independent modules.

```text
choki-labs/
├── api/
│   └── app/
│       ├── core/
│       └── modules/
│           └── portfolio/
│
├── web/
│   └── src/
│       └── app/
│
└── docs/
```

The modular structure allows individual features to evolve independently and potentially be extracted into separate services if future requirements justify it.

## Development Status

**Current Phase: Foundation**

| Component | Status |
|---|---|
| Project structure | Prepared |
| Backend environment | In progress |
| Frontend environment | Pending |
| API implementation | Pending verification |
| Database integration | Planned |
| Authentication | Planned |
| Portfolio CRUD | Planned |
| Data Science Labs | Planned |
| Financial Lab | Planned |

## Getting Started

Development environment:

- Windows 10
- Python 3.12
- Node.js 26
- PostgreSQL 19
- Visual Studio Code

Detailed setup instructions will be added as the development process progresses.

## Project Documentation

See the [Master Plan](docs/CHOKI_LABS_MASTER_PLAN.md) for the architecture, technology decisions, development roadmap, and project status.

## Project Goals

- Build a maintainable personal technology platform.
- Apply software engineering principles in real-world projects.
- Explore data science and machine learning applications.
- Develop practical financial analysis tools.
- Document research and technical experiments.

---

**Choki Labs**  
Personal Portfolio & Experimentation Platform  
Developed by Choki Armando
