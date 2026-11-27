from datetime import datetime

from pydantic import BaseModel, EmailStr, Field, field_validator


class ContactSubmission(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr = Field(max_length=254)
    subject: str = Field(min_length=1, max_length=200)
    message: str = Field(min_length=1, max_length=5000)

    @field_validator("name", "subject", "message", mode="before")
    @classmethod
    def trim_required_text(cls, value: object) -> object:
        if isinstance(value, str):
            return value.strip()
        return value

    @field_validator("email", mode="before")
    @classmethod
    def trim_email(cls, value: object) -> object:
        if isinstance(value, str):
            return value.strip()
        return value


class ContactMessage(ContactSubmission):
    id: int
    created_at: datetime


class ContactCreated(BaseModel):
    id: int
    created_at: datetime
