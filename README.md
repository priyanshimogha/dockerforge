# 🚀 DockerForge - AI Dockerfile Generator

DockerForge is an AI-powered application that analyzes GitHub repositories and automatically generates production-ready Dockerfiles using Google's Gemini AI.

The system clones a repository, scans its structure, detects the technology stack, generates a Dockerfile, builds a Docker image, and verifies container startup automatically.

---

##  Features

### Repository Analysis

* Clone public GitHub repositories
* Scan project structure
* Detect project type and framework
* Identify package manager
* Detect application entry point

### AI Dockerfile Generation

* Generate Dockerfiles using Gemini AI
* Apply Docker best practices
* Support Node.js projects
* Multi-stage build generation

### Docker Verification

* Build generated Dockerfiles automatically
* Verify image creation
* Run Docker containers
* Validate container startup

### Agentic Workflow

* Repository Analysis
* Dockerfile Generation
* Docker Build
* Container Verification
* Error Detection
* Retry Workflow

---

##  Architecture

```text
User
  │
  ▼
React Frontend
  │
  ▼
Express Backend
  │
  ▼
Agent Orchestrator
  ├── Git Service
  ├── Scanner Service
  ├── AI Service (Gemini)
  └── Docker Service
```

---

##  Tech Stack

### Frontend

* React
* Vite
* Axios

### Backend

* Node.js
* Express.js

### AI

* Google Gemini API

### Containerization

* Docker
* Docker Desktop

---

##  Project Structure

```text
dockerforge/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── agent/
│   │   └── orchestrator.js
│   │
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   │   ├── aiService.js
│   │   ├── dockerService.js
│   │   ├── gitService.js
│   │   └── scannerService.js
│   │
│   ├── temp/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <your-repository-url>
cd dockerforge
```

### Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key_here
```

Start backend:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

## API Endpoint

### Analyze Repository

```http
POST /api/repo/analyze
```

Request:

```json
{
  "repoUrl": "https://github.com/heroku/node-js-getting-started.git"
}
```

---

##  Workflow

```text
GitHub URL
      ↓
Clone Repository
      ↓
Analyze Repository
      ↓
Generate Dockerfile
      ↓
Build Docker Image
      ↓
Verify Build
      ↓
Run Container
      ↓
Verify Container Startup
```

---

## Sample Output

* Repository Type Detection
* Framework Detection
* AI Generated Dockerfile
* Docker Build Status
* Container Verification Status

---

## Future Improvements

* Support for additional languages and frameworks
* Docker Compose generation
* Kubernetes manifest generation
* Advanced framework detection
* Repository health checks
* Deployment recommendations

---

## Author

Priyanshi Mogha

MCA, NIT Kurukshetra

AI Dockerfile Generator Assignment
