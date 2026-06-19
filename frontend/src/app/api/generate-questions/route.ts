import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { skills, role, difficulty } = await req.json();

    const prompt = `
    Generate 10 interview questions for a ${role} candidate with the following skills: ${skills.join(', ')}.
    Overall difficulty level requested: ${difficulty}.
    Mix behavioral (STAR format), technical, and situational questions.
    Return ONLY valid JSON with an array named 'questions', where each question has:
    - question_text
    - type (behavioral/technical/situational)
    - difficulty (easy/medium/hard)
    - expected_answer_points (list of key points to look for)
    - time_limit_seconds
    `;

    try {
      const apiKey = process.env.GEMINI_API_KEY || 'dummy-key-for-local-dev';
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are an expert technical interviewer. Always return valid JSON." }] },
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const questions = JSON.parse(text);
      
      return NextResponse.json(questions);
    } catch (apiError) {
      console.log('Falling back to mock data due to API error:', apiError);
      return NextResponse.json({
        questions: [
          {
            question_text: "Describe a challenging problem you solved recently.",
            type: "technical",
            difficulty: "medium",
            expected_answer_points: ["Clear problem statement", "Explanation of approach", "Outcome"],
            time_limit_seconds: 120
          }
        ]
      });
    }

  } catch (error) {
    console.error('Error generating questions:', error);
    return NextResponse.json({ error: 'Failed to generate questions' }, { status: 500 });
  }
}
