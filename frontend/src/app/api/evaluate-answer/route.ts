import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { question, answer, expected_points } = await req.json();

    const prompt = `
    Evaluate the following candidate answer to the question: "${question}"
    Expected points to cover: ${expected_points.join(', ')}
    Candidate Answer: "${answer}"
    
    Return ONLY valid JSON with:
    - overall_score (0-100)
    - technical_accuracy (0-100)
    - communication_score (0-100)
    - feedback (2-3 sentences)
    - missed_points (list of expected points not covered)
    - sentiment (positive/neutral/negative)
    `;

    try {
      const apiKey = process.env.GEMINI_API_KEY || 'dummy-key-for-local-dev';
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are an expert technical interviewer evaluator. Always return valid JSON." }] },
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
      const evaluation = JSON.parse(responseText);
      
      return NextResponse.json(evaluation);
    } catch (apiError: any) {
      console.error('Gemini API Error:', apiError);
      return NextResponse.json({ error: apiError.message || 'Failed to communicate with Gemini API' }, { status: 500 });
    }

  } catch (error) {
    console.error('Error evaluating answer:', error);
    return NextResponse.json({ error: 'Failed to evaluate answer' }, { status: 500 });
  }
}
