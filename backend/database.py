import os

import psycopg
from psycopg.rows import dict_row


def connect_to_database() -> psycopg.Connection:
    required_settings = {
        "DATABASE_HOST": os.getenv("DATABASE_HOST"),
        "DATABASE_NAME": os.getenv("DATABASE_NAME"),
        "DATABASE_USER": os.getenv("DATABASE_USER"),
    }
    missing_settings = [
        name for name, value in required_settings.items() if not value
    ]
    if os.getenv("DATABASE_PASSWORD") is None:
        missing_settings.append("DATABASE_PASSWORD")
    if missing_settings:
        raise ValueError(
            "Missing required database settings: "
            + ", ".join(missing_settings)
        )

    port = int(os.getenv("DATABASE_PORT", "5432"))
    return psycopg.connect(
        host=required_settings["DATABASE_HOST"],
        port=port,
        dbname=required_settings["DATABASE_NAME"],
        user=required_settings["DATABASE_USER"],
        password=os.environ["DATABASE_PASSWORD"],
        row_factory=dict_row,
    )
