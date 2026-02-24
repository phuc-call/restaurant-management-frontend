import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import { Card, Spinner } from "react-bootstrap";
import { getStaffBookingOverview } from "../../service/staffOverviewService";

const BookingOverviewLineChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStaffBookingOverview()
      .then((res) => {
        // Convert object → array cho chart
        const chartData = Object.entries(res).map(
          ([status, count]) => ({
            status,
            count
          })
        );

        setData(chartData);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Card className="p-3 shadow-sm border-0 rounded-4 h-100">
      <h6 className="text-muted mb-3">
        Booking theo trạng thái
      </h6>

      {loading ? (
        <div className="text-center py-4">
          <Spinner size="sm" />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#0d6efd"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
};

export default BookingOverviewLineChart;
