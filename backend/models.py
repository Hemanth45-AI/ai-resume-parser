import datetime
from sqlalchemy import Column, Integer, String, Float, ForeignKey, JSON, DateTime
from sqlalchemy.orm import relationship
from database import Base

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    full_name = Column(String)
    talent_score = Column(Float, nullable=True)
    career_stage = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    resumes = relationship("Resume", back_populates="candidate")
    skills = relationship("CandidateSkill", back_populates="candidate")
    interview_sessions = relationship("InterviewSession", back_populates="candidate")


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id"))
    file_url = Column(String, nullable=True)
    parsed_data = Column(JSON, nullable=True)
    confidence_scores = Column(JSON, nullable=True)
    parsing_accuracy = Column(Float, nullable=True)

    candidate = relationship("Candidate", back_populates="resumes")


class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    category = Column(String)
    demand_score = Column(Float, nullable=True)
    growth_rate = Column(Float, nullable=True)


class CandidateSkill(Base):
    __tablename__ = "candidate_skills"

    candidate_id = Column(Integer, ForeignKey("candidates.id"), primary_key=True)
    skill_id = Column(Integer, ForeignKey("skills.id"), primary_key=True)
    proficiency_level = Column(String)
    verified = Column(Integer, default=0) # 0 for false, 1 for true

    candidate = relationship("Candidate", back_populates="skills")
    skill = relationship("Skill")


class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id"))
    type = Column(String)
    difficulty = Column(String)
    status = Column(String)
    overall_score = Column(Float, nullable=True)
    started_at = Column(DateTime, default=datetime.datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)

    candidate = relationship("Candidate", back_populates="interview_sessions")
    questions = relationship("InterviewQuestion", back_populates="session")


class InterviewQuestion(Base):
    __tablename__ = "interview_questions"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("interview_sessions.id"))
    question_text = Column(String)
    type = Column(String)
    difficulty = Column(String)
    expected_points = Column(JSON, nullable=True)
    order_number = Column(Integer)

    session = relationship("InterviewSession", back_populates="questions")
    answers = relationship("InterviewAnswer", back_populates="question")


class InterviewAnswer(Base):
    __tablename__ = "interview_answers"

    id = Column(Integer, primary_key=True, index=True)
    question_id = Column(Integer, ForeignKey("interview_questions.id"))
    answer_text = Column(String)
    scores = Column(JSON, nullable=True)
    feedback = Column(String, nullable=True)
    sentiment = Column(String, nullable=True)
    submitted_at = Column(DateTime, default=datetime.datetime.utcnow)

    question = relationship("InterviewQuestion", back_populates="answers")
