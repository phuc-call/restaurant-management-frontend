import React from "react";
import StatsCard from "./StatsCard";
import { TrendingUp, Users, DollarSign } from "lucide-react";

const statsData = [
  {
    title: "Total Revenue",
    value: "$24,500",
    change: "+12%",
    icon: <DollarSign size={16} />,
  },
  {
    title: "New Users",
    value: "1,250",
    change: "+5%",
    icon: <Users size={16} />,
  },
  {
    title: "Active Sessions",
    value: "5,000",
    sparklineData: [
      { uv: 4200 },
      { uv: 4350 },
      { uv: 4500 },
      { uv: 4800 },
      { uv: 4650 },
      { uv: 4800 },
      { uv: 5000 },
    ],
  },
  {
    title: "Conversion Rate",
    value: "3.8%",
    change: "+0.5%",
    icon: <TrendingUp size={16} />,
  },
];

const StatsGrid = () => (
  <div className="row g-3 mb-4">
    {statsData.map((item, i) => (
      <div key={i} className="col-12 col-sm-6 col-lg-3">
        <StatsCard {...item} />
      </div>
    ))}
  </div>
);

export default StatsGrid;
