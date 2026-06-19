import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { experience, skills, education } = await req.json();

    const prompt = `
    Predict the career trajectory for a candidate with the following profile:
    - Experience: ${JSON.stringify(experience)}
    - Skills: ${JSON.stringify(skills)}
    - Education: ${JSON.stringify(education)}
    
    Return ONLY valid JSON with:
    - current_level (string, e.g., Junior/Mid/Senior/Lead)
    - predicted_next_role (string)
    - confidence (0-100)
    - predicted_timeline (string, e.g., "1-2 years")
    - skill_gaps_to_bridge (list of strings)
    - recommended_learning_paths (list of strings)
    `;

    try {
      const apiKey = process.env.GEMINI_API_KEY || 'dummy-key-for-local-dev';
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are an expert career counselor. Always return valid JSON." }] },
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
      const prediction = JSON.parse(responseText);
      
      return NextResponse.json(prediction);
    } catch (apiError: any) {
      console.error('Gemini API Error:', apiError);
      return NextResponse.json({ error: apiError.message || 'Failed to communicate with Gemini API' }, { status: 500 });
    }

  } catch (error) {
    console.error('Error predicting career:', error);
    return NextResponse.json({ error: 'Failed to predict career path' }, { status: 500 });
  }
}
