from fastapi import FastAPI, Depends, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db
from pydantic import BaseModel
import models
import io
import PyPDF2

# Import AI services
from services.ai_service import (
    parse_resume_text,
    generate_interview_questions,
    evaluate_interview_answer,
    predict_career_path
)

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Resume Parser API")

# Configure CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "AI Resume Parser Backend is running"}

@app.post("/parse-resume")
async def parse_resume(file: UploadFile = File(...), db: Session = Depends(get_db)):
    text = ""
    if file.filename.endswith(".pdf"):
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(await file.read()))
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
    else:
        text = (await file.read()).decode("utf-8")
        
    parsed_data = await parse_resume_text(text)
    
    # Save to DB (mocking candidate creation for now)
    candidate = models.Candidate(
        email=parsed_data.get("email"),
        full_name=parsed_data.get("full_name"),
        career_stage=parsed_data.get("career_stage")
    )
    db.add(candidate)
    db.commit()
    db.refresh(candidate)
    
    resume = models.Resume(
        candidate_id=candidate.id,
        parsed_data=parsed_data,
        confidence_scores=parsed_data.get("confidence_scores", {})
    )
    db.add(resume)
    db.commit()
    
    return {"candidate_id": candidate.id, "parsed_data": parsed_data}

class GenerateQuestionsRequest(BaseModel):
    skills: list[str]
    role: str
    difficulty: str

@app.post("/generate-questions")
async def generate_questions(req: GenerateQuestionsRequest, db: Session = Depends(get_db)):
    questions = await generate_interview_questions(req.skills, req.role, req.difficulty)
    return questions

class EvaluateAnswerRequest(BaseModel):
    question: str
    answer: str
    expected_points: list[str]

@app.post("/evaluate-answer")
async def evaluate_answer(req: EvaluateAnswerRequest, db: Session = Depends(get_db)):
    evaluation = await evaluate_interview_answer(req.question, req.answer, req.expected_points)
    return evaluation

class PredictCareerRequest(BaseModel):
    experience: list
    skills: list[str]
    education: list

@app.post("/predict-career")
async def predict_career(req: PredictCareerRequest, db: Session = Depends(get_db)):
    prediction = await predict_career_path(req.experience, req.skills, req.education)
    return prediction

