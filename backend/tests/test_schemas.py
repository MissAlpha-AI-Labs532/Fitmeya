import unittest

from pydantic import ValidationError

from backend.schemas import ContactSubmission


class ContactSubmissionTests(unittest.TestCase):
    def test_trims_fields_and_accepts_valid_email(self) -> None:
        submission = ContactSubmission(
            name="  Alex Morgan  ",
            email=" alex@example.com ",
            subject="  Hello  ",
            message="  A message for Fitmeya.  ",
        )

        self.assertEqual(submission.name, "Alex Morgan")
        self.assertEqual(str(submission.email), "alex@example.com")
        self.assertEqual(submission.subject, "Hello")
        self.assertEqual(submission.message, "A message for Fitmeya.")

    def test_rejects_blank_required_text(self) -> None:
        with self.assertRaises(ValidationError):
            ContactSubmission(
                name="   ",
                email="alex@example.com",
                subject="Hello",
                message="A message.",
            )

    def test_rejects_invalid_email(self) -> None:
        with self.assertRaises(ValidationError):
            ContactSubmission(
                name="Alex Morgan",
                email="not-an-email",
                subject="Hello",
                message="A message.",
            )


if __name__ == "__main__":
    unittest.main()
