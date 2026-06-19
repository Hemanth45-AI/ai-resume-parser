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
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are an expert technical interviewer. Always return valid JSON." }] },
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error?.message || 'Gemini API Error');
      }

      let responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      responseText = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
      const questions = JSON.parse(responseText);
      
      return NextResponse.json(questions);
    } catch (apiError: any) {
      console.error('Gemini API Error:', apiError);
      return NextResponse.json({ error: apiError.message || 'Failed to communicate with Gemini API' }, { status: 500 });
    }

  } catch (error) {
    console.error('Error generating questions:', error);
    return NextResponse.json({ error: 'Failed to generate questions' }, { status: 500 });
  }
}
