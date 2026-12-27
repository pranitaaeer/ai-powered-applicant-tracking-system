# HireAI Backend

FastAPI + PostgreSQL + SQLAlchemy backend for an Applicant Tracking System.

## 1. Setup

Create and activate a virtual environment from the `backend` directory:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and update `DATABASE_URL` and `SECRET_KEY`.

For PostgreSQL, create a database named `hireai`, then use a URL like:

```env
DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/hireai
```

If PostgreSQL is not installed yet, the default SQLite URL in `app/config.py` lets you run the API locally first. Do not use SQLite for the intended production deployment.

## 2. Run

```powershell
uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/docs`.

## 3. API overview

All application routes use `/api/v1`.

- `POST /auth/register`
- `POST /auth/login` (OAuth2 form fields: username=email, password=password)
- `GET /auth/me`
- `GET|POST /candidates`
- `GET|PATCH|DELETE /candidates/{candidate_id}`
- `GET|POST /jobs`
- `GET|PATCH|DELETE /jobs/{job_id}`
- `GET|POST /applications`
- `PATCH /applications/{application_id}/status`
- `DELETE /applications/{application_id}`
- `GET|POST /interviews`
- `PATCH|DELETE /interviews/{interview_id}`
- `GET /dashboard/stats`
- `POST /matching/score`

Except health routes and registration/login, endpoints require a Bearer access token. In Swagger, click **Authorize** and enter the access token.

## Notes

- Tables are created automatically on startup for this learning scaffold. Add Alembic migrations before treating this as production software.
- The matching endpoint currently calculates skill overlap. It is deliberately labelled as a baseline, not semantic AI.
- Resume upload/storage, PDF parsing, embeddings, email notifications, password reset, refresh tokens, audit logs, rate limiting, and production deployment hardening are not implemented yet.
- This starter is a learning foundation. Review and test it before deploying with real candidate data.
