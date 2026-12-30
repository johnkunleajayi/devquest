from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="DevQuest API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProgressPayload(BaseModel):
    user_id: str
    lesson_id: str
    xp_earned: int

@app.get("/api/health")
def health_check():
    return {"status": "ok", "platform": "DevQuest"}

@app.get("/api/tracks")
def get_tracks():
    return {
        "tracks": [
            {"id": "web", "title": "Web Builder", "stack": ["HTML", "CSS", "JavaScript"], "lessons": 12},
            {"id": "python", "title": "Python Logic", "stack": ["Python"], "lessons": 10},
            {"id": "java", "title": "App Architect", "stack": ["Java"], "lessons": 8},
        ]
    }

@app.get("/api/rewards/{user_id}")
def get_rewards(user_id: str):
    # Placeholder until Neon PostgreSQL is wired up
    return {
        "user_id": user_id,
        "streak_days": 1,
        "total_xp": 0,
        "badges": [
            {"id": "first_line", "title": "First Line of Code", "earned": False},
            {"id": "html_hero", "title": "HTML Explorer", "earned": False},
            {"id": "streak_3", "title": "3-Day Streak", "earned": False},
        ],
    }

@app.post("/api/progress")
def save_progress(payload: ProgressPayload):
    return {
        "saved": True,
        "lesson_id": payload.lesson_id,
        "xp_awarded": payload.xp_earned,
    }
