import OpenAI from 'openai';
import { ExtractionResponse } from './types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function extractChangeOrderDetails(message: string): Promise<ExtractionResponse> {
  const prompt = `
    You are an expert construction auditor. Extract Change Order details from the following message:
    "${message}"
    
    If the message contains a voice transcript or text about extra work, identify:
    - work_description: What exactly is being added?
    - labor_hours: How many extra hours are mentioned?
    - material_costs: How much in materials? (currency amount)
    - total_estimate: If a total is mentioned, provide it.
    
    Return ONLY valid JSON in this format:
    {
      "work_description": "string",
      "labor_hours": number | null,
      "material_costs": number | null,
      "total_estimate": number | null,
      "confidence": number (0.0 to 1.0)
    }
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
  });

  const data = JSON.parse(response.choices[0].message.content || '{}');
  return {
    work_description: data.work_description || 'Unknown work',
    labor_hours: data.labor_hours || undefined,
    material_costs: data.material_costs || undefined,
    total_estimate: data.total_estimate || undefined,
    confidence: data.confidence || 0.5,
  };
}
