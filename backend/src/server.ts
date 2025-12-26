import agentRoutes from "./routes/agents";
import adminRoutes from "./routes/admin";
import express from "express";
import cors from "cors";
import http from "http";
import webhookRoutes from "./routes/webhook";
import { initWebSocket } from "./sockets/chat.socket";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", webhookRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/admin", adminRoutes);


app.get("/", (req, res) => {
  res.send("AI Chat Router Backend Running 🚀");
});

const server = http.createServer(app);
initWebSocket(server);

const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
