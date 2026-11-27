# FITMEYA Requirements and Implementation Plan

**Status:** Initial implementation complete.

## 1. Project scope

FITMEYA is a beginner-friendly, responsive fitness website with exactly three
public website pages. The application will have a small FastAPI backend and
PostgreSQL persistence for contact form submissions. Authentication, payments,
admin dashboards, and unrelated APIs are out of scope.

## 2. Confirmed and proposed technology

The requested core stack is confirmed:

- Frontend: React.js and CSS.
- Backend: Python with FastAPI.
- Database: PostgreSQL.
- API testing: Postman.

To keep the implementation straightforward, the proposed supporting tools are
Vite and React Router for the frontend, and `psycopg` for PostgreSQL access from
FastAPI. These supporting choices and dependency versions can be finalized
before implementation.

## 3. Three-page UI/UX plan

Use one consistent, mobile-first visual system: warm neutral backgrounds, dark
green text and primary actions, a restrained fresh accent color, readable
typography, generous spacing, and simple cards. Use clear focus states and
short hover transitions; avoid complex animation and heavy gradients. The
navigation collapses cleanly on small screens.

1. **Home (`/`)** — responsive navigation, hero headline and description,
   primary call to action linking to Contact, Fitmeya introduction, proposed
   service/feature cards, and shared footer.
2. **About (`/about`)** — platform introduction, About Fitmeya, and distinct
   mission and vision sections.
3. **Contact (`/contact`)** — validated name, email, subject, and message
   fields; submit and success/error states; and a contact-information section.

No additional public website pages are planned. Service descriptions, mission
and vision wording, and contact details are content decisions that should be
confirmed before launch; placeholders will be used until then.

## 4. Database design

Create one table, `contact_messages`:

| Column | Proposed PostgreSQL type | Rules |
| --- | --- | --- |
| `id` | `BIGSERIAL` | Primary key |
| `name` | `VARCHAR(100)` | Required; not blank |
| `email` | `VARCHAR(254)` | Required; not blank; format validated by the API |
| `subject` | `VARCHAR(200)` | Required; not blank |
| `message` | `TEXT` | Required; not blank |
| `created_at` | `TIMESTAMPTZ` | Required; defaults to current time |

The API will trim submitted text and reject empty or over-limit values. Database
connection failures return HTTP `503`. No additional tables, migrations
framework, or user accounts are planned.

## 5. Backend API plan

- `GET /api/health` — return a small JSON health response.
- `POST /api/contact` — validate all required fields and email format, save a
  submission, and return a success response with HTTP `201`. Invalid input
  returns HTTP `422`; database failures return a generic server error without
  exposing credentials or SQL details.
- `GET /api/contact` — return saved submissions newest first for development
  and admin testing only. It must be disabled outside development; no
  authentication or production admin interface is in scope.

The contact form will submit to the POST endpoint and display clear success or
failure feedback. Postman checks will cover health, valid submission, invalid
email/empty fields, and the development-only list endpoint.

## 6. Proposed implementation files

These are the implementation files for this phase:

```text
frontend/
├── package.json
├── package-lock.json
├── vite.config.js
├── index.html
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   └── Contact.jsx
    └── styles.css
backend/
├── __init__.py
├── requirements.txt
├── main.py
├── database.py
├── schemas.py
└── tests/
    ├── test_api.py
    └── test_schemas.py
database/
└── schema.sql
docs/
└── Fitmeya.postman_collection.json
README.md                 (update setup and run instructions)
.env.example              (update documented configuration keys)
```

The existing `.gitignore` will be retained unless implementation reveals a
specific missing exclusion. The existing top-level folders will be reused.

## 7. Approval gate

The implementation follows the approved three-page scope. Product-specific
service claims and real contact details remain placeholders until supplied.
