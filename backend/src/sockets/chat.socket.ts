import { Server, WebSocket } from "ws";
import http from "http";

let clients: WebSocket[] = [];

export function initWebSocket(server: http.Server) {
  const wss = new Server({ server });

  wss.on("connection", (ws: WebSocket) => {
    console.log("Agent connected via WebSocket");
    clients.push(ws);

    ws.on("close", () => {
      clients = clients.filter((client) => client !== ws);
    });

    ws.send(
      JSON.stringify({
        type: "CONNECTED",
        message: "Agent connected successfully",
      })
    );
  });
}

export function notifyAgents(payload: any) {
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(payload));
    }
  });
}
