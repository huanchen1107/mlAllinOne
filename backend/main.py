import os
import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any

from playground import run_playground

app = FastAPI(title="Machine Learning Educational Platform API")

# Enable CORS for the frontend (Next.js typically runs on port 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load structured content
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
CONTENT_PATH = os.path.join(CURRENT_DIR, "structured_content.json")

if not os.path.exists(CONTENT_PATH):
    raise FileNotFoundError(f"Missing structured content JSON at {CONTENT_PATH}")

with open(CONTENT_PATH, "r", encoding="utf-8") as f:
    structured_content = json.load(f)

# Quick lookup by algorithm ID
ALGO_MAP = {algo["id"]: algo for algo in structured_content["algorithms"]}

class PlaygroundParams(BaseModel):
    params: Dict[str, Any]

@app.get("/")
def read_root():
    return {
        "message": "Welcome to the Machine Learning Educational Platform API!",
        "status": "online",
        "docs_url": "/docs",
        "endpoints": {
            "algorithms_list": "/api/algorithms",
            "algorithm_detail": "/api/algorithms/{id}"
        }
    }

@app.get("/api/intro")
def get_intro():
    return {"intro": structured_content.get("intro", [])}

@app.get("/api/algorithms")
def list_algorithms():
    # Return light-weight summary of all algorithms
    summary = []
    for algo in structured_content["algorithms"]:
        summary.append({
            "id": algo["id"],
            "name_zh": algo["name_zh"],
            "name_en": algo["name_en"],
            "title": algo["title"],
            "image": algo["image"],
            "short_intro": algo["sections"].get("introduction", "")[:80] + "..."
        })
    return summary

@app.get("/api/algorithms/{algo_id}")
def get_algorithm(algo_id: str):
    if algo_id not in ALGO_MAP:
        raise HTTPException(status_code=404, detail="Algorithm not found")
    return ALGO_MAP[algo_id]

@app.post("/api/playground/{algo_id}/run")
def execute_playground(algo_id: str, payload: PlaygroundParams):
    if algo_id not in ALGO_MAP:
        raise HTTPException(status_code=404, detail="Algorithm not found")
    try:
        result = run_playground(algo_id, payload.params)
        return result
    except Exception as e:
        import traceback
        error_trace = traceback.format_exc()
        print(error_trace)
        raise HTTPException(status_code=500, detail=f"Failed to run model: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
