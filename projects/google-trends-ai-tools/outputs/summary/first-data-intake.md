# First Data Intake Summary

## Current file

- Source: Google Trends
- Scope: Worldwide
- Search type: Web Search
- Time window: Dec 28, 2025 to Aug 23, 2026
- Search term(s): ChatGPT only

## What this file is useful for

- It gives us a first view of how ChatGPT search interest moved over the past year.
- It lets us validate the data pipeline before we compare multiple AI tools.
- It can be used later as a benchmark series when Claude, Gemini, and Perplexity are added.

## Quick stats

- Number of observations: 35
- Average interest score: 91.1
- Peak interest: 100 on 2026-03-08
- Lowest interest: 70 on 2025-12-28

## Important limitation

This export only contains one search term. It is enough to start the project structure, but it is not enough to answer the full competitive question yet.

## Next required exports

1. Export `ChatGPT + Claude + Gemini + Perplexity` in one Google Trends comparison.
2. Use `Worldwide`, `Web Search`, and `Past 12 months`.
3. Export a second version for `Past 90 days` to capture more detailed movement.
4. Save those files into `data/raw/` so we can build the final comparative chart.
