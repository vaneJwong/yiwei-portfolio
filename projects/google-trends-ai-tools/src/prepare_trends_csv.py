from __future__ import annotations

import csv
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path
from statistics import mean


PROJECT_ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = PROJECT_ROOT / "data" / "raw"
PROCESSED_DIR = PROJECT_ROOT / "data" / "processed"
SUMMARY_DIR = PROJECT_ROOT / "outputs" / "summary"


@dataclass
class TrendPoint:
    date: str
    search_term: str
    interest_score: int


def load_single_term_csv(path: Path) -> list[TrendPoint]:
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        fieldnames = reader.fieldnames or []
        if fieldnames != ["Time", "ChatGPT"]:
            raise ValueError(f"Unexpected columns: {fieldnames}")

        rows: list[TrendPoint] = []
        for row in reader:
            rows.append(
                TrendPoint(
                    date=row["Time"],
                    search_term="ChatGPT",
                    interest_score=int(row["ChatGPT"]),
                )
            )
    return rows


def write_processed_csv(path: Path, rows: list[TrendPoint]) -> None:
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["date", "search_term", "interest_score"],
        )
        writer.writeheader()
        for row in rows:
            writer.writerow(
                {
                    "date": row.date,
                    "search_term": row.search_term,
                    "interest_score": row.interest_score,
                }
            )


def build_summary(rows: list[TrendPoint]) -> str:
    scores = [row.interest_score for row in rows]
    peak = max(rows, key=lambda row: row.interest_score)
    trough = min(rows, key=lambda row: row.interest_score)
    start = datetime.strptime(rows[0].date, "%Y-%m-%d").strftime("%b %d, %Y")
    end = datetime.strptime(rows[-1].date, "%Y-%m-%d").strftime("%b %d, %Y")

    return f"""# First Data Intake Summary

## Current file

- Source: Google Trends
- Scope: Worldwide
- Search type: Web Search
- Time window: {start} to {end}
- Search term(s): ChatGPT only

## What this file is useful for

- It gives us a first view of how ChatGPT search interest moved over the past year.
- It lets us validate the data pipeline before we compare multiple AI tools.
- It can be used later as a benchmark series when Claude, Gemini, and Perplexity are added.

## Quick stats

- Number of observations: {len(rows)}
- Average interest score: {mean(scores):.1f}
- Peak interest: {peak.interest_score} on {peak.date}
- Lowest interest: {trough.interest_score} on {trough.date}

## Important limitation

This export only contains one search term. It is enough to start the project structure, but it is not enough to answer the full competitive question yet.

## Next required exports

1. Export `ChatGPT + Claude + Gemini + Perplexity` in one Google Trends comparison.
2. Use `Worldwide`, `Web Search`, and `Past 12 months`.
3. Export a second version for `Past 90 days` to capture more detailed movement.
4. Save those files into `data/raw/` so we can build the final comparative chart.
"""


def main() -> None:
    source = RAW_DIR / "chatgpt-worldwide-12m.csv"
    processed = PROCESSED_DIR / "chatgpt-worldwide-12m-clean.csv"
    summary = SUMMARY_DIR / "first-data-intake.md"

    rows = load_single_term_csv(source)
    write_processed_csv(processed, rows)
    summary.write_text(build_summary(rows), encoding="utf-8")

    print(f"Processed {len(rows)} rows")
    print(f"Wrote {processed}")
    print(f"Wrote {summary}")


if __name__ == "__main__":
    main()
