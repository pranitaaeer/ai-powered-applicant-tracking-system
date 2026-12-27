from datetime import date
from pydantic import Field
from app.schemas.common import ORMBase


class JobCreate(ORMBase):
    title: str = Field(min_length=2, max_length=150)
    department: str | None = None
    location: str | None = None
    employment_type: str = "Full-time"
    salary_range: str | None = None
    description: str = Field(min_length=10)
    requirements: list[str] = []
    status: str = "Open"
    deadline: date | None = None


class JobUpdate(ORMBase):
    title: str | None = None
    department: str | None = None
    location: str | None = None
    employment_type: str | None = None
    salary_range: str | None = None
    description: str | None = None
    requirements: list[str] | None = None
    status: str | None = None
    deadline: date | None = None


class JobResponse(ORMBase):
    id: int
    owner_id: int
    title: str
    department: str | None
    location: str | None
    employment_type: str
    salary_range: str | None
    description: str
    requirements: list[str]
    status: str
    deadline: date | None
