CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL CHECK (char_length(trim(name)) > 0),
    email VARCHAR(254) NOT NULL CHECK (char_length(trim(email)) > 0),
    subject VARCHAR(200) NOT NULL CHECK (char_length(trim(subject)) > 0),
    message TEXT NOT NULL CHECK (
        char_length(trim(message)) > 0
        AND char_length(message) <= 5000
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
