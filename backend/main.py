from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from datetime import datetime
import uuid

app = FastAPI(
    title="AI Learning Coach API",
    description="AI-powered skill acceleration and career growth platform",
    version="1.0.0"
)

# CORS middleware - allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for demo (replace with database in production)
users_db: Dict[str, dict] = {}
learning_plans_db: Dict[str, list] = {}
performance_db: Dict[str, dict] = {}

# Request/Response Models
class UserAuth(BaseModel):
    email: str
    name: str
    image: Optional[str] = None
    provider: str = "google"

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    image: Optional[str]
    created_at: str
    last_login: str

class SkillGapRequest(BaseModel):
    target_career: str
    current_skills: List[str]
    experience_level: str
    user_id: Optional[str] = None

class SkillGapResponse(BaseModel):
    skill_gaps: List[Dict[str, Any]]
    priority_skills: List[str]
    estimated_timeline: str

class LearningPlanRequest(BaseModel):
    target_career: str
    skill_gaps: List[str]
    daily_hours: int = 2
    user_id: Optional[str] = None

class LearningPlanResponse(BaseModel):
    plan_id: str
    thirty_day_plan: List[Dict[str, Any]]
    weekly_milestones: List[Dict[str, Any]]
    total_hours: int

class MockInterviewRequest(BaseModel):
    role: str
    experience_level: str
    focus_areas: List[str]
    user_id: Optional[str] = None

class MockInterviewResponse(BaseModel):
    questions: List[Dict[str, Any]]
    duration_minutes: int
    difficulty: str

class QuizRequest(BaseModel):
    topic: str
    difficulty: str
    num_questions: int = 5
    user_id: Optional[str] = None

class QuizResponse(BaseModel):
    quiz_id: str
    questions: List[Dict[str, Any]]
    time_limit_minutes: int

class ProgressUpdate(BaseModel):
    user_id: str
    completed_tasks: List[str]
    quiz_scores: List[float]
    practice_hours: float

class PerformanceScore(BaseModel):
    overall_score: float
    skill_proficiency: Dict[str, float]
    learning_velocity: float
    streak_days: int
    achievements: List[str]

# Authentication dependency
async def get_current_user(authorization: Optional[str] = Header(None)):
    """Verify user authentication from token"""
    if not authorization:
        return None
    
    # Extract user ID from token (simplified for demo)
    # In production, verify JWT token properly
    try:
        # For demo, we'll use a simple check
        if authorization.startswith("Bearer "):
            user_id = authorization.replace("Bearer ", "")
            if user_id in users_db:
                return users_db[user_id]
        return None
    except:
        return None

# API Endpoints

@app.get("/")
async def root():
    return {
        "message": "AI Learning Coach API",
        "version": "1.0.0",
        "status": "running",
        "endpoints": [
            "/api/auth/user",
            "/api/skill-gap-analysis",
            "/api/learning-plan",
            "/api/mock-interview",
            "/api/quiz",
            "/api/performance/{user_id}"
        ]
    }

@app.post("/api/auth/user", response_model=UserResponse)
async def create_or_update_user(user: UserAuth):
    """
    Create or update user after Google OAuth login
    """
    # Check if user exists
    existing_user = None
    user_id = None
    
    for uid, u in users_db.items():
        if u["email"] == user.email:
            existing_user = u
            user_id = uid
            break
    
    now = datetime.now().isoformat()
    
    if existing_user:
        # Update last login
        users_db[user_id]["last_login"] = now
        users_db[user_id]["name"] = user.name
        users_db[user_id]["image"] = user.image
    else:
        # Create new user
        user_id = str(uuid.uuid4())
        users_db[user_id] = {
            "id": user_id,
            "email": user.email,
            "name": user.name,
            "image": user.image,
            "provider": user.provider,
            "created_at": now,
            "last_login": now
        }
        # Initialize performance data
        performance_db[user_id] = {
            "overall_score": 0.0,
            "skill_proficiency": {},
            "learning_velocity": 0.0,
            "streak_days": 0,
            "achievements": ["Welcome! Start your learning journey"]
        }
    
    return UserResponse(**users_db[user_id])

@app.get("/api/auth/user/{user_id}", response_model=UserResponse)
async def get_user(user_id: str):
    """
    Get user by ID
    """
    if user_id not in users_db:
        raise HTTPException(status_code=404, detail="User not found")
    return UserResponse(**users_db[user_id])

@app.post("/api/skill-gap-analysis", response_model=SkillGapResponse)
async def analyze_skill_gap(request: SkillGapRequest):
    """
    Analyze skill gaps for target career
    """
    # Store analysis for user if user_id provided
    if request.user_id and request.user_id in users_db:
        users_db[request.user_id]["last_skill_analysis"] = {
            "target_career": request.target_career,
            "current_skills": request.current_skills,
            "timestamp": datetime.now().isoformat()
        }
    
    # AI-powered skill gap analysis
    skill_gaps = [
        {"skill": "Python Programming", "current_level": "Beginner", "target_level": "Advanced", "priority": "High"},
        {"skill": "Machine Learning", "current_level": "None", "target_level": "Intermediate", "priority": "High"},
        {"skill": "Data Analysis", "current_level": "Beginner", "target_level": "Advanced", "priority": "Medium"},
    ]
    
    return SkillGapResponse(
        skill_gaps=skill_gaps,
        priority_skills=["Python Programming", "Machine Learning"],
        estimated_timeline="3-4 months"
    )

