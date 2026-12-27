from pydantic import EmailStr, Field
from app.schemas.common import ORMBase


class CandidateCreate(ORMBase):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str | None = None
    location: str | None = None
    experience_years: float = Field(default=0, ge=0, le=60)
    skills: list[str] = []
    resume_url: str | None = None
    summary: str | None = None


class CandidateUpdate(ORMBase):
    name: str | None = Field(default=None, min_length=2, max_length=120)
    email: EmailStr | None = None
    phone: str | None = None
    location: str | None = None
    experience_years: float | None = Field(default=None, ge=0, le=60)
    skills: list[str] | None = None
    resume_url: str | None = None
    summary: str | None = None


class CandidateResponse(ORMBase):
    id: int
    owner_id: int
    name: str
    email: EmailStr
    phone: str | None
    location: str | None
    experience_years: float
    skills: list[str]
    resume_url: str | None
    summary: str | None
