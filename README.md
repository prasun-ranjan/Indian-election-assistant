# Indian Election Assistant

An interactive, educational full-stack web application designed to help citizens understand the Indian election system, processes, timelines, and key terminology.

## 🌟 Features
- **Interactive Timeline**: Step-by-step visual guide outlining the 7 major phases of the Indian election process (from Delimitation to Government Formation).
- **Knowledge Flashcards**: Interactive 3D flip-cards explaining crucial terminology like EVM, VVPAT, Model Code of Conduct, and the Election Commission of India (ECI).
- **Interactive Quizzes**: Test your knowledge with a built-in multiple-choice quiz system featuring immediate feedback and dynamic scoring.

## 🏗️ Architecture

This project is built as a lightweight, full-stack application. It uses a custom Node.js backend to serve data via REST API endpoints to a vanilla HTML/CSS/JS frontend.

```mermaid
graph TD
    subgraph Frontend [Client Browser]
        UI[User Interface: index.html & style.css]
        JS[Application Logic: app.js]
        UI <--> JS
    end

    subgraph Backend [Node.js Server]
        Server[HTTP Server: server.js]
        DB[(JSON Data Store: data.json)]
        
        Server -->|Reads| DB
    end

    JS -->|GET /api/timeline| Server
    JS -->|GET /api/flashcards| Server
    JS -->|GET /api/quiz| Server
    
    style Frontend fill:#f0f4f8,stroke:#138808,stroke-width:2px
    style Backend fill:#fff3e0,stroke:#FF9933,stroke-width:2px
    style DB fill:#e2e8f0,stroke:#2d3748
```

## 🛠️ Technology Stack
- **Frontend**: Vanilla HTML5, CSS3 (Modern Variables & Glassmorphism), and JavaScript.
- **Backend**: Node.js (Built-in HTTP module, no heavy frameworks required).
- **Database**: Flat-file JSON structure for ultra-fast, lightweight data retrieval.

## 🚀 Running Locally

1. Make sure you have [Node.js](https://nodejs.org/) installed on your computer.
2. Clone or download this repository.
3. Open your terminal and navigate to the project directory:
   ```bash
   cd Indian-election-assistant
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```
5. Open your web browser and go to `http://localhost:3000`.

## ☁️ Deployment (Google Cloud Run)

This application is ready to be deployed to Google Cloud Run. Ensure you have the `gcloud` CLI installed.

1. Authenticate your account:
   ```bash
   gcloud auth login
   ```
2. Set your Cloud Project ID:
   ```bash
   gcloud config set project [YOUR-PROJECT-ID]
   ```
3. Deploy directly from the source code:
   ```bash
   gcloud run deploy election-assistant --source . --region us-central1 --allow-unauthenticated
   ```
