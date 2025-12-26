const socket = new WebSocket("ws://localhost:4000");

socket.onopen = () => {
  console.log("Connected to WebSocket");
};

socket.onmessage = (event) => {
  console.log("Real-time update:", event.data);
};

export default socket;
