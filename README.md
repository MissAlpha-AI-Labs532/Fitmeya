<<<<<<< HEAD
# Fitmeya

## Project Overview

Fitmeya is a simple, responsive fitness website with Home, About, and Contact
pages. Its contact form is backed by a FastAPI service and PostgreSQL.

## Project Objectives

- Present Fitmeya with a clean, welcoming experience on desktop and mobile.
- Provide clear information about the platform and a working contact form.
- Keep the React frontend, FastAPI backend, and PostgreSQL schema separate.

## Main Modules

- **Frontend** (`frontend/`): React pages and responsive CSS.
- **Backend** (`backend/`): FastAPI health and contact endpoints.
- **Database** (`database/`): PostgreSQL schema for contact submissions.
- **Documentation** (`docs/`): requirements and Postman API collection.

## Technology Stack

The core stack is confirmed:

- Frontend: React.js, Vite, React Router, and CSS.
- Backend: Python, FastAPI, and psycopg.
- Database: PostgreSQL.
- API testing: Postman.

## Project Folder Structure

```text
Fitmeya/
├── frontend/
├── backend/
├── database/
├── docs/
├── README.md
├── .gitignore
└── .env.example
```

## Installation and Local Development

### Prerequisites

- Node.js 20 or newer and npm.
- Python 3.10 or newer.
- PostgreSQL.

### Database

Create a PostgreSQL database and apply the schema:

```sh
psql -U <your-user> -d <your-database> -f database/schema.sql
```

### Backend

From the project root, create and activate a virtual environment, then install
the backend requirements:

```sh
python -m venv backend/.venv
```

On Windows PowerShell:

```powershell
.\backend\.venv\Scripts\Activate.ps1
```

On macOS or Linux:

```sh
source backend/.venv/bin/activate
```

Install dependencies and configure the database:

```sh
python -m pip install -r backend/requirements.txt
```

Copy `.env.example` to `.env` and set the PostgreSQL connection values. Do not
commit `.env`.

Start the API from the project root:

```sh
python -m uvicorn backend.main:app --reload
```

The API is available at `http://127.0.0.1:8000`; its interactive development
documentation is at `http://127.0.0.1:8000/docs`.

Run the backend validation tests from the project root:

```sh
python -m unittest discover -s backend/tests
```

### Frontend

In a second terminal:

```sh
cd frontend
npm install
npm run dev
```

The website is available at `http://localhost:5173`. The frontend uses
`http://127.0.0.1:8000` as its default API URL; set `VITE_API_BASE_URL` in the
environment if the backend runs elsewhere.

## Git and GitHub Workflow

1. Create a feature branch for each task.
2. Make focused changes and review them locally.
3. Run the relevant checks before committing.
4. Commit with a concise message describing the change.
5. Push the branch and open a GitHub pull request for review, when a remote
   repository is configured.
6. Merge approved changes using the project's agreed review process.

Do not commit secrets or local environment files. Use `.env.example` to
document configuration keys without including credentials. `GET /api/contact`
is for development testing only and is disabled outside `APP_ENV=development`.

### Postman checks

Import `docs/Fitmeya.postman_collection.json` into Postman. Set its
`baseUrl` variable if needed. Run the health and valid-contact requests; run
the contact-list request only when the backend is in development mode.

## Project Development Status

**Status:** Initial implementation.

The three-page frontend, contact API, and PostgreSQL schema are in place.
Review the requirements in `docs/requirements.md` before extending the project.
=======
# Fitmeya
>>>>>>> 8d756ee12db8be882dacc643476a8c19d8d177b8
