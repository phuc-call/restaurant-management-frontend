import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let bookingClient = null;

export const connectBookingSocket = (onMessage) => {
  bookingClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,

    onConnect: () => {
      bookingClient.subscribe("/topic/booking", (message) => {
        onMessage(JSON.parse(message.body));
      });
    },
  });

  bookingClient.activate();
};

export const disconnectBookingSocket = () => {
  if (bookingClient) {
    bookingClient.deactivate();
    bookingClient = null;
  }
};


