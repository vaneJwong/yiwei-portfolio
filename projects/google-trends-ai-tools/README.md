# AI Search Trends and Market Interest Analysis

## Project Overview

This project tracks how attention shifts across major AI assistant tools by comparing Google Trends data for:

- ChatGPT
- Claude
- Gemini
- Perplexity

The goal is not to claim exact market share. Instead, the project treats search interest as an early signal of market attention, product momentum, and changing user curiosity.

## Business Question

How has public attention moved between leading AI tools over time, and what does that suggest about:

- competitive momentum
- brand awareness
- release-driven spikes
- regional differences in product attention

## Why This Project Matters

This is a strong portfolio project because it feels current, product-aware, and business-facing. It shows how a simple public dataset can be turned into:

- a market intelligence narrative
- a repeatable analysis workflow
- a portfolio-ready case study

## Data Source

- Google Trends: [https://trends.google.com/trends/](https://trends.google.com/trends/)

Recommended exports:

1. `Worldwide + Past 12 months + Web Search`
2. `Worldwide + Past 90 days + Web Search`
3. Key countries of interest such as `United States`
4. Related queries / related topics screenshots or exports when available

## Core Questions To Answer

1. Which tool leads overall search attention?
2. Which tools show the most volatility?
3. Are there short-term spikes tied to releases or news cycles?
4. Do different countries show different tool preferences?
5. Is attention broadening across the category, or concentrating around one tool?

## Suggested Workflow

### 1. Collect data

- Export comparison trend data for ChatGPT, Claude, Gemini, and Perplexity
- Save raw CSV files in `/data/raw`
- Record the exact filters used for each export

### 2. Clean and organize

- Standardize date fields
- Rename search terms consistently
- Combine multiple exports into one analysis-ready table
- Save cleaned files in `/data/processed`

### 3. Analyze

- Compare longer-term and shorter-term trend windows
- Identify peaks, declines, and crossover points
- Review geography differences
- Check related queries for context behind spikes

### 4. Visualize

Recommended visuals:

- multi-line time series chart
- tool-by-tool share of peak attention
- country comparison bar chart
- event timeline for major launches

### 5. Interpret

Translate chart patterns into business meaning:

- stable leadership vs. event-driven spikes
- local preference vs. global dominance
- curiosity-driven attention vs. sustained relevance

## Repository Structure

```text
google-trends-ai-tools/
├── README.md
├── data/
│   ├── raw/
│   └── processed/
├── notebooks/
├── outputs/
│   ├── charts/
│   └── summary/
└── src/
```

## Deliverables

This project should eventually contain:

- raw trend exports
- cleaned analysis tables
- chart scripts or notebook
- export-ready figures
- final written findings

## Portfolio Summary

For the portfolio site, this project should answer:

- what problem was analyzed
- what data was used
- how the comparison was built
- what the main pattern was
- why the result matters in a business context

## Next Build Steps

Immediate next steps for this repository:

1. Keep the existing `ChatGPT` single-term export as a pipeline test file
2. Export all four search terms together from Google Trends
3. Save the CSVs into `/data/raw`
4. Build the first cleaned comparison table in `/data/processed`
5. Create one main comparison chart
6. Write 3 to 5 concrete findings based on the chart

## Current Progress

- Initial single-term file received: `ChatGPT`, Worldwide, 12 months
- Cleaning script added in `src/prepare_trends_csv.py`
- First processed output will be stored in `data/processed/`
- First intake summary will be stored in `outputs/summary/`

## Resume / Interview Angle

This project is especially useful for interviews because it demonstrates:

- analytical framing
- comfort with messy public data
- ability to turn open-ended questions into a structured case study
- product and market intuition, not just coding
