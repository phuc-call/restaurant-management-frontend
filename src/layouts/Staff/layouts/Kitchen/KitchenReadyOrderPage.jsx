import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spinner, Badge } from "react-bootstrap";
import { UtensilsCrossed, CheckCircle } from "lucide-react";
import { getOrderDetail } from "../../../../service/kitchenService";

const KitchenReadyOrderPage = () => {
  const { orderId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getOrderDetail(orderId);

      // 👉 CHỈ GIỮ MÓN ĐÃ FINISH
      const finishedItems = res.data.items.filter(
        (i) => i.status === "FINISH"
      );

      setData({
        ...res.data,
        items: finishedItems,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [orderId]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner />
      </div>
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <div className="text-center py-5">
        <CheckCircle size={48} color="#10b981" />
        <h5 className="mt-3">Chưa có món nào hoàn thành</h5>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* HEADER */}
      <div className="mb-4">
        <h4 className="fw-bold">
          Bill {data.billCode}
          <Badge bg="success" className="ms-2">
            READY
          </Badge>
        </h4>
        <p className="text-muted mb-1">Bàn: {data.tableName}</p>
        {data.noteOrder && (
          <p className="text-warning">📝 {data.noteOrder}</p>
        )}
      </div>

      {/* ITEMS */}
      <div className="row g-3">
        {data.items.map((i, idx) => (
          <div key={idx} className="col-12 col-md-6">
            <div
              className="card shadow-sm"
              style={{
                borderLeft: "5px solid #10b981",
              }}
            >
              <div className="card-body d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                  <UtensilsCrossed size={20} />
                  <div>
                    <div className="fw-semibold">{i.menuName}</div>
                    <small className="text-muted">
                      Bàn: {i.nameTable || data.tableName}
                    </small>
                  </div>
                </div>

                <Badge bg="success" className="fs-6">
                  × {i.quantity}
                </Badge>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KitchenReadyOrderPage;
