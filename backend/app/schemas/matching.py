from pydantic import BaseModel, Field


class MatchRequest(BaseModel):
    candidate_id: int
    job_id: int


class MatchResponse(BaseModel):
    candidate_id: int
    job_id: int
    score: float = Field(ge=0, le=100)
    matched_skills: list[str]
    missing_skills: list[str]
    note: str
