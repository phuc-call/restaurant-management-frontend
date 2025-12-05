import React from "react";
import { ResponsiveContainer, LineChart, Line } from "recharts";

const StatsCard = ({ title, value, change, icon, sparklineData }) => {
  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body">
        <p className="text-muted small mb-1">{title}</p>

        <div className="d-flex justify-content-between align-items-center">
          <h4 className="fw-bold mb-0">{value}</h4>

          {change ? (
            <span className="text-success d-flex align-items-center">
              {icon}
              <span className="ms-1">{change}</span>
            </span>
          ) : sparklineData ? (
            <div style={{ width: 100, height: 30 }}>
              <ResponsiveContainer>
                <LineChart data={sparklineData}>
                  <Line
                    type="monotone"
                    dataKey="uv"
                    stroke="#0d6efd"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
