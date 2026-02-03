from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
import os

app = FastAPI()

# Enable CORS for frontend interaction
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For local development
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_FILE = "responses.json"

def load_data():
    if not os.path.exists(DATA_FILE):
        return {"yes_count": 0}
    with open(DATA_FILE, "r") as f:
        return json.load(f)

def save_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f)

@app.post("/yes")
async def record_yes():
    data = load_data()
    data["yes_count"] += 1
    save_data(data)
    return {"message": "Response recorded!", "total_yes": data["yes_count"]}

@app.get("/stats")
async def get_stats():
    return load_data()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
