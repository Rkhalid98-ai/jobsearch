-- Visit counts per day and per link, for conversion rate by source (checklist 02, P1: Measure).
-- One row per day for each combination of tags; `visits` is incremented, nothing identifies a person.
-- Missing values are '' rather than NULL so the primary key treats them as equal.
CREATE TABLE IF NOT EXISTS visits (
  day           TEXT    NOT NULL,              -- UTC, YYYY-MM-DD
  utm_source    TEXT    NOT NULL DEFAULT '',
  utm_medium    TEXT    NOT NULL DEFAULT '',
  utm_campaign  TEXT    NOT NULL DEFAULT '',
  utm_content   TEXT    NOT NULL DEFAULT '',
  utm_term      TEXT    NOT NULL DEFAULT '',
  ref           TEXT    NOT NULL DEFAULT '',
  referrer_host TEXT    NOT NULL DEFAULT '',   -- e.g. www.google.com; '' for direct or in-app browsers
  country       TEXT    NOT NULL DEFAULT '',
  visits        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, utm_source, utm_medium, utm_campaign, utm_content, utm_term, ref, referrer_host, country)
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS visits_campaign ON visits (utm_source, utm_medium, utm_campaign);
