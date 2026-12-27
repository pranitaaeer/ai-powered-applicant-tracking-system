from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.application import Application
from app.models.candidate import Candidate
from app.models.job import Job
from app.models.user import User
from app.schemas.application import ApplicationCreate, ApplicationResponse, ApplicationStatusUpdate

router = APIRouter()
VALID_STATUSES = {"Applied", "Interview", "Selected", "Rejected"}


@router.post("/", response_model=ApplicationResponse, status_code=status.HTTP_201_CREATED)
def create_application(payload: ApplicationCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    candidate = db.query(Candidate).filter(Candidate.id == payload.candidate_id, Candidate.owner_id == user.id).first()
    job = db.query(Job).filter(Job.id == payload.job_id, Job.owner_id == user.id).first()
    if not candidate or not job:
        raise HTTPException(status_code=404, detail="Candidate or job not found")
    existing = db.query(Application).filter_by(candidate_id=payload.candidate_id, job_id=payload.job_id).first()
    if existing:
        raise HTTPException(status_code=409, detail="This candidate has already applied to this job")
    application = Application(candidate_id=candidate.id, job_id=job.id)
    db.add(application)
    db.commit()
    db.refresh(application)
    return application


@router.get("/", response_model=list[ApplicationResponse])
def list_applications(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return (
        db.query(Application)
        .join(Candidate, Application.candidate_id == Candidate.id)
        .filter(Candidate.owner_id == user.id)
        .order_by(Application.id.desc()).all()
    )


@router.patch("/{application_id}/status", response_model=ApplicationResponse)
def update_application_status(application_id: int, payload: ApplicationStatusUpdate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    application = (
        db.query(Application).join(Candidate)
        .filter(Application.id == application_id, Candidate.owner_id == user.id).first()
    )
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    application.status = payload.status
    db.commit()
    db.refresh(application)
    return application


@router.delete("/{application_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_application(application_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    application = (
        db.query(Application).join(Candidate)
        .filter(Application.id == application_id, Candidate.owner_id == user.id).first()
    )
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    db.delete(application)
    db.commit()
    return None
