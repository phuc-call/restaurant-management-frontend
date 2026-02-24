import React, { useEffect, useState } from "react";
import { Card, Row, Col, Spinner } from "react-bootstrap";
import { LayoutDashboard } from "lucide-react";
import PageWrapper from "../../components/common/PageWrapper";
import BookingOverviewLineChart from "../../components/common/BookingOverviewLineChart";

import {
  getMyOrdersCount,
  getTableOrderingOverview
} from "../../service/staffOverviewService";

const StaffDashboard = () => {
  const [orderCount, setOrderCount] = useState(0);
  const [orderingTables, setOrderingTables] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getMyOrdersCount(),
      getTableOrderingOverview()
    ])
      .then(([orders, tables]) => {
        setOrderCount(orders);
        setOrderingTables(tables);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageWrapper
      icon={LayoutDashboard}
      title="Staff Dashboard"
      subtitle="Tổng quan hoạt động trong ngày của nhân viên"
    >
      <Row className="g-3 mb-3">
        {/* ORDERS */}
        <Col md={4}>
          <Card className="p-3 shadow-sm border-0 rounded-4">
            <h6 className="text-muted">Hôm nay</h6>
            <div className="fw-bold fs-4 text-primary">
              {loading ? <Spinner size="sm" /> : `${orderCount} Orders`}
            </div>
          </Card>
        </Col>

        {/* TABLE ORDERING */}
        <Col md={4}>
          <Card className="p-3 shadow-sm border-0 rounded-4">
            <h6 className="text-muted">Bàn đang phục vụ</h6>
            <div className="fw-bold fs-4 text-success">
              {loading ? <Spinner size="sm" /> : `${orderingTables} Bàn`}
            </div>
          </Card>
        </Col>

        {/* PLACEHOLDER – BOOKING SẮP TỚI */}
        <Col md={4}>
          <Card className="p-3 shadow-sm border-0 rounded-4">
            <h6 className="text-muted">Booking sắp tới</h6>
            <div className="fw-bold fs-4 text-warning">
              —
            </div>
          </Card>
        </Col>
      </Row>

      {/* BIỂU ĐỒ BOOKING */}
      <Row>
        <Col md={12}>
          <BookingOverviewLineChart />
        </Col>
      </Row>
    </PageWrapper>
  );
};

export default StaffDashboard;
