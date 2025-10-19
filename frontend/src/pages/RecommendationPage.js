import React, { useState } from "react";

const RecommendationPage = () => {
  const [product, setProduct] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product) return;

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/recommend?product=${encodeURIComponent(
          product
        )}`
      );
      const data = await response.json();
      setRecommendations(data.recommendations || []);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Recommendation</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter a product..."
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          style={{ padding: "8px", width: "300px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", marginLeft: "8px" }}>
          Get Recommendations
        </button>
      </form>

      {recommendations.length > 0 && (
        <div>
          <h3>Recommendations:</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            {recommendations.map((item, idx) => (
              <div
                key={idx}
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                  width: "250px",
                  borderRadius: "8px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "100%", height: "150px", objectFit: "cover" }}
                />
                <h4>{item.title}</h4>
                <p>Price: ${item.price}</p>
                <p>Brand: {item.brand}</p>
                <p>Material: {item.material}</p>
                <p>Color: {item.color}</p>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecommendationPage;
