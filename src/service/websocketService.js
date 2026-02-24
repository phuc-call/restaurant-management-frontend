import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let client = null;

export const connectImportProgress = (onMessage) => {
  client = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      client.subscribe("/topic/import-progress", (message) => {
        onMessage(JSON.parse(message.body));
      });
    },
  });

  client.activate();
};

export const disconnectImportProgress = () => {
  if (client) {
    client.deactivate();
  }
};

export const connectCartRealtime = (tableId, onMessage) => {
  if (!tableId) return;

  client = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      client.subscribe(`/topic/cart/${tableId}`, (message) => {
        onMessage(JSON.parse(message.body));
      });
    },
  });

  client.activate();
};

export const disconnectCartRealtime = () => {
  if (client) {
    client.deactivate();
    client = null;
  }
};

// Thêm vào cuối file
export const connectCashierRealtime = (onMessage) => {
  if (cashierClient?.connected) {
    cashierClient.deactivate();
  }

  cashierClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("✅ Connected to /topic/cashier");
      
      cashierClient.subscribe("/topic/cashier", (message) => {
        const data = JSON.parse(message.body);
        console.log("📩 Cashier received:", data);
        onMessage(data);
      });
    },
  });

  cashierClient.activate();
};

export const disconnectCashierRealtime = () => {
  if (cashierClient) {
    cashierClient.deactivate();
    cashierClient = null;
  }
};

// Thêm biến ở đầu file (sau các import)
let cashierClient = null;

// ===== WORK SHIFT REALTIME =====
// ❌ KHÔNG dùng `client` nữa cho work-shift
let workShiftClient = null;

export const connectWorkShiftRealtime = (onMessage) => {
  if (workShiftClient?.active) return;

  workShiftClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("✅ work-shift socket connected");

      workShiftClient.subscribe("/topic/work-shift", (message) => {
        onMessage(JSON.parse(message.body));
      });
    },
  });

  workShiftClient.activate();
};

export const disconnectWorkShiftRealtime = () => {
  if (workShiftClient) {
    workShiftClient.deactivate();
    workShiftClient = null;
  }
};


// ===== TABLE REALTIME =====
let tableClient = null;

export const connectTableRealtime = (onMessage) => {
  if (tableClient?.active) return;

  tableClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("✅ Table socket connected");

      tableClient.subscribe("/topic/booking", (message) => {
        const payload = JSON.parse(message.body);
        onMessage(payload);
      });
    },
  });

  tableClient.activate();
};

export const disconnectTableRealtime = () => {
  if (tableClient) {
    tableClient.deactivate();
    tableClient = null;
  }
};

// ===== USER REALTIME =====
let userClient = null;

export const connectUserRealtime = (onMessage) => {
  if (userClient?.active) return;

  userClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("✅ User socket connected");

      userClient.subscribe("/topic/users", (message) => {
        onMessage(JSON.parse(message.body));
      });
    },
  });

  userClient.activate();
};

export const disconnectUserRealtime = () => {
  if (userClient) {
    userClient.deactivate();
    userClient = null;
  }
};

let kitchenClient = null;

export const connectKitchenRealtime = (onMessage) => {
  if (kitchenClient?.active) return;

  kitchenClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("✅ Kitchen socket connected");

      kitchenClient.subscribe("/topic/kitchen", (message) => {
        const payload = JSON.parse(message.body);
        onMessage(payload);
      });
    },
  });

  kitchenClient.activate();
};

export const disconnectKitchenRealtime = () => {
  if (kitchenClient) {
    kitchenClient.deactivate();
    kitchenClient = null;
  }
};
