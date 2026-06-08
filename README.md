# Machine Learning Educational Platform

An interactive, premium educational platform that brings classic machine learning algorithms to life. The project parses structured theoretical guides and provides parameter-adjustable live playgrounds for **10 core machine learning algorithms**.

It features a fast, responsive **FastAPI** backend running scikit-learn models and a beautiful **Next.js** dashboard rendering live results using Recharts.

---

## 🚀 Key Features

* **10 Live Playgrounds**: Interactive parameter tuning for:
  * Regression: *Linear Regression*, *Logistic Regression*
  * Classification & Trees: *Decision Tree*, *Random Forest*, *Support Vector Machine (SVM)*, *K-Nearest Neighbors (KNN)*, *Naive Bayes*
  * Clustering & Projection: *K-Means Clustering*, *Principal Component Analysis (PCA)*
  * Deep Learning: *Neural Networks (MLP Classifier)*
* **Adaptive Visualizations**: Real-time rendering of coordinate data points, fitting regression lines, 2D decision boundary meshes, clustering centers, and neural net loss convergence curves.
* **scikit-learn Code Generator**: Generates clean, copy-pasteable Python code snippets reflecting the active hyperparameter values.
* **Premium Design System**: Glassmorphic dashboard styled with targeted CSS Module transitions, dynamically styled custom scrollbars, and full keyboard accessibility.
* **Dual Theme Scene Support**: Instant, smooth transitioning between Light Mode and Dark Mode via a toggle switch.

---

## 🛠️ Architecture & Tech Stack

```mermaid
graph TD
  User([User Browser]) -->|Next.js App Router| FE[Next.js Frontend]
  FE -->|Requests Simulation / Content| BE[FastAPI Backend]
  BE -->|Trains Models & Coordinates| SK[scikit-learn / numpy]
```

### Frontend
* **Core**: Next.js 14 (App Router) & React 18
* **Styling**: Vanilla CSS Modules (theme variables)
* **Charts**: Recharts (fully customized dynamically via CSS overrides)
* **Icons**: Lucide React

### Backend
* **Core**: FastAPI (Python)
* **Models**: scikit-learn, numpy
* **Server**: uvicorn

---

## 📦 Directory Structure

* `backend/`
  * `main.py`: API entry point and CORS configurations.
  * `playground.py`: Dataset generation, training, and coordinate calculations.
  * `content_parser.py`: Content cleanup and formatting utilities.
  * `requirements.txt`: Python backend dependencies.
* `frontend/`
  * `src/app/page.tsx`: Home dashboard grid.
  * `src/app/algorithm/[id]/page.tsx`: Interactive playground and guide container.
  * `src/components/Sidebar.tsx`: Theme-toggling sidebar drawer.
  * `src/app/globals.css`: Premium style tokens and targeted transitions.

---

## 🏃 Getting Started Locally

### Prerequisites
* Node.js (v18+)
* Python (v3.9+)

### 1. Start the Backend API
Navigate to the root folder and configure the Python server:
```powershell
# Install dependencies
pip install -r backend/requirements.txt

# Start the FastAPI server (runs on port 8000)
python backend/main.py
```

### 2. Start the Next.js Frontend
Open a new terminal window:
```powershell
# Navigate to frontend folder
cd frontend

# Install package dependencies
npm install

# Run the Next.js development server (runs on port 3000)
npm run dev
```

Visit **[http://localhost:3000](http://localhost:3000)** in your browser to start learning!

---

## 🚀 Deployment

### Frontend (Vercel)

- Deploy the `frontend/` directory as the Vercel project root.
- Set `NEXT_PUBLIC_API_BASE_URL` to your hosted FastAPI base URL if you want live API and playground calls.
- If no backend URL is configured, the UI still loads with fallback content, but playground requests will fail.

### Backend

- The FastAPI backend is a separate service.
- It must be deployed independently if you want the full interactive experience.
