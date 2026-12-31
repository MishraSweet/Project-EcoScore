INDICATOR_CONFIG = {
    "Water Use": {
        "unit": "m3/kg",
        "direction": "lower_is_better",
        "min": 0.0,
        "max": 20.0,
        "weight": 0.40,
    },
    "Energy Use": {
        "unit": "MJ/kg",
        "direction": "lower_is_better",
        "min": 0.0,
        "max": 55.55,
        "weight": 0.40,
    },
    "Waste Generated": {
        "unit": "g/kg",
        "direction": "lower_is_better",
        "min": 0.0,
        "max": 50.0,
        "weight": 0.20,
    },
}


def normalize_indicator(raw_value, min_val, max_val, direction="lower_is_better"):
    if raw_value is None:
        return None
    ratio = (float(raw_value) - min_val) / (max_val - min_val)
    if direction == "lower_is_better":
        score = (1.0 - ratio) * 100.0
    elif direction == "higher_is_better":
        score = ratio * 100.0
    else:
        raise ValueError(f"Unsupported scoring direction: {direction}")
    return round(max(0.0, min(100.0, score)), 2)


def get_grade(score):
    if score is None:
        return None
    if score >= 80.0:
        return "A"
    if score >= 60.0:
        return "B"
    if score >= 40.0:
        return "C"
    if score >= 20.0:
        return "D"
    return "E"


def calculate_ecoscore(raw_values):
    water_raw = raw_values.get("Water Use")
    energy_raw = raw_values.get("Energy Use")
    waste_raw = raw_values.get("Waste Generated")

    breakdown = {}
    for name, cfg in INDICATOR_CONFIG.items():
        val = raw_values.get(name)
        breakdown[name] = {
            "raw_value": val,
            "unit": cfg["unit"],
            "direction": cfg["direction"],
            "normalized_score": normalize_indicator(
                val, cfg["min"], cfg["max"], cfg["direction"]
            ),
            "applied_weight": 0.0,
        }

    if water_raw is None or energy_raw is None:
        return {
            "can_score": False,
            "reason": "Water Use or Energy Use measurement is missing.",
            "final_score": None,
            "grade": None,
            "missing_rule_applied": "cannot_score",
            "breakdown": breakdown,
            "note": "Estimate based on AGRIBALYSE 3.1 data, not an official certification.",
        }

    if waste_raw is None:
        weights = {"Water Use": 0.50, "Energy Use": 0.50, "Waste Generated": 0.0}
        missing_rule = "50_50_water_energy_split"
    else:
        weights = {k: v["weight"] for k, v in INDICATOR_CONFIG.items()}
        missing_rule = "none"

    total = 0.0
    for name, weight in weights.items():
        breakdown[name]["applied_weight"] = weight
        if weight > 0:
            total += breakdown[name]["normalized_score"] * weight

    final_score = round(total, 2)
    return {
        "can_score": True,
        "reason": None,
        "final_score": final_score,
        "grade": get_grade(final_score),
        "missing_rule_applied": missing_rule,
        "breakdown": breakdown,
        "note": "Estimate based on AGRIBALYSE 3.1 data, not an official certification.",
    }