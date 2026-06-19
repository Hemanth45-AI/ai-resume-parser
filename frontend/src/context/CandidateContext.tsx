"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Candidate = {
  id: string;
  name: string;
  role: string;
  score: number;
  stage: "Applied" | "Screened" | "Interviewed" | "Hired";
  skills: string[];
  email: string;
  phone: string;
  work_experience: any[];
  education: any[];
  certifications: string[];
  confidence_scores: Record<string, number>;
  career_stage: string;
  dateAdded: string;
};

type CandidateContextType = {
  candidates: Candidate[];
  addCandidate: (candidate: Omit<Candidate, "id" | "dateAdded">) => void;
  updateCandidateStage: (id: string, stage: Candidate["stage"]) => void;
  deleteCandidate: (id: string) => void;
};

const CandidateContext = createContext<CandidateContextType | undefined>(undefined);

export function CandidateProvider({ children }: { children: React.ReactNode }) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem("talentai_candidates");
    if (stored) {
      try {
        setCandidates(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse stored candidates", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever candidates change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("talentai_candidates", JSON.stringify(candidates));
    }
  }, [candidates, isLoaded]);

  const addCandidate = (candidateData: Omit<Candidate, "id" | "dateAdded">) => {
    const newCandidate: Candidate = {
      ...candidateData,
      id: Math.random().toString(36).substring(2, 9),
      dateAdded: new Date().toISOString(),
    };
    setCandidates((prev) => [newCandidate, ...prev]);
  };

  const updateCandidateStage = (id: string, stage: Candidate["stage"]) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, stage } : c))
    );
  };

  const deleteCandidate = (id: string) => {
    setCandidates((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <CandidateContext.Provider value={{ candidates, addCandidate, updateCandidateStage, deleteCandidate }}>
      {children}
    </CandidateContext.Provider>
  );
}

export function useCandidates() {
  const context = useContext(CandidateContext);
  if (context === undefined) {
    throw new Error("useCandidates must be used within a CandidateProvider");
  }
  return context;
}
