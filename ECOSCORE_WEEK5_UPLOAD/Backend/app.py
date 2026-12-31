from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_admin import Admin
from flask_admin.contrib.sqla import ModelView
from scoring import calculate_ecoscore

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///ecoscore.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["SECRET_KEY"] = "ecoscore-dev-secret-key"

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [
                "http://localhost:5173",
                "http://localhost:5174",
                "http://127.0.0.1:5173",
                "http://127.0.0.1:5174",
            ]
        }
    },
)

db = SQLAlchemy(app)

class Product(db.Model):
    __tablename__ = "products"
    product_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    brand = db.Column(db.String(150), nullable=True)
    category = db.Column(db.String(100), nullable=True)
    description = db.Column(db.Text, nullable=True)

    values = db.relationship(
        "ProductIndicatorValue",
        backref="product",
        lazy=True,
        cascade="all, delete-orphan",
    )

    def __str__(self):
        return f"{self.name} ({self.category or 'General'})"

class Indicator(db.Model):
    __tablename__ = "indicators"
    indicator_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    unit = db.Column(db.String(50), nullable=False)
    scoring_direction = db.Column(
        db.String(50), nullable=False, default="lower_is_better"
    )

    values = db.relationship("ProductIndicatorValue", backref="indicator", lazy=True)

    def __str__(self):
        return f"{self.name} ({self.unit})"

class DataSource(db.Model):
    __tablename__ = "data_sources"
    source_id = db.Column(db.Integer, primary_key=True)
    source_name = db.Column(db.String(200), nullable=False)
    url = db.Column(db.String(500), nullable=True)
    retrieval_date = db.Column(db.String(50), nullable=True)

    values = db.relationship("ProductIndicatorValue", backref="source", lazy=True)

    def __str__(self):
        return self.source_name

class ProductIndicatorValue(db.Model):
    __tablename__ = "product_indicator_values"
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(
        db.Integer, db.ForeignKey("products.product_id"), nullable=False
    )
    indicator_id = db.Column(
        db.Integer, db.ForeignKey("indicators.indicator_id"), nullable=False
    )
    source_id = db.Column(
        db.Integer, db.ForeignKey("data_sources.source_id"), nullable=False
    )
    observed_value = db.Column(db.Float, nullable=True)

class ProductAdmin(ModelView):
    column_list = ("product_id", "name", "brand", "category", "description")
    column_searchable_list = ("name", "category", "brand")

class IndicatorAdmin(ModelView):
    column_list = ("indicator_id", "name", "unit", "scoring_direction")
    column_searchable_list = ("name",)

class DataSourceAdmin(ModelView):
    column_list = ("source_id", "source_name", "url", "retrieval_date")
    column_searchable_list = ("source_name",)

class ProductIndicatorValueAdmin(ModelView):
    column_list = ("id", "product", "indicator", "observed_value", "source")
    form_columns = ("product", "indicator", "source", "observed_value")

admin = Admin(app, name="EcoScore Admin")
admin.add_view(ProductAdmin(Product, db.session))
admin.add_view(IndicatorAdmin(Indicator, db.session))
admin.add_view(DataSourceAdmin(DataSource, db.session))
admin.add_view(ProductIndicatorValueAdmin(ProductIndicatorValue, db.session))

def compute_product_scoring(product):
    raw_map = {piv.indicator.name: piv.observed_value for piv in product.values}
    return calculate_ecoscore(raw_map)

@app.route("/api/health/", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "message": "EcoScore Flask backend is running"}), 200

@app.route("/api/products/", methods=["GET"])
def get_products():
    products = Product.query.all()
    result = []
    for p in products:
        result.append(
            {
                "product_id": p.product_id,
                "name": p.name,
                "brand": p.brand,
                "category": p.category,
                "description": p.description,
                "scoring": compute_product_scoring(p),
            }
        )
    return jsonify({"count": len(result), "products": result}), 200

@app.route("/api/products/<int:product_id>/", methods=["GET"])
def get_product_detail(product_id):
    product = Product.query.get(product_id)
    if not product:
        return jsonify({"error": f"Product with ID {product_id} not found"}), 404

    indicators_data = []
    for piv in product.values:
        indicators_data.append(
            {
                "indicator_id": piv.indicator.indicator_id,
                "indicator_name": piv.indicator.name,
                "unit": piv.indicator.unit,
                "scoring_direction": piv.indicator.scoring_direction,
                "observed_value": piv.observed_value,
                "source_name": piv.source.source_name,
                "source_url": piv.source.url,
                "retrieval_date": piv.source.retrieval_date,
            }
        )

    return jsonify(
        {
            "product_id": product.product_id,
            "name": product.name,
            "brand": product.brand,
            "category": product.category,
            "description": product.description,
            "indicators": indicators_data,
            "scoring": compute_product_scoring(product),
        }
    ), 200

@app.route("/api/products/<int:product_id>/score/", methods=["GET"])
def get_product_score(product_id):
    product = Product.query.get(product_id)
    if not product:
        return jsonify({"error": f"Product with ID {product_id} not found"}), 404

    return jsonify(
        {
            "product_id": product.product_id,
            "name": product.name,
            "scoring": compute_product_scoring(product),
        }
    ), 200

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True, port=5000)