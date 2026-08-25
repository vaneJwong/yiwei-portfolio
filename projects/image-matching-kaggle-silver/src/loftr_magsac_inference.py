from __future__ import annotations

"""
Minimal, portfolio-friendly rewrite of the original Kaggle notebook logic.

This file is intentionally organized as a readable script rather than a
competition-only notebook. It documents the pipeline that powered the
silver-medal submission:

1. load a pretrained Kornia LoFTR matcher
2. resize each image so the longest side is 840
3. convert RGB images to grayscale
4. generate correspondences with LoFTR
5. estimate the fundamental matrix with USAC_MAGSAC
6. write submission rows in Kaggle format

The script is not meant to run in this repository as-is because the Kaggle
competition files and model checkpoint are not included here. It exists to make
the competition method legible and portable for portfolio review.
"""

from dataclasses import dataclass
from pathlib import Path
import csv

import cv2
import numpy as np
import torch
import kornia as K
import kornia.feature as KF


@dataclass
class InferenceConfig:
    max_image_side: int = 840
    magsac_threshold: float = 0.157395
    magsac_confidence: float = 0.99997
    magsac_max_iters: int = 247964
    minimum_matches: int = 8


def flatten_matrix(matrix: np.ndarray, num_digits: int = 8) -> str:
    return " ".join(f"{value:.{num_digits}e}" for value in matrix.flatten())


def load_torch_image(path: str | Path, device: torch.device, max_image_side: int) -> torch.Tensor:
    image = cv2.imread(str(path))
    scale = max_image_side / max(image.shape[0], image.shape[1])
    width = int(image.shape[1] * scale)
    height = int(image.shape[0] * scale)
    image = cv2.resize(image, (width, height))
    image = K.image_to_tensor(image, False).float() / 255.0
    image = K.color.bgr_to_rgb(image)
    return image.to(device)


def build_matcher(checkpoint_path: str | Path, device: torch.device) -> KF.LoFTR:
    matcher = KF.LoFTR(pretrained=None)
    state = torch.load(checkpoint_path)["state_dict"]
    matcher.load_state_dict(state)
    return matcher.to(device).eval()


def estimate_fundamental_matrix(
    matcher: KF.LoFTR,
    image_1_path: str | Path,
    image_2_path: str | Path,
    device: torch.device,
    config: InferenceConfig,
) -> np.ndarray:
    image_1 = load_torch_image(image_1_path, device, config.max_image_side)
    image_2 = load_torch_image(image_2_path, device, config.max_image_side)

    input_dict = {
      "image0": K.color.rgb_to_grayscale(image_1),
      "image1": K.color.rgb_to_grayscale(image_2),
    }

    with torch.no_grad():
        correspondences = matcher(input_dict)

    mkpts0 = correspondences["keypoints0"].cpu().numpy()
    mkpts1 = correspondences["keypoints1"].cpu().numpy()

    if len(mkpts0) < config.minimum_matches:
        return np.zeros((3, 3))

    fundamental, _ = cv2.findFundamentalMat(
        mkpts0,
        mkpts1,
        cv2.USAC_MAGSAC,
        config.magsac_threshold,
        config.magsac_confidence,
        config.magsac_max_iters,
    )

    if fundamental is None or fundamental.shape != (3, 3):
        return np.zeros((3, 3))

    return fundamental


def build_submission(
    test_csv_path: str | Path,
    image_root: str | Path,
    checkpoint_path: str | Path,
    output_csv_path: str | Path,
    config: InferenceConfig | None = None,
) -> None:
    config = config or InferenceConfig()
    device = torch.device("cuda")
    matcher = build_matcher(checkpoint_path, device)

    submissions: list[tuple[str, np.ndarray]] = []

    with open(test_csv_path, "r", encoding="utf-8", newline="") as handle:
        reader = csv.reader(handle)
        next(reader)  # header
        for sample_id, batch_id, image_1_id, image_2_id in reader:
            image_1_path = Path(image_root) / batch_id / f"{image_1_id}.png"
            image_2_path = Path(image_root) / batch_id / f"{image_2_id}.png"
            fundamental = estimate_fundamental_matrix(
                matcher,
                image_1_path,
                image_2_path,
                device,
                config,
            )
            submissions.append((sample_id, fundamental))

    with open(output_csv_path, "w", encoding="utf-8", newline="") as handle:
        writer = csv.writer(handle)
        writer.writerow(["sample_id", "fundamental_matrix"])
        for sample_id, matrix in submissions:
            writer.writerow([sample_id, flatten_matrix(matrix)])


if __name__ == "__main__":
    print(
        "This script documents the Kaggle competition pipeline. "
        "To run it, point it at the original competition data and LoFTR checkpoint."
    )
