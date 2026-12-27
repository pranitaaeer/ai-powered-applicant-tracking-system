from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.application import Application
from app.models.candidate import Candidate
from app.models.interview import Interview
from app.models.user import User
from app.schemas.interview import InterviewCreate, InterviewResponse, InterviewUpdate

router = APIRouter()


def owned_interview_query(db: Session, user: User):
    return (
        db.query(Interview)
        .join(Application, Interview.application_id == Application.id)
        .join(Candidate, Application.candidate_id == Candidate.id)
        .filter(Candidate.owner_id == user.id)
    )


@router.post("/", response_model=InterviewResponse, status_code=status.HTTP_201_CREATED)
def create_interview(payload: InterviewCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    application = (
        db.query(Application).join(Candidate)
        .filter(Application.id == payload.application_id, Candidate.owner_id == user.id).first()
    )
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    interview = Interview(**payload.model_dump())
    db.add(interview)
    application.status = "Interview"
    db.commit()
    db.refresh(interview)
    return interview


@router.get("/", response_model=list[InterviewResponse])
def list_interviews(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return owned_interview_query(db, user).order_by(Interview.scheduled_at.asc()).all()


@router.patch("/{interview_id}", response_model=InterviewResponse)
def update_interview(interview_id: int, payload: InterviewUpdate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    interview = owned_interview_query(db, user).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(interview, key, value)
    db.commit()
    db.refresh(interview)
    return interview


@router.delete("/{interview_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_interview(interview_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    interview = owned_interview_query(db, user).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
    db.delete(interview)
    db.commit()
    return None
