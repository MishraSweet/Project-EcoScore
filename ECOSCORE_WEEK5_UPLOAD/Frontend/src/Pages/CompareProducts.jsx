import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const API_BASE = "http://127.0.0.1:5000";
const INDICATORS = [
  { key: "Water Use", label: "Water Use (m3/kg)" },
  { key: "Energy Use", label: "Energy Use (MJ/kg)" },
  { key: "Waste Generated", label: "Waste Generated (g/kg)" },
];

function CompareProducts() {
  const [products, setProducts] = useState([]);
  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const [firstDetail, setFirstDetail] = useState(null);
  const [secondDetail, setSecondDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/api/products/`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then((data) => {
        const list = data.products || [];
        setProducts(list);
        if (list.length >= 1) setFirstId(String(list[0].product_id));
        if (list.length >= 2) setSecondId(String(list[1].product_id));
        setLoading(false);
      })
      .catch(() => {
        setError("Backend server is not running on http://127.0.0.1:5000.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!firstId) return;
    fetch(`${API_BASE}/api/products/${firstId}/`)
      .then((res) => res.json())
      .then((data) => setFirstDetail(data))
      .catch(() => setFirstDetail(null));
  }, [firstId]);

  useEffect(() => {
    if (!secondId) return;
    fetch(`${API_BASE}/api/products/${secondId}/`)
      .then((res) => res.json())
      .then((data) => setSecondDetail(data))
      .catch(() => setSecondDetail(null));
  }, [secondId]);

  const formatRaw = (detail, key) => {
    const item = detail?.scoring?.breakdown?.[key];
    if (!item || item.raw_value === null || item.raw_value === undefined) {
      return "MISSING (NULL)";
    }
    return `${item.raw_value} ${item.unit}`;
  };

  const getNormalized = (detail, key) => {
    const val = detail?.scoring?.breakdown?.[key]?.normalized_score;
    return val === null || val === undefined ? null : val;
  };

  if (loading) return <p style={{ padding: "24px" }}>Loading products...</p>;
  if (error) return <p style={{ padding: "24px", color: "#b91c1c" }}>{error}</p>;

  const chartData =
    firstDetail && secondDetail
      ? {
          labels: INDICATORS.map((i) => i.label),
          datasets: [
            {
              label: `${firstDetail.name} (Normalized 0-100)`,
              data: INDICATORS.map((i) => getNormalized(firstDetail, i.key)),
              backgroundColor: "#1b4332",
            },
            {
              label: `${secondDetail.name} (Normalized 0-100)`,
              data: INDICATORS.map((i) => getNormalized(secondDetail, i.key)),
              backgroundColor: "#52b788",
            },
          ],
        }
      : null;

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Normalized Indicator Scores (0-100, Higher Score = Lower Impact)",
      },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const detail = ctx.datasetIndex === 0 ? firstDetail : secondDetail;
            const ind = INDICATORS[ctx.dataIndex];
            const scoreText =
              ctx.raw === null || ctx.raw === undefined ? "MISSING" : `${ctx.raw}/100`;
            return `${detail.name}: ${scoreText} | Raw: ${formatRaw(detail, ind.key)}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: "Normalized Score (0-100)",
        },
      },
    },
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ color: "#1b4332", marginBottom: "8px" }}>
        Compare Two Products
      </h2>
      <p style={{ color: "#475569", fontSize: "14px", marginBottom: "20px" }}>
        Select two products to compare their estimated EcoScore, grade, and
        indicators side by side. EcoScore is an estimate based on AGRIBALYSE 3.1
        data, not an official environmental certification.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "6px" }}>
            Product 1
          </label>
          <select
            value={firstId}
            onChange={(e) => setFirstId(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          >
            {products.map((p) => (
              <option key={p.product_id} value={p.product_id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "6px" }}>
            Product 2
          </label>
          <select
            value={secondId}
            onChange={(e) => setSecondId(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          >
            {products.map((p) => (
              <option key={p.product_id} value={p.product_id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {firstDetail && secondDetail && (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            {[firstDetail, secondDetail].map((item) => (
              <div
                key={item.product_id}
                style={{
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  padding: "16px",
                  backgroundColor: "#f8fafc",
                }}
              >
                <h3 style={{ margin: "0 0 8px 0", color: "#1b4332" }}>
                  {item.name}
                </h3>
                <p style={{ margin: "0 0 12px 0", fontWeight: "bold" }}>
                  {item.scoring?.can_score
                    ? `EcoScore: ${item.scoring.final_score} / 100 (Grade ${item.scoring.grade})`
                    : `Cannot be scored (${item.scoring?.reason})`}
                </p>
                <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "14px" }}>
                  {INDICATORS.map((ind) => (
                    <li key={ind.key} style={{ marginBottom: "6px" }}>
                      <strong>{ind.key}:</strong> {formatRaw(item, ind.key)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              border: "1px solid #cbd5e1",
              borderRadius: "8px",
              padding: "16px",
              backgroundColor: "#ffffff",
            }}
          >
            <Bar data={chartData} options={chartOptions} />
            <p style={{ fontSize: "12px", color: "#64748b", marginTop: "8px" }}>
              Chart plots normalized 0-100 indicator scores so different raw units
              (m3/kg, MJ/kg, g/kg) are not mixed on one raw scale. Hover any bar
              to inspect exact raw values and units.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default CompareProducts;