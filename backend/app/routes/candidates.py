from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.candidate import Candidate
from app.models.user import User
from app.schemas.candidate import CandidateCreate, CandidateResponse, CandidateUpdate

router = APIRouter()


def serialize(candidate: Candidate) -> dict:
    data = CandidateResponse.model_validate(candidate).model_dump()
    data["skills"] = [s for s in candidate.skills.split(",") if s]
    return data


@router.post("/", response_model=CandidateResponse, status_code=status.HTTP_201_CREATED)
def create_candidate(payload: CandidateCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    candidate = Candidate(
        owner_id=user.id, name=payload.name, email=payload.email, phone=payload.phone,
        location=payload.location, experience_years=payload.experience_years,
        skills=",".join(payload.skills), resume_url=payload.resume_url, summary=payload.summary,
    )
    db.add(candidate)
    db.commit()
    db.refresh(candidate)
    return serialize(candidate)


@router.get("/", response_model=list[CandidateResponse])
def list_candidates(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return [serialize(c) for c in db.query(Candidate).filter(Candidate.owner_id == user.id).order_by(Candidate.id.desc()).all()]


@router.get("/{candidate_id}", response_model=CandidateResponse)
def get_candidate(candidate_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id, Candidate.owner_id == user.id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return serialize(candidate)


@router.patch("/{candidate_id}", response_model=CandidateResponse)
def update_candidate(candidate_id: int, payload: CandidateUpdate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id, Candidate.owner_id == user.id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    data = payload.model_dump(exclude_unset=True)
    if "skills" in data and data["skills"] is not None:
        data["skills"] = ",".join(data["skills"])
    for key, value in data.items():
        setattr(candidate, key, value)
    db.commit()
    db.refresh(candidate)
    return serialize(candidate)


@router.delete("/{candidate_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_candidate(candidate_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id, Candidate.owner_id == user.id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    db.delete(candidate)
    db.commit()
    return None
