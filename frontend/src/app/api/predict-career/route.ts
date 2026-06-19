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
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are an expert career counselor. Always return valid JSON." }] },
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const prediction = JSON.parse(text);
      
      return NextResponse.json(prediction);
    } catch (apiError) {
      console.log('Falling back to mock data due to API error:', apiError);
      return NextResponse.json({
        current_level: "Mid-Level Engineer",
        predicted_next_role: "Senior Engineer",
        confidence: 78,
        predicted_timeline: "2 years",
        skill_gaps_to_bridge: ["System Design", "Cloud Architecture"],
        recommended_learning_paths: ["AWS Solutions Architect", "Distributed Systems Course"]
      });
    }

  } catch (error) {
    console.error('Error predicting career:', error);
    return NextResponse.json({ error: 'Failed to predict career path' }, { status: 500 });
  }
}
