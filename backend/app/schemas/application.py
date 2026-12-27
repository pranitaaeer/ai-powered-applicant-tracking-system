from datetime import datetime
from pydantic import Field
from app.schemas.common import ORMBase


class ApplicationCreate(ORMBase):
    candidate_id: int
    job_id: int


class ApplicationStatusUpdate(ORMBase):
    status: str = Field(pattern="^(Applied|Interview|Selected|Rejected)$")


class ApplicationResponse(ORMBase):
    id: int
    candidate_id: int
    job_id: int
    status: str
    match_score: float | None
    applied_at: datetime
