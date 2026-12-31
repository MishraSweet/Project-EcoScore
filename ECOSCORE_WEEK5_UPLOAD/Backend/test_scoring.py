from scoring import calculate_ecoscore

SAMPLE_PRODUCTS = [
    ("Apple (Fresh, Raw)", {"Water Use": 1.18, "Energy Use": 4.82, "Waste Generated": 0}, 94.17, "A"),
    ("Pasta / Spaghetti (Dry)", {"Water Use": 1.85, "Energy Use": 14.60, "Waste Generated": 20}, 77.79, "B"),
    ("Semi-skimmed Milk", {"Water Use": 2.45, "Energy Use": 12.10, "Waste Generated": 32}, 73.59, "B"),
    ("Orange Juice (100% pure)", {"Water Use": 4.90, "Energy Use": 18.50, "Waste Generated": 35}, 62.88, "B"),
    ("Dark Chocolate (70% cocoa)", {"Water Use": 18.40, "Energy Use": 52.30, "Waste Generated": None}, 6.92, "E"),
]

print("=== 1. FIVE APPROVED PRODUCTS (PYTHON VS WEEK 2 SHEET) ===")
for name, raw, expected_score, expected_grade in SAMPLE_PRODUCTS:
    res = calculate_ecoscore(raw)
    print(
        f"{name} | Python: {res['final_score']} ({res['grade']}) "
        f"| Expected: {expected_score} ({expected_grade}) "
        f"| Rule: {res['missing_rule_applied']}"
    )

print("\n=== 2. MISSING WATER OR ENERGY (CANNOT BE SCORED) ===")
cannot_score = calculate_ecoscore({"Water Use": None, "Energy Use": 12.0, "Waste Generated": 10})
print(f"can_score={cannot_score['can_score']} | score={cannot_score['final_score']} | reason={cannot_score['reason']}")