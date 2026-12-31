# EcoScore — Week 5 Scoring Implementation Plan & Test Cases

## 1. Approved Indicators, Units, Direction & Weights

| Indicator | Unit | Direction | Normal Weight | Missing-Waste Weight | Min–Max Bounds |
| --- | --- | --- | --- | --- | --- |
| Water Use | m3/kg | lower_is_better | 40% | 50% | 0 to 20 m3/kg |
| Energy Use | MJ/kg | lower_is_better | 40% | 50% | 0 to 55.55 MJ/kg |
| Waste Generated | g/kg | lower_is_better | 20% | Skipped (NULL) | 0 to 50 g/kg |

- **Total Weight Check:** `40% + 40% + 20% = 100%` (or `50% + 50% = 100%` when Waste is `NULL`).

## 2. Normalisation Formula (0–100 Scale)
For `lower_is_better`:
`score = (1 - (raw_value - min_val) / (max_val - min_val)) * 100` (clamped between `0` and `100`, rounded to 2 decimal places).

## 3. Missing-Data Rule
- Missing measurements remain `NULL` (`None` in Python) and are never replaced with `0`.
- If only **Waste Generated** is `NULL`, re-weight **Water Use (50%)** and **Energy Use (50%)**.
- If Water Use or Energy Use is missing (or more than one indicator is missing), return `score = None` (`Cannot be scored`).

## 4. Approved A–E Grade Boundaries
- **A:** 80–100
- **B:** 60–79.99
- **C:** 40–59.99
- **D:** 20–39.99
- **E:** 0–19.99

## 5. Expected Test Cases (5 Approved Products)
- **Apple (Fresh, Raw):** Water `1.18` (94.1), Energy `4.82` (91.32), Waste `0` (100.0) -> **94.17 (Grade A)**
- **Pasta / Spaghetti (Dry):** Water `1.85` (90.75), Energy `14.60` (73.72), Waste `20` (60.0) -> **77.79 (Grade B)**
- **Semi-skimmed Milk:** Water `2.45` (87.75), Energy `12.10` (78.22), Waste `32` (36.0) -> **73.59 (Grade B)**
- **Orange Juice (100% pure):** Water `4.90` (75.5), Energy `18.50` (66.7), Waste `35` (30.0) -> **62.88 (Grade B)**
- **Dark Chocolate (70% cocoa):** Water `18.40` (8.0), Energy `52.30` (5.85), Waste `NULL` (50/50 rule) -> **6.92 (Grade E)**

*Note: EcoScore is an estimate based on documented AGRIBALYSE 3.1 data and rules, not an official environmental certification.*