# promptwars-1

AegisOS: Smart Stadium Management System 🏟️
AegisOS is a dual-platform solution designed to revolutionize the physical event experience at large-scale sporting venues. By leveraging real-time telemetry and WebSocket communication, it bridges the gap between stadium operations and attendee safety.

🚀 Live Demo
Attendee App: https://promptwars-app-735306505382.us-central1.run.app

Command Center (Staff Dashboard): [Your Staff Dashboard URL]

🏗️ System Architecture
The project is architected as a high-performance monorepo deployed on Google Cloud Run, ensuring low latency and high scalability.

1. Central Backend (packages/backend)
Stack: Node.js, Express, Socket.io

Role: The "Brain" of the system. It processes incoming data from attendees and generates simulated telemetry for the stadium heatmap.

Deployment: Containerized via Docker and hosted on Cloud Run.

2. Command Center Dashboard (apps/staff-dashboard)
Stack: Next.js (App Router), TailwindCSS, Framer Motion

Features: * Live Congestion Map: Real-time visualization of gate and concourse traffic.

Incident Response: Instant alerts when security or medical assistance is requested.

Staff Telemetry: Monitoring active deployments across the venue.

3. Attendee Portal (apps/attendee-app)
Stack: Next.js (App Router), Mobile-First UI

Features:

Contextual Wayfinding: Dynamic seat and gate information.

Emergency SOS: One-tap button to notify the Command Center of their exact location.

Live Engagement: Real-time game stats and mobile ordering.

🛠️ Tech Stack & Tooling
Frontend: Next.js 14, TailwindCSS, Framer Motion (for smooth data transitions)

Real-time: Socket.io (WebSockets)

Deployment: Google Cloud Run, Google Artifact Registry

Package Management: NPM Workspaces (Monorepo)
