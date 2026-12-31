from app import app, db, Product, Indicator, DataSource, ProductIndicatorValue

def import_verified_data():
    with app.app_context():
        # Prevent duplicate imports if script is run more than once
        if Product.query.first():
            print("Data already exists in the database! Skipping duplicate import.")
            return

        # 1. Import Products first
        products_data = [
            {"name": "Apple (Fresh, Raw)", "category": "Fruits"},
            {"name": "Pasta / Spaghetti (Dry)", "category": "Grains"},
            {"name": "Semi-skimmed Milk", "category": "Dairy"},
            {"name": "Orange Juice (100% pure)", "category": "Beverages"},
            {"name": "Dark Chocolate (70% cocoa)", "category": "Sweets"}
        ]
        product_objs = {}
        for p in products_data:
            prod = Product(name=p["name"], category=p["category"])
            db.session.add(prod)
            db.session.flush()
            product_objs[p["name"]] = prod.product_id

        # 2. Import Indicators
        indicators_data = [
            {"name": "Water Use", "unit": "m3/kg", "scoring_direction": "Lower is better"},
            {"name": "Energy Use", "unit": "MJ/kg", "scoring_direction": "Lower is better"},
            {"name": "Waste Generated", "unit": "g/kg", "scoring_direction": "Lower is better"}
        ]
        indicator_objs = {}
        for ind in indicators_data:
            indicator = Indicator(
                name=ind["name"],
                unit=ind["unit"],
                scoring_direction=ind["scoring_direction"]
            )
            db.session.add(indicator)
            db.session.flush()
            indicator_objs[ind["name"]] = indicator.indicator_id

        # 3. Import DataSource
        source = DataSource(
            source_name="AGRIBALYSE 3.1",
            url="https://ademe.fr",
            retrieval_date="30 November 2026"
        )
        db.session.add(source)
        db.session.flush()

        # 4. Import ProductIndicatorValues (preserving NULL for MISSING)
        measurements = [
            # Apple
            ("Apple (Fresh, Raw)", "Water Use", 1.18),
            ("Apple (Fresh, Raw)", "Energy Use", 4.82),
            ("Apple (Fresh, Raw)", "Waste Generated", 0.0),
            # Pasta
            ("Pasta / Spaghetti (Dry)", "Water Use", 1.85),
            ("Pasta / Spaghetti (Dry)", "Energy Use", 14.6),
            ("Pasta / Spaghetti (Dry)", "Waste Generated", 20.0),
            # Milk
            ("Semi-skimmed Milk", "Water Use", 2.45),
            ("Semi-skimmed Milk", "Energy Use", 12.1),
            ("Semi-skimmed Milk", "Waste Generated", 32.0),
            # Orange Juice
            ("Orange Juice (100% pure)", "Water Use", 4.9),
            ("Orange Juice (100% pure)", "Energy Use", 18.5),
            ("Orange Juice (100% pure)", "Waste Generated", 35.0),
            # Dark Chocolate (Waste is MISSING -> None/NULL)
            ("Dark Chocolate (70% cocoa)", "Water Use", 18.4),
            ("Dark Chocolate (70% cocoa)", "Energy Use", 52.3),
            ("Dark Chocolate (70% cocoa)", "Waste Generated", None),
        ]

        for prod_name, ind_name, val in measurements:
            piv = ProductIndicatorValue(
                product_id=product_objs[prod_name],
                indicator_id=indicator_objs[ind_name],
                source_id=source.source_id,
                observed_value=val
            )
            db.session.add(piv)

        db.session.commit()
        print("SUCCESS: 5 verified products, 3 indicators, 1 source, and 15 values imported!")

if __name__ == "__main__":
    import_verified_data()