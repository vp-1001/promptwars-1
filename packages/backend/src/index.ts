import express from 'express';
import http from 'http';
import { Server, Socket } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow all origins for dev
    methods: ["GET", "POST"]
  }
});

// Mock Data for heatmaps / congestion
let heatmapData = [
  { area: 'Gate A', congestion: 20 },
  { area: 'Gate B', congestion: 80 },
  { area: 'Concourse 1', congestion: 45 },
  { area: 'Concessions C', congestion: 95 }
];

io.on('connection', (socket: Socket) => {
  console.log('Client connected:', socket.id);

  // Send initial data
  socket.emit('heatmap_update', heatmapData);

  // Simulate real-time changes
  const interval = setInterval(() => {
    heatmapData = heatmapData.map(data => ({
      ...data,
      congestion: Math.max(0, Math.min(100, data.congestion + (Math.random() * 20 - 10))) // fluctuate by -10 to +10
    }));
    io.emit('heatmap_update', heatmapData);
  }, 3000);

  // Handle incoming incident reports from attendees or staff
  socket.on('report_incident', (data: any) => {
    console.log('Incident reported:', data);
    // broadcast to staff
    io.emit('new_incident', { id: Date.now(), ...data, timestamp: new Date() });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    clearInterval(interval);
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Smart Stadium Backend running on port ${PORT}`);
});