@app.post("/api/learning-plan", response_model=LearningPlanResponse)
async def generate_learning_plan(request: LearningPlanRequest):
    """
    Generate personalized 30-day learning plan
    """
    plan_id = str(uuid.uuid4())
    
    thirty_day_plan = []
    for day in range(1, 31):
        thirty_day_plan.append({
            "day": day,
            "title": f"Day {day}: Learning Module",
            "tasks": [
                "Watch tutorial video (30 min)",
                "Complete coding exercise (45 min)",
                "Practice quiz (15 min)"
            ],
            "skill_focus": request.skill_gaps[day % len(request.skill_gaps)] if request.skill_gaps else "General",
            "estimated_hours": request.daily_hours
        })
    
    weekly_milestones = [
        {"week": 1, "milestone": "Foundation Setup", "deliverable": "Complete basics"},
        {"week": 2, "milestone": "Core Concepts", "deliverable": "Build first project"},
        {"week": 3, "milestone": "Advanced Topics", "deliverable": "Complex implementation"},
        {"week": 4, "milestone": "Mastery & Review", "deliverable": "Final assessment"},
    ]
    
    # Store plan for user
    if request.user_id and request.user_id in users_db:
        learning_plans_db[request.user_id] = {
            "plan_id": plan_id,
            "target_career": request.target_career,
            "thirty_day_plan": thirty_day_plan,
            "weekly_milestones": weekly_milestones,
            "created_at": datetime.now().isoformat()
        }
    
    return LearningPlanResponse(
        plan_id=plan_id,
        thirty_day_plan=thirty_day_plan,
        weekly_milestones=weekly_milestones,
        total_hours=request.daily_hours * 30
    )

@app.post("/api/mock-interview", response_model=MockInterviewResponse)
async def generate_mock_interview(request: MockInterviewRequest):
    """
    Generate mock interview questions
    """
    questions = [
        {
            "id": 1,
            "type": "technical",
            "question": f"Explain a challenging project you worked on as a {request.role}",
            "expected_duration": "5 minutes",
            "tips": ["Use STAR method", "Focus on your contribution"]
        },
        {
            "id": 2,
            "type": "behavioral",
            "question": "How do you handle tight deadlines?",
            "expected_duration": "3 minutes",
            "tips": ["Show prioritization skills", "Mention specific tools"]
        },
        {
            "id": 3,
            "type": "technical",
            "question": "What is your approach to learning new technologies?",
            "expected_duration": "4 minutes",
            "tips": ["Mention continuous learning", "Give specific examples"]
        }
    ]
    
    return MockInterviewResponse(
        questions=questions,
        duration_minutes=30,
        difficulty=request.experience_level
    )

@app.post("/api/quiz", response_model=QuizResponse)
async def generate_quiz(request: QuizRequest):
    """
    Generate retention quiz
    """
    quiz_id = str(uuid.uuid4())
    questions = []
    for i in range(request.num_questions):
        questions.append({
            "id": i + 1,
            "question": f"Sample question {i+1} about {request.topic}?",
            "options": ["Option A", "Option B", "Option C", "Option D"],
            "correct_answer": "Option A",
            "explanation": f"This tests your knowledge of {request.topic}"
        })
    
    return QuizResponse(
        quiz_id=quiz_id,
        questions=questions,
        time_limit_minutes=request.num_questions * 2
    )

@app.get("/api/performance/{user_id}", response_model=PerformanceScore)
async def get_performance_score(user_id: str):
    """
    Get user's performance metrics
    """
    if user_id in performance_db:
        return PerformanceScore(**performance_db[user_id])
    
    # Return default if not found
    return PerformanceScore(
        overall_score=0.0,
        skill_proficiency={},
        learning_velocity=0.0,
        streak_days=0,
        achievements=["Welcome! Start your learning journey"]
    )

@app.post("/api/progress/update")
async def update_progress(update: ProgressUpdate):
    """
    Update user progress
    """
    if update.user_id not in users_db:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Update performance data
    if update.user_id not in performance_db:
        performance_db[update.user_id] = {
            "overall_score": 0.0,
            "skill_proficiency": {},
            "learning_velocity": 0.0,
            "streak_days": 0,
            "achievements": []
        }
    
    # Calculate new scores
    avg_quiz = sum(update.quiz_scores) / len(update.quiz_scores) if update.quiz_scores else 0
    
    performance_db[update.user_id].update({
        "overall_score": min(100, avg_quiz * 10),
        "learning_velocity": update.practice_hours / max(1, len(update.completed_tasks)),
        "streak_days": performance_db[update.user_id].get("streak_days", 0) + 1
    })
    
    return {
        "status": "success",
        "message": "Progress updated successfully",
        "updated_fields": {
            "completed_tasks": len(update.completed_tasks),
            "average_quiz_score": avg_quiz,
            "total_practice_hours": update.practice_hours
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
