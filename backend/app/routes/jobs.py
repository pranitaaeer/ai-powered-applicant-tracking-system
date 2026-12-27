from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.job import Job
from app.models.user import User
from app.schemas.job import JobCreate, JobResponse, JobUpdate

router = APIRouter()


def serialize(job: Job) -> dict:
    data = JobResponse.model_validate(job).model_dump()
    data["requirements"] = [s for s in job.requirements.split(",") if s]
    return data


@router.post("/", response_model=JobResponse, status_code=status.HTTP_201_CREATED)
def create_job(payload: JobCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    job = Job(
        owner_id=user.id, title=payload.title, department=payload.department, location=payload.location,
        employment_type=payload.employment_type, salary_range=payload.salary_range,
        description=payload.description, requirements=",".join(payload.requirements),
        status=payload.status, deadline=payload.deadline,
    )
    db.add(job)
    db.commit()
    db.refresh(job)
    return serialize(job)


@router.get("/", response_model=list[JobResponse])
def list_jobs(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return [serialize(j) for j in db.query(Job).filter(Job.owner_id == user.id).order_by(Job.id.desc()).all()]


@router.get("/{job_id}", response_model=JobResponse)
def get_job(job_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    job = db.query(Job).filter(Job.id == job_id, Job.owner_id == user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return serialize(job)


@router.patch("/{job_id}", response_model=JobResponse)
def update_job(job_id: int, payload: JobUpdate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    job = db.query(Job).filter(Job.id == job_id, Job.owner_id == user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    data = payload.model_dump(exclude_unset=True)
    if "requirements" in data and data["requirements"] is not None:
        data["requirements"] = ",".join(data["requirements"])
    for key, value in data.items():
        setattr(job, key, value)
    db.commit()
    db.refresh(job)
    return serialize(job)


@router.delete("/{job_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_job(job_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    job = db.query(Job).filter(Job.id == job_id, Job.owner_id == user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    db.delete(job)
    db.commit()
    return None
