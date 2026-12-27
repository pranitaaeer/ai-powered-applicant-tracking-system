from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.candidate import Candidate
from app.models.job import Job
from app.models.user import User
from app.schemas.matching import MatchRequest, MatchResponse

router = APIRouter()


def normalize_skills(value: str) -> set[str]:
    return {item.strip().lower() for item in value.split(",") if item.strip()}


@router.post("/score", response_model=MatchResponse)
def score_candidate(payload: MatchRequest, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    candidate = db.query(Candidate).filter(Candidate.id == payload.candidate_id, Candidate.owner_id == user.id).first()
    job = db.query(Job).filter(Job.id == payload.job_id, Job.owner_id == user.id).first()
    if not candidate or not job:
        raise HTTPException(status_code=404, detail="Candidate or job not found")

    candidate_skills = normalize_skills(candidate.skills)
    job_skills = normalize_skills(job.requirements)
    if not job_skills:
        return MatchResponse(
            candidate_id=candidate.id, job_id=job.id, score=0,
            matched_skills=[], missing_skills=[],
            note="Add required skills to this job to calculate a match score.",
        )

    matched = sorted(candidate_skills & job_skills)
    missing = sorted(job_skills - candidate_skills)
    score = round((len(matched) / len(job_skills)) * 100, 2)

    return MatchResponse(
        candidate_id=candidate.id,
        job_id=job.id,
        score=score,
        matched_skills=matched,
        missing_skills=missing,
        note="This is a basic skill-overlap score, not an AI/semantic assessment.",
    )
