import React, { useEffect, useState } from "react";
import socket from "../services/socket";

const AgentDashboard: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    socket.onmessage = (event) => {
      setLogs((prev) => [...prev, event.data]);
    };
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Agent Dashboard</h2>
      <p>Real-time messages from backend:</p>

      {logs.length === 0 && <p>No messages yet</p>}

      <ul>
        {logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </div>
  );
};

export default AgentDashboard;
