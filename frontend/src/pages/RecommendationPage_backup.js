import React, { useState } from "react";

function RecommendationPage() {
  const [prompt, setPrompt] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, mock recommendations (we’ll connect to backend later)
    setRecommendations([
      {
        title: "Modern Wooden Chair",
        description: "A sleek and ergonomic wooden chair perfect for your workspace.",
        price: "$120",
        image: "https://via.placeholder.com/150",
      },
      {
        title: "Luxury Sofa Set",
        description: "A comfortable 3-seater sofa with premium fabric finish.",
        price: "$650",
        image: "https://via.placeholder.com/150",
      },
    ]);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>🪑 Product Recommendation Assistant</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Describe what kind of furniture you want..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{ width: "60%", padding: "10px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "10px 20px" }}>Get Recommendations</button>
      </form>

      <div style={{ marginTop: "30px" }}>
        {recommendations.map((item, index) => (
          <div key={index} style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px"
          }}>
            <h3>{item.title}</h3>
            <img src={item.image} alt={item.title} style={{ width: "150px" }} />
            <p>{item.description}</p>
            <strong>{item.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecommendationPage;
