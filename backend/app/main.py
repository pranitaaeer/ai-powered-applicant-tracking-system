from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine
from app import models  # noqa: F401 - registers SQLAlchemy models
from app.routes import auth, candidates, jobs, applications, interviews, dashboard, matching

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description="AI-powered Applicant Tracking System API",
)

origins = [origin.strip() for origin in settings.FRONTEND_ORIGIN.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

prefix = settings.API_V1_PREFIX
app.include_router(auth.router, prefix=f"{prefix}/auth", tags=["Authentication"])
app.include_router(candidates.router, prefix=f"{prefix}/candidates", tags=["Candidates"])
app.include_router(jobs.router, prefix=f"{prefix}/jobs", tags=["Jobs"])
app.include_router(applications.router, prefix=f"{prefix}/applications", tags=["Applications"])
app.include_router(interviews.router, prefix=f"{prefix}/interviews", tags=["Interviews"])
app.include_router(dashboard.router, prefix=f"{prefix}/dashboard", tags=["Dashboard"])
app.include_router(matching.router, prefix=f"{prefix}/matching", tags=["AI Matching"])


@app.get("/", tags=["Health"])
def root():
    return {"message": "Welcome to HireAI API", "status": "running"}


@app.get("/api/health", tags=["Health"])
def health_check():
    return {"status": "healthy", "service": "HireAI Backend"}
