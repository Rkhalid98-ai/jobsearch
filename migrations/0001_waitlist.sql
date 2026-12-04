-- Waitlist signups. One row per email (case-insensitive).
-- token: random secret returned at signup; the optional profile step must send it back.
CREATE TABLE IF NOT EXISTS waitlist (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  email        TEXT    NOT NULL UNIQUE COLLATE NOCASE,
  token        TEXT    NOT NULL,
  created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at   TEXT,
  submissions  INTEGER NOT NULL DEFAULT 1,
  -- optional profile step
  target_role  TEXT,
  seniority    TEXT,
  urgency      TEXT,
  -- attribution (first touch is kept; later submissions never overwrite it)
  utm_source   TEXT,
  utm_medium   TEXT,
  utm_campaign TEXT,
  utm_content  TEXT,
  utm_term     TEXT,
  ref          TEXT,
  referrer     TEXT,
  landing      TEXT,
  form         TEXT,
  country      TEXT
);

CREATE INDEX IF NOT EXISTS waitlist_created_at ON waitlist (created_at);
CREATE INDEX IF NOT EXISTS waitlist_utm_campaign ON waitlist (utm_campaign);
