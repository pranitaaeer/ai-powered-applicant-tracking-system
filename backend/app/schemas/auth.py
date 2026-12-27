from pydantic import EmailStr, Field
from app.schemas.common import ORMBase


class RegisterRequest(ORMBase):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    company_name: str | None = Field(default=None, max_length=150)


class UserResponse(ORMBase):
    id: int
    full_name: str
    email: EmailStr
    company_name: str | None
    role: str


class TokenResponse(ORMBase):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
