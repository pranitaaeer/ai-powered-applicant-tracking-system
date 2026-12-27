from datetime import datetime
from pydantic import Field
from app.schemas.common import ORMBase


class InterviewCreate(ORMBase):
    application_id: int
    interviewer: str = Field(min_length=2, max_length=120)
    scheduled_at: datetime
    mode: str = "Video Call"
    meeting_link: str | None = None


class InterviewUpdate(ORMBase):
    interviewer: str | None = None
    scheduled_at: datetime | None = None
    mode: str | None = None
    meeting_link: str | None = None
    status: str | None = None
    feedback: str | None = None


class InterviewResponse(ORMBase):
    id: int
    application_id: int
    interviewer: str
    scheduled_at: datetime
    mode: str
    meeting_link: str | None
    status: str
    feedback: str | None
