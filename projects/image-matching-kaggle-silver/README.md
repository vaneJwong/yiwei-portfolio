# Kaggle Silver Medal: Image Matching Challenge 2022

## Project Overview

This project packages a past Kaggle silver medal result into a portfolio-ready computer vision case study.

The original competition focused on robust image matching across difficult real-world scenes, where viewpoint change, repeated patterns, lighting variation, and weak texture can all degrade performance.

My final competition notebook was built on top of a LoFTR baseline and then improved through pipeline tuning, preprocessing choices, and geometric verification adjustments.

## Competition Context

- Competition: Image Matching Challenge 2022
- Platform: Kaggle
- Outcome: Silver Medal
- Final placement: 40 / 642 teams
- Best notebook score: 0.726
- Project type: multi-stage computer vision pipeline

## Core Task

The challenge is not simple classification. It requires building a pipeline that can:

- detect reliable correspondences between images
- match points across challenging viewpoints
- reject poor correspondences
- estimate a valid fundamental matrix
- support robust geometric reasoning under noisy matching conditions

## Why This Belongs In The Portfolio

This project shows:

- strong technical depth
- experimentation under leaderboard pressure
- full-pipeline engineering, not just isolated modeling
- ability to work on difficult visual reasoning problems

## What I Actually Built

The notebook uses:

- `Kornia LoFTR` with an outdoor checkpoint for dense matching
- grayscale conversion before matching
- image resizing so the longest side is 840 pixels
- `cv2.findFundamentalMat` with `USAC_MAGSAC`
- a small parametric study to improve the final score

## Main Improvement Story

This is not a “train from scratch” project.

The value of the work came from:

1. understanding the baseline quickly
2. getting the full inference pipeline stable
3. tuning geometric verification parameters
4. pushing the final score from a baseline around `0.723` to `0.726`
5. translating a strong notebook submission into a silver-medal finish

## Parametric Study Highlight

From the notebook notes:

- baseline configuration scored about `0.723`
- multiple MAGSAC parameter combinations were tested
- the best documented setting reached `0.726`

This matters because it shows the project was not just “run the model once,” but an actual optimization process.

## Pipeline Summary

```text
image pair
-> resize longest side to 840
-> RGB to grayscale
-> LoFTR correspondence matching
-> extract matched keypoints
-> estimate F with USAC_MAGSAC
-> write submission.csv
```

## What This Project Demonstrates

- ability to adapt a state-of-the-art baseline
- comfort with computer vision tooling in PyTorch / Kornia / OpenCV
- understanding of where geometry filtering improves raw matches
- competition-focused experimentation and tuning discipline

## Suggested Repository Structure

```text
image-matching-kaggle-silver/
├── README.md
├── assets/
│   ├── pipeline-diagram.png
│   ├── qualitative-success.png
│   └── qualitative-failure.png
├── configs/
├── notebooks/
├── src/
└── results/
```

## What Still Needs To Be Added

To make this a fully polished portfolio repository, the next additions should be:

- one pipeline diagram
- one or two visualization examples of matched inliers
- a short explanation of why MAGSAC helped
- a cleaner export of the final notebook logic into reusable scripts
- if available, leaderboard screenshots or result artifacts

## Repository Contents Added

This repository now includes:

- the original Kaggle notebook in `notebooks/`
- a cleaned configuration snapshot in `configs/loftr_magsac_best.json`
- a portfolio-friendly script version of the core inference logic in `src/loftr_magsac_inference.py`

These files are meant to make the project easier to review than a competition notebook alone.

## Honest Positioning

This project should be presented as:

- an optimized LoFTR-based competition pipeline
- not a from-scratch novel architecture
- a strong example of technical adaptation, tuning, and geometric reasoning

That framing is both accurate and strong.
