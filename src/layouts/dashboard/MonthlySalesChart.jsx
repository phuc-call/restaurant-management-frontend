import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { name: "Jan", North: 400, South: 240, East: 240, West: 480 },
  { name: "Feb", North: 300, South: 139, East: 221, West: 500 },
  { name: "Mar", North: 500, South: 380, East: 250, West: 350 },
  { name: "Apr", North: 600, South: 390, East: 580, West: 480 },
  { name: "May", North: 550, South: 480, East: 480, West: 600 },
  { name: "Jun", North: 700, South: 580, East: 650, West: 500 },
];

const MonthlySalesChart = () => (
  <div className="card shadow-sm border-0 h-100">
    <div className="card-body">
      <h5 className="card-title fw-bold mb-3">Monthly Sales by Region</h5>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="North" fill="#0d6efd" />
            <Bar dataKey="South" fill="#198754" />
            <Bar dataKey="East" fill="#fd7e14" />
            <Bar dataKey="West" fill="#6f42c1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default MonthlySalesChart;
