import { useEffect } from "react";

export default function PaymentStatus({ event }) {
  useEffect(() => {
    if (!event) return;

    if (event.event === "PAID") {
      const audio = new Audio(
        event.sound === "momo"
          ? "/sounds/momo.mp3"
          : "/sounds/paid.mp3"
      );
      audio.play();

      alert(
        `Đã thanh toán ${event.amount.toLocaleString()} đ bằng MoMo`
      );
    }
  }, [event]);

  return null;
}
