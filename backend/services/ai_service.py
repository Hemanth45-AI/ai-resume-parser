import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Initialize Gemini client
genai.configure(api_key=os.getenv("GEMINI_API_KEY", "dummy-key-for-local-dev"))

async def parse_resume_text(text: str):
    """
    Uses Gemini to extract structured data from resume text.
    """
    model = genai.GenerativeModel(
        'gemini-1.5-flash',
        system_instruction="You are an expert AI resume parser. Always return valid JSON.",
        generation_config={"response_mime_type": "application/json"}
    )
    prompt = f"""
    Extract the following fields from the resume text below and return ONLY valid JSON:
    - full_name
    - email
    - phone
    - skills (list of strings)
    - work_experience (list of objects with company, title, start_date, end_date, description)
    - education (list of objects with institution, degree, year)
    - certifications (list of strings)
    - confidence_scores (object mapping each field to a confidence percentage 0-100)
    - career_stage (Junior/Mid/Senior/Lead)
    
    Resume Text:
    {text}
    """
    try:
        response = await model.generate_content_async(prompt)
        return json.loads(response.text)
    except Exception as e:
        print(f"Error parsing resume: {e}")
        # Return mock data for local development if API key is invalid
        return {
            "full_name": "Jane Doe",
            "email": "jane@example.com",
            "phone": "555-0192",
            "skills": ["Python", "React", "Node.js", "AWS"],
            "work_experience": [{"company": "Tech Corp", "title": "Software Engineer", "start_date": "2020", "end_date": "Present", "description": "Developed things"}],
            "education": [{"institution": "State University", "degree": "BS Computer Science", "year": "2019"}],
            "certifications": ["AWS Certified Developer"],
            "confidence_scores": {"full_name": 98, "email": 99, "skills": 95},
            "career_stage": "Mid"
        }

async def generate_interview_questions(skills: list, role: str, difficulty: str):
    """
    Generates interview questions based on skills and role.
    """
    model = genai.GenerativeModel(
        'gemini-1.5-flash',
        system_instruction="You are an expert technical interviewer. Always return valid JSON.",
        generation_config={"response_mime_type": "application/json"}
    )
    prompt = f"""
    Generate 10 interview questions for a {role} candidate with the following skills: {', '.join(skills)}.
    Overall difficulty level requested: {difficulty}.
    Mix behavioral (STAR format), technical, and situational questions.
    Return ONLY valid JSON with an array named 'questions', where each question has:
    - question_text
    - type (behavioral/technical/situational)
    - difficulty (easy/medium/hard)
    - expected_answer_points (list of key points to look for)
    - time_limit_seconds
    """
    try:
        response = await model.generate_content_async(prompt)
        return json.loads(response.text)
    except Exception as e:
        print(f"Error generating questions: {e}")
        # Mock data
        return {
            "questions": [
                {
                    "question_text": "Describe a challenging problem you solved using Python.",
                    "type": "technical",
                    "difficulty": "medium",
                    "expected_answer_points": ["Clear problem statement", "Explanation of approach", "Outcome"],
                    "time_limit_seconds": 120
                }
            ]
        }

async def evaluate_interview_answer(question: str, answer: str, expected_points: list):
    """
    Evaluates an answer against expected points.
    """
    model = genai.GenerativeModel(
        'gemini-1.5-flash',
        system_instruction="You are an expert technical interviewer evaluator. Always return valid JSON.",
        generation_config={"response_mime_type": "application/json"}
    )
    prompt = f"""
    Evaluate the following candidate answer to the question: "{question}"
    Expected points to cover: {', '.join(expected_points)}
    Candidate Answer: "{answer}"
    
    Return ONLY valid JSON with:
    - overall_score (0-100)
    - technical_accuracy (0-100)
    - communication_score (0-100)
    - feedback (2-3 sentences)
    - missed_points (list of expected points not covered)
    - sentiment (positive/neutral/negative)
    """
    try:
        response = await model.generate_content_async(prompt)
        return json.loads(response.text)
    except Exception as e:
        print(f"Error evaluating answer: {e}")
        return {
            "overall_score": 85,
            "technical_accuracy": 90,
            "communication_score": 80,
            "feedback": "Good answer but missed a few edge cases.",
            "missed_points": ["Did not mention scalability"],
            "sentiment": "positive"
        }

async def predict_career_path(experience: list, skills: list, education: list):
    """
    Predicts career trajectory.
    """
    model = genai.GenerativeModel(
        'gemini-1.5-flash',
        system_instruction="You are an expert career counselor. Always return valid JSON.",
        generation_config={"response_mime_type": "application/json"}
    )
    prompt = f"""
    Predict the career trajectory for a candidate with the following profile:
    - Experience: {experience}
    - Skills: {skills}
    - Education: {education}
    
    Return ONLY valid JSON with:
    - current_level (string, e.g., Junior/Mid/Senior/Lead)
    - predicted_next_role (string)
    - confidence (0-100)
    - predicted_timeline (string, e.g., "1-2 years")
    - skill_gaps_to_bridge (list of strings)
    - recommended_learning_paths (list of strings)
    """
    try:
        response = await model.generate_content_async(prompt)
        return json.loads(response.text)
    except Exception as e:
        print(f"Error predicting career path: {e}")
        # Mock implementation for brevity, following same pattern
        return {
            "current_level": "Mid-Level Engineer",
            "predicted_next_role": "Senior Engineer",
            "confidence": 78,
            "predicted_timeline": "2 years",
            "skill_gaps_to_bridge": ["System Design", "Cloud Architecture"],
            "recommended_learning_paths": ["AWS Solutions Architect", "Distributed Systems Course"]
        }
