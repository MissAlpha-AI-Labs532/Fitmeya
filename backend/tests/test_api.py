import os
import unittest
from datetime import datetime, timezone
from unittest.mock import patch

from fastapi import HTTPException

from backend.main import create_contact_message, health_check, list_contact_messages
from backend.schemas import ContactSubmission


class FakeCursor:
    def __init__(self) -> None:
        self.parameters = None

    def __enter__(self) -> "FakeCursor":
        return self

    def __exit__(self, *args: object) -> None:
        return None

    def execute(self, query: str, parameters: tuple[str, ...] | None = None) -> None:
        self.parameters = parameters

    def fetchone(self) -> dict[str, object]:
        return {"id": 7, "created_at": datetime(2026, 1, 1, tzinfo=timezone.utc)}


class FakeConnection:
    def __init__(self) -> None:
        self.fake_cursor = FakeCursor()

    def __enter__(self) -> "FakeConnection":
        return self

    def __exit__(self, *args: object) -> None:
        return None

    def cursor(self) -> FakeCursor:
        return self.fake_cursor


class ApiTests(unittest.TestCase):
    def test_health_check_returns_ok(self) -> None:
        self.assertEqual(health_check(), {"status": "ok"})

    def test_contact_submission_is_inserted_and_returns_id(self) -> None:
        connection = FakeConnection()
        submission = ContactSubmission(
            name="Alex Morgan",
            email="alex@example.com",
            subject="Hello",
            message="A message for Fitmeya.",
        )

        with patch(
            "backend.main.connect_to_database", return_value=connection
        ) as connect:
            response = create_contact_message(submission)

        connect.assert_called_once_with()
        self.assertEqual(response.id, 7)
        self.assertEqual(
            connection.fake_cursor.parameters,
            ("Alex Morgan", "alex@example.com", "Hello", "A message for Fitmeya."),
        )

    def test_contact_list_is_hidden_outside_development(self) -> None:
        with patch.dict(os.environ, {"APP_ENV": "production"}):
            with patch("backend.main.connect_to_database") as connect:
                with self.assertRaises(HTTPException) as raised:
                    list_contact_messages()

        self.assertEqual(raised.exception.status_code, 404)
        connect.assert_not_called()


if __name__ == "__main__":
    unittest.main()
