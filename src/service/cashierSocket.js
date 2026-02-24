import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let client = null;

export const connectCashierSocket = (onEvent) => {
  client = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("✅ Cashier WS connected");

      client.subscribe("/topic/cashier", (message) => {
        const payload = JSON.parse(message.body);
        /*
          payload = {
            event: "CASH_REQUEST_CREATED" | "CASH_REQUEST_UPDATED",
            data: PaymentDTO
          }
        */
        onEvent(payload);
      });
    },
    onStompError: (frame) => {
      console.error("❌ WS error", frame);
    },
  });

  client.activate();
};

export const disconnectCashierSocket = () => {
  if (client) {
    client.deactivate();
    client = null;
  }
};
