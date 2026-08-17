# Campus Placement Management System

A full-stack web application for engineering students to manage their placement journey — profile, company directory, application tracker, resume ATS analysis, and analytics — plus an admin console for managing students and companies.

Built as a portfolio-grade project: layered Spring Boot backend, JWT auth, role-based access control, a React + Tailwind frontend, and a rule-based ATS resume analyzer.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (Vite), React Router 7, Tailwind CSS v4, Chart.js, Axios |
| Backend | Java 21, Spring Boot 3.3, Spring Security, Spring Data JPA, JWT (jjwt), Apache PDFBox |
| Database | MySQL 8 |
| File storage | Local filesystem (S3-ready interface — see `FileStorageService`) |
| Docs | springdoc-openapi (Swagger UI), Postman collection |
| Deployment | Docker, Docker Compose |

---

## Features

- **Auth** — registration, login, JWT, BCrypt, role-based access (`ROLE_STUDENT` / `ROLE_ADMIN`)
- **Student profile** — editable profile, photo upload
- **Companies** — searchable/filterable/paginated directory; full admin CRUD
- **Application tracker** — CRUD, a 5-stage status pipeline (Applied → Online Assessment → Technical Interview → HR Interview → Offer/Rejected) with full status-change history, live stats
- **Resume & ATS analyzer** — versioned PDF upload/download, PDFBox text extraction, a weighted rule-based scoring engine (Contact 10% / Education 15% / Skills 20% / Projects 25% / Experience 20% / Achievements 10%), missing-section detection with suggestions
- **Analytics** — status pie chart, top-companies bar chart, monthly trend line chart, success-rate tracking, for both student and admin views
- **Admin console** — manage students (search, paginate, delete with full data cascade) and companies

---

## Project Structure

```
campus-placement-system/
├── campus-placement-backend/     # Spring Boot API (port 8080, context path /api)
├── campus-placement-frontend/    # React + Vite app (port 5173 in Docker, 3000 in local dev)
├── campus-placement-postman-collection.json
├── docker-compose.yml
├── .env.example
└── README.md
```

See each subproject for its internal folder structure (`controller/service/repository/entity/dto/...` on the backend; `pages/components/services/...` on the frontend).

---

## Option A: Run with Docker (recommended)

**Prerequisites:** Docker and Docker Compose.

```bash
cp .env.example .env
# edit .env and set real values for JWT_SECRET, ADMIN_PASSWORD, and the DB passwords

docker compose up --build
```

This starts three containers:

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8080/api |
| Swagger UI | http://localhost:8080/api/swagger-ui.html |
| MySQL | localhost:3306 |

The backend seeds `ROLE_STUDENT`, `ROLE_ADMIN`, and a default admin account (`ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`) on first boot. Uploaded files persist in a named Docker volume (`backend-uploads`); MySQL data persists in `mysql-data`.

To stop: `docker compose down` (add `-v` to also wipe the database/upload volumes).

---

## Option B: Run locally without Docker

### Backend

**Prerequisites:** JDK 21, Maven, a running MySQL 8 instance.

```bash
cd campus-placement-backend

mysql -u root -p -e "CREATE DATABASE campus_placement_db"

# application-dev.yml defaults to root/root on localhost:3306 — override via env vars if different:
# DB_USERNAME, DB_PASSWORD

mvn spring-boot:run
```

The API runs at `http://localhost:8080/api`, using the `dev` profile (`ddl-auto: update`, so tables are created automatically). Swagger UI: `http://localhost:8080/api/swagger-ui.html`.

Default seeded admin: `admin@campusplacement.com` / `Admin@1234` (override with `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars).

### Frontend

**Prerequisites:** Node.js 20+.

```bash
cd campus-placement-frontend
cp .env.example .env   # VITE_API_BASE_URL defaults to http://localhost:8080/api
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

---

## Environment Variables (backend)

| Variable | Default (dev) | Description |
|---|---|---|
| `DB_USERNAME` / `DB_PASSWORD` | `root` / `root` | MySQL credentials |
| `JWT_SECRET` | dev placeholder — **override in prod** | HMAC signing key for JWTs |
| `JWT_EXPIRATION_MS` | `86400000` (24h) | Token lifetime |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | `admin@campusplacement.com` / `Admin@1234` | Seeded admin account |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated allowed origins |
| `STORAGE_BASE_DIR` | `./uploads` | Local storage root for resumes/photos |

## Environment Variables (frontend)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8080/api` | Backend base URL |

---

## API Documentation

- **Swagger UI** (interactive, live against your running backend): `/api/swagger-ui.html`
- **Postman collection**: import `campus-placement-postman-collection.json`. Set the `baseUrl` collection variable if not using the default; the Login/Register requests auto-capture the JWT into the `token` variable for every other request.

---

## Default Roles

| Role | How it's created |
|---|---|
| `ROLE_STUDENT` | Self-registration via `/auth/register` |
| `ROLE_ADMIN` | Seeded on startup only (no public admin-registration endpoint, by design) |

---

## Known Limitations

- The ATS analyzer is intentionally **rule-based** (keyword/section detection), not ML-based — this was a deliberate scope decision, not a placeholder.
- `mvn compile` / `mvn spring-boot:run` require network access to Maven Central for dependency resolution on first run.
- No automated test suite is included yet; validate manually via Swagger UI or the Postman collection.
