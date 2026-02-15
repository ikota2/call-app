import { WebSocketServer } from "ws";
import type { SignalingMessage } from "@call/shared-types";

const PORT = Number(process.env.PORT) || 3002;
const wss = new WebSocketServer({ port: PORT });

// userId -> WebSocket
const clients = new Map<string, WebSocket>();

wss.on("connection", (ws) => {
  let userId: string | null = null;

  ws.on("message", (raw) => {
    try {
      const message: SignalingMessage = JSON.parse(raw.toString());

      // Register user on first message
      if (!userId) {
        userId = message.from;
        clients.set(userId, ws as unknown as WebSocket);
        console.log(`✅ User connected: ${userId}`);
      }

      // Forward message to recipient
      const target = clients.get(message.to);
      if (target) {
        target.send(JSON.stringify(message));
      }
    } catch (err) {
      console.error("Invalid message:", err);
    }
  });

  ws.on("close", () => {
    if (userId) {
      clients.delete(userId);
      console.log(`❌ User disconnected: ${userId}`);
    }
  });
});

console.log(`📡 Signaling server running on ws://localhost:${PORT}`);
