import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { useNavigate } from "react-router-dom";
import { getBookingStatusSummary } from "../../service/activityLogService";

const STATUS_COLORS = {
  PENDING: "#ffc107",
  CONFIRMED: "#0d6efd",
  CHECKED_IN: "#20c997",
  COMPLETED: "#198754",
  CANCELLED: "#dc3545",
  NO_SHOW: "#6c757d",
};

const TableBookingStatusChart = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getBookingStatusSummary();
    setData(
      res.map((item) => ({
        name: item.bookingStatus,
        value: item.total,
        color: STATUS_COLORS[item.bookingStatus] || "#999",
      }))
    );
  };

  return (
    <div
      className="card shadow-sm border-0 h-100"
      style={{ cursor: "pointer" }}
      onClick={() =>
        navigate("/admin/activity/bookings", {
          state: { entityType: "BOOKING" },
        })
      }
    >
      <div className="card-body">
        <h5 className="card-title fw-bold mb-3">
          Số lương khách đặt bàn và trạng thái
        </h5>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" outerRadius={100}>
                {data.map((entry, i) => (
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
};

export default TableBookingStatusChart;
