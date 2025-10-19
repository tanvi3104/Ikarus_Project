// src/pages/AnalyticsPage.js
import React, { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AnalyticsPage = () => {
  const [productData, setProductData] = useState([]);

  useEffect(() => {
    // Fetch your product data from backend here
    // For now, using mock data
    const mockData = [
      { category: "Sofa", price: 500 },
      { category: "Chair", price: 150 },
      { category: "Table", price: 300 },
      { category: "Bed", price: 700 },
      { category: "Sofa", price: 600 },
      { category: "Chair", price: 200 },
    ];
    setProductData(mockData);
  }, []);

  // Prepare data for Bar chart: Count of products per category
  const categories = [...new Set(productData.map((p) => p.category))];
  const categoryCounts = categories.map(
    (c) => productData.filter((p) => p.category === c).length
  );

  const barData = {
    labels: categories,
    datasets: [
      {
        label: "Number of Products",
        data: categoryCounts,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  // Prepare data for Pie chart: Average price per category
  const pieData = {
    labels: categories,
    datasets: [
      {
        label: "Average Price",
        data: categories.map((c) => {
          const items = productData.filter((p) => p.category === c);
          return items.reduce((sum, item) => sum + item.price, 0) / items.length;
        }),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
        ],
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Analytics</h1>
      <div style={{ maxWidth: "600px", marginBottom: "50px" }}>
        <h3>Number of Products per Category</h3>
        <Bar data={barData} />
      </div>
      <div style={{ maxWidth: "600px" }}>
        <h3>Average Price per Category</h3>
        <Pie data={pieData} />
      </div>
    </div>
  );
};

export default AnalyticsPage;
