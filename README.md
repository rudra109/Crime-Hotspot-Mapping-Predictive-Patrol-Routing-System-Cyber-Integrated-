# Crime Hotspot Mapping & Predictive Patrol Routing System

An enterprise-grade, cyber-integrated system designed for law enforcement agencies to map crime hotspots, analyze historical data, and predict optimal patrol routes. This application features real-time incident tracking, machine learning-powered forecasting, and specialized modules for tactical planning and drone control.

## 🌟 Key Features

*   **Real-Time Crime Ingestion & Retrieval:** Live incident updates via WebSockets and real-time dashboard sync.
*   **Patrol Route Optimization:** Machine learning and OR-Tools powered routing for maximum patrol efficiency.
*   **Live Analytics & Summary Stats:** Interactive charts and statistics for intelligence-led policing.
*   **Map-Based Command View:** Surveillance heatmaps and dynamic command center visualization.
*   **Mobile Officer Workflow:** A dedicated interface for field officers to receive routes, report incidents, and communicate.
*   **Machine Learning Forecasting:** Temporal forecasting and anomaly detection using Python, Scikit-learn, and Prophet.
*   **Cyber & Tactical Modules:** Integrated tools for secure communications, drone control, and tactical planning.
*   **Audit Logging:** Comprehensive tracking of system actions and data access.

## 🏗️ Architecture & Tech Stack

This project uses a modern microservices architecture orchestrated with Docker Compose:

### **Frontend (Command Center & Mobile App)**
*   React 19, Vite
*   Tailwind CSS 4
*   Framer Motion (Animations)
*   Recharts (Data Visualization)
*   Socket.io-client (Real-time events)

### **Backend (API & Event Streaming)**
*   Node.js, Express
*   PostgreSQL with PostGIS (Geospatial data)
*   Redis (Caching & Queueing)
*   Apache Kafka (Event Streaming)
*   TypeORM, Bull, Socket.io

### **ML Engine (Forecasting & Routing)**
*   Python, FastAPI
*   Scikit-learn, Prophet, Statsmodels
*   OR-Tools (Route optimization)
*   GeoPandas

## 🚀 Getting Started

### Prerequisites
*   Docker and Docker Compose
*   Node.js (for local development)
*   Python 3.9+ (for local ML Engine development)

### Running with Docker (Recommended)
The easiest way to start the entire stack (Postgres, Redis, Kafka, Backend, Frontend, and ML Engine) is via Docker Compose:

```bash
docker-compose up --build
```

*   **Frontend:** `http://localhost:3000`
*   **Backend API:** `http://localhost:8001`
*   **ML Engine API:** `http://localhost:8000`

### Running Locally (Without Docker)
If you prefer to run the services individually for development:

1.  **Frontend:**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

2.  **Backend:**
    *Ensure you have local instances of Postgres, Redis, Zookeeper, and Kafka running.*
    ```bash
    cd backend
    npm install
    npm run dev
    ```

3.  **ML Engine:**
    ```bash
    cd ml-engine
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8000
    ```

## 🛡️ License

This project is proprietary and confidential.
