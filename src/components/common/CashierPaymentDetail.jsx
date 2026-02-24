import React, { useEffect, useState } from "react";
import { Card, Spinner, Table } from "react-bootstrap";



import { getPaymentDetail } from "../../service/paymentService";
import {
  connectCashierSocket,
  disconnectCashierSocket,
} from "../../service/cashierSocket";


const CashierPaymentDetail = ({ paymentId, onConfirmPayment }) => {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // LOAD DETAIL
  useEffect(() => {
    if (paymentId == null) return;

    console.log("LOAD PAYMENT DETAIL:", paymentId);

    setLoading(true);
    getPaymentDetail(paymentId)
      .then(res => {
        console.log("DETAIL RESPONSE:", res.data);
        setItems(res.data || []);   // backend trả ARRAY
      })
      .finally(() => setLoading(false));
  }, [paymentId]);

  // REALTIME
  useEffect(() => {
    if (paymentId == null) return;

    connectCashierSocket(({ event, data }) => {
      if (event === "PAYMENT_DETAIL" && data?.paymentId === paymentId) {
        setItems(data.items || []);
      }
    });

    return () => disconnectCashierSocket();
  }, [paymentId]);

  if (paymentId == null) {
    return (
      <Card>
        <Card.Body className="text-center text-muted">
          Chọn một cart để xem chi tiết món
        </Card.Body>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card>
        <Card.Body className="text-center">
          <Spinner />
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Header className="fw-bold">
        Chi tiết món
      </Card.Header>

      <Card.Body className="p-0">
        <Table size="sm" bordered className="mb-0">
          <thead>
            <tr>
              <th>Món</th>
              <th>SL</th>
              <th>Đơn giá</th> 
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id}>
                <td>{i.menuItemName}</td>
                <td>{i.quantity}</td>
                <td>{(i.unitPrice ?? 0).toLocaleString()}</td>
                <td>{(i.subTotal ?? 0).toLocaleString()}</td>

              </tr>
            ))}

            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-muted">
                  Không có món nào
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card.Body>
      {items.length > 0 && (
        <div className="p-3">
          <button
            className="btn btn-success w-100"
            onClick={() => onConfirmPayment(paymentId)}
          >
            Xác nhận thanh toán
          </button>
        </div>
      )}

    </Card>
  );
};


export default CashierPaymentDetail;