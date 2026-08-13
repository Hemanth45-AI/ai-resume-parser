# AI Resume Parser Platform

An intelligent resume parsing and career coaching platform built with Next.js and FastAPI. The system analyzes resumes using Google Generative AI (Gemini), predicts career paths, and generates tailored interview questions to help candidates prepare for their next role.

## Features

- **Resume Parsing:** Upload PDF or text resumes to extract key information including skills, experience, and education.
- **Career Path Prediction:** Get AI-driven insights into potential career paths based on extracted profile data.
- **Interview Preparation:** Generate tailored interview questions based on the candidate's skills, desired role, and difficulty level.
- **Answer Evaluation:** Practice answering questions and receive immediate AI feedback on your performance against expected points.

## Tech Stack

### Frontend
- Next.js 16 (React 19)
- Tailwind CSS v4 & Framer Motion for UI/animations
- Recharts for data visualization
- `pdf-parse` for client-side PDF handling

### Backend
- FastAPI (Python)
- Google Generative AI (Gemini) for LLM tasks
- PostgreSQL with `pgvector` for data storage (via SQLAlchemy)
- Redis for caching and session management
- PyPDF2 for parsing PDF documents

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- Docker & Docker Compose (for PostgreSQL and Redis)
- A Google Gemini API Key

### Installation & Setup

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd ai-resume-parser
   ```

2. **Set up Environment Variables:**
   - Create a `.env` file in the `backend` directory.
   - Add your Gemini API key:
     ```env
     GEMINI_API_KEY=your_gemini_api_key_here
     ```

3. **Start the Database & Redis:**
   Make sure Docker is running, then execute:
   ```bash
   docker-compose up -d
   ```

4. **Run the Application Locally:**
   On Windows, you can simply run the provided batch script which will start both the backend and frontend servers simultaneously:
   ```cmd
   start_servers.bat
   ```

   *Alternatively, to run them manually:*
   - **Backend:**
     ```bash
     cd backend
     pip install -r requirements.txt
     python -m uvicorn main:app --reload
     ```
     The API will be available at `http://localhost:8000`.

   - **Frontend:**
     ```bash
     cd frontend
     npm install
     npm run dev
     ```
     The web app will be available at `http://localhost:3000`.

## API Endpoints Overview

- `POST /parse-resume`: Upload and parse a resume file.
- `POST /generate-questions`: Generate interview questions based on skills and role.
- `POST /evaluate-answer`: Evaluate an interview answer.
- `POST /predict-career`: Predict potential career paths.

## License

This project is licensed under the MIT License.
