'use client';

import { useState, useEffect } from 'react';
import { ScoreGauge } from '@/components/ui/Gauge';
import { Play, Mic, Square, ChevronRight, Video, User } from 'lucide-react';

export default function InterviewSimulator() {
  const [isStarted, setIsStarted] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answerText, setAnswerText] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [scores, setScores] = useState({ technical: 0, communication: 0, confidence: 0, overall: 0 });
  const [timeLeft, setTimeLeft] = useState(120);

  // Mock fetching questions
  const startInterview = async () => {
    setIsStarted(true);
    // In a real app, we'd fetch from backend here based on candidate profile
    setQuestions([
      {
        question_text: "Can you explain the difference between client-side and server-side rendering in Next.js?",
        difficulty: "medium",
        time_limit_seconds: 120,
        expected_points: ["SEO implications", "Initial load time", "Interactivity"]
      },
      {
        question_text: "Describe a time you had to optimize a slow SQL query. What was your approach?",
        difficulty: "hard",
        time_limit_seconds: 180,
        expected_points: ["EXPLAIN ANALYZE", "Indexes", "N+1 query problem"]
      }
    ]);
  };

  useEffect(() => {
    if (isStarted && !isEvaluating && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, isStarted, isEvaluating]);

  const handleSubmitAnswer = async () => {
    setIsEvaluating(true);
    
    try {
      const response = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: questions[currentQuestionIdx].question_text,
          answer: answerText,
          expected_points: questions[currentQuestionIdx].expected_points
        })
      });

      if (response.ok) {
        const data = await response.json();
        setScores({
          technical: data.technical_accuracy,
          communication: data.communication_score,
          confidence: Math.floor(Math.random() * 20) + 70, // Mock confidence
          overall: data.overall_score
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsEvaluating(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setAnswerText('');
      setScores({ technical: 0, communication: 0, confidence: 0, overall: 0 });
      setTimeLeft(questions[currentQuestionIdx + 1].time_limit_seconds);
    }
  };

  if (!isStarted) {
    return (
      <div className="h-full flex flex-col items-center justify-center">
        <div className="bg-white/5 border border-white/10 p-12 rounded-2xl backdrop-blur-md max-w-lg w-full text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl"></div>
          <Video className="w-16 h-16 text-violet-400 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-white mb-4">Interview Simulator</h1>
          <p className="text-gray-400 mb-8">Ready to begin the AI-driven technical interview? The agent will adapt questions based on your responses.</p>
          <button 
            onClick={startInterview}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(124,58,237,0.5)]"
          >
            <Play className="w-5 h-5 fill-current" /> Start Session
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIdx];

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex justify-between items-center bg-white/5 px-6 py-4 rounded-xl border border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
          <span className="font-medium text-white tracking-wider">LIVE SESSION</span>
        </div>
        <div className="text-xl font-mono text-violet-400 font-bold">
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Left/Center Panel - Interview Content */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          {/* Question Display */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-md relative overflow-hidden min-h-[200px] flex items-center">
            <div className="absolute top-0 right-0 p-4">
              <span className={`text-xs px-2 py-1 rounded uppercase font-bold ${currentQ?.difficulty === 'hard' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {currentQ?.difficulty}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Question {currentQuestionIdx + 1} of {questions.length}</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                {currentQ?.question_text}
              </h2>
            </div>
          </div>

          {/* Answer Input */}
          <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md flex flex-col">
            <textarea
              className="flex-1 bg-black/20 border border-white/10 rounded-lg p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 resize-none"
              placeholder="Type your answer here or use the microphone..."
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              disabled={isEvaluating}
            />
            
            <div className="mt-4 flex justify-between items-center">
              <button className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                <Mic className="w-5 h-5" />
              </button>
              
              {!scores.overall ? (
                <button 
                  onClick={handleSubmitAnswer}
                  disabled={!answerText || isEvaluating}
                  className="bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-700 disabled:text-gray-500 text-white px-6 py-2 rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:shadow-none flex items-center gap-2"
                >
                  {isEvaluating ? (
                    <><div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> Evaluating...</>
                  ) : 'Submit Answer'}
                </button>
              ) : (
                <button 
                  onClick={nextQuestion}
                  className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2 rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(124,58,237,0.4)] flex items-center gap-2"
                >
                  Next Question <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel - Live Telemetry */}
        <div className="bg-black/40 border border-white/5 rounded-xl p-6 flex flex-col gap-8 overflow-y-auto">
          <h3 className="text-lg font-bold text-white uppercase tracking-wider text-center mb-2">Live Analysis</h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-6">
            <ScoreGauge value={scores.overall} label="Overall Score" colorClass="text-violet-500" />
            <ScoreGauge value={scores.technical} label="Technical" colorClass="text-cyan-400" size="sm" />
            <ScoreGauge value={scores.communication} label="Communication" colorClass="text-emerald-400" size="sm" />
            <ScoreGauge value={scores.confidence} label="Confidence" colorClass="text-yellow-400" size="sm" />
          </div>

          {scores.overall > 0 && (
             <div className="mt-auto bg-violet-500/10 p-4 rounded-lg border border-violet-500/20 fade-in-up">
               <p className="text-xs text-violet-300 font-medium mb-1">AI Feedback</p>
               <p className="text-sm text-gray-300">
                 Good understanding of the core concepts. Make sure to touch upon edge cases more explicitly.
               </p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
