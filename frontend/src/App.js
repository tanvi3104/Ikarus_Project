import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import RecommendationPage from "./pages/RecommendationPage";
import AnalyticsPage from "./pages/AnalyticsPage";


function App() {
  return (
    <Router>
      <div style={{ padding: "10px", marginBottom: "20px" }}>
        <Link to="/recommend" style={{ marginRight: "20px" }}>Recommendation</Link>
        <Link to="/analytics">Analytics</Link>
      </div>

      <Routes>
        <Route path="/recommend" element={<RecommendationPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/" element={<RecommendationPage />} />
      </Routes>
    </Router>
  );
}

export default App;
