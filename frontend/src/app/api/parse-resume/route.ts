import { NextResponse } from 'next/server';
// @ts-ignore
import pdfParse from 'pdf-parse';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    let text = '';
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (file.name.endsWith('.pdf')) {
      const data = await pdfParse(buffer);
      text = data.text;
    } else {
      text = buffer.toString('utf-8');
    }

    const prompt = `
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
    ${text}
    `;

    try {
      const apiKey = process.env.GEMINI_API_KEY || 'dummy-key-for-local-dev';
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are an expert AI resume parser. Always return valid JSON." }] },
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
      
      const parsedData = JSON.parse(responseText);
      
      return NextResponse.json({ parsed_data: parsedData });
    } catch (apiError: any) {
      console.error('Gemini API Error:', apiError);
      return NextResponse.json({ error: apiError.message || 'Failed to communicate with Gemini API' }, { status: 500 });
    }

  } catch (error) {
    console.error('Error parsing resume:', error);
    return NextResponse.json({ error: 'Failed to parse resume' }, { status: 500 });
  }
}
