import logging
import os
from pathlib import Path

import psycopg
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from backend.database import connect_to_database
from backend.schemas import ContactCreated, ContactMessage, ContactSubmission

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Fitmeya API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.post(
    "/api/contact",
    response_model=ContactCreated,
    status_code=status.HTTP_201_CREATED,
)
def create_contact_message(submission: ContactSubmission) -> ContactCreated:
    try:
        with connect_to_database() as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    INSERT INTO contact_messages (name, email, subject, message)
                    VALUES (%s, %s, %s, %s)
                    RETURNING id, created_at
                    """,
                    (
                        submission.name,
                        str(submission.email),
                        submission.subject,
                        submission.message,
                    ),
                )
                saved_message = cursor.fetchone()
        if saved_message is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="The message could not be saved.",
            )
        return ContactCreated(**saved_message)
    except (psycopg.Error, ValueError) as error:
        logger.exception("Could not save contact message.")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="The contact service is temporarily unavailable.",
        ) from error


@app.get("/api/contact", response_model=list[ContactMessage])
def list_contact_messages() -> list[ContactMessage]:
    if os.getenv("APP_ENV", "production").lower() != "development":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not found.",
        )

    try:
        with connect_to_database() as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    SELECT id, name, email, subject, message, created_at
                    FROM contact_messages
                    ORDER BY created_at DESC, id DESC
                    """
                )
                messages = cursor.fetchall()
        return [ContactMessage(**message) for message in messages]
    except (psycopg.Error, ValueError) as error:
        logger.exception("Could not read contact messages.")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="The contact service is temporarily unavailable.",
        ) from error
