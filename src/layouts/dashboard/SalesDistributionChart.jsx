import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const distributionData = [
  { name: "Product A", value: 45, color: "#0d6efd" },
  { name: "Product B", value: 30, color: "#fd7e14" },
  { name: "Product C", value: 15, color: "#20c997" },
  { name: "Product D", value: 10, color: "#6f42c1" },
];

const SalesDistributionChart = () => (
  <div className="card shadow-sm border-0 h-100">
    <div className="card-body">
      <h5 className="card-title fw-bold mb-3">Sales Distribution</h5>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={distributionData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {distributionData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default SalesDistributionChart;
