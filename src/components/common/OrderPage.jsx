import { useEffect, useState } from "react";
import MenuCart from "./MenuCart";
import PaymentStatus from "./PaymentStatus";
import { payByMomo } from "../../service/paymentService";
import { connectPaymentSocket } from "../../service/websocketService";

export default function OrderPage() {
  const query = new URLSearchParams(window.location.search);

  const tableId = query.get("tableId");
  const token = query.get("token");

  const [cart, setCart] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [paymentEvent, setPaymentEvent] = useState(null);

  useEffect(() => {
    connectPaymentSocket(tableId, setPaymentEvent);
  }, [tableId]);

  const handlePayMomo = async () => {
    try {
      const res = await payByMomo(tableId, token);
      window.location.href = res.payUrl; // redirect MoMo
    } catch (err) {
      alert(err.response?.data?.message || "Payment error");
    }
  };

  return (
    <>
      <MenuCart cart={cart} cartTotal={cartTotal} clearCart={handlePayMomo} />
      <PaymentStatus event={paymentEvent} />
    </>
  );
}
