from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.application import Application
from app.models.candidate import Candidate
from app.models.interview import Interview
from app.models.job import Job
from app.models.user import User

router = APIRouter()


@router.get("/stats")
def get_dashboard_stats(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    candidate_count = db.query(func.count(Candidate.id)).filter(Candidate.owner_id == user.id).scalar() or 0
    job_count = db.query(func.count(Job.id)).filter(Job.owner_id == user.id, Job.status == "Open").scalar() or 0
    application_count = (
        db.query(func.count(Application.id)).join(Candidate)
        .filter(Candidate.owner_id == user.id).scalar() or 0
    )
    interview_count = (
        db.query(func.count(Interview.id)).join(Application).join(Candidate)
        .filter(Candidate.owner_id == user.id, Interview.status == "Scheduled").scalar() or 0
    )
    status_rows = (
        db.query(Application.status, func.count(Application.id))
        .join(Candidate).filter(Candidate.owner_id == user.id)
        .group_by(Application.status).all()
    )
    return {
        "total_candidates": candidate_count,
        "active_jobs": job_count,
        "total_applications": application_count,
        "scheduled_interviews": interview_count,
        "applications_by_status": {status: count for status, count in status_rows},
    }
