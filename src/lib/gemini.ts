import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function parseExamDocument(fileBase64: string, mimeType: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are a professional TOEIC exam parser and translator. Analyze this English exam document (TOEIC Reading).
    
    CRITICAL INSTRUCTIONS:
    1. VERBATIM EXTRACTION: Every question text, option, and passage MUST be extracted 100% exactly as it appears in the PDF.
    2. VIETNAMESE TRANSLATION: For every question, option, passage, and explanation, provide a high-quality Vietnamese translation.
    3. FULL COVERAGE: You must extract all questions found in the document.
    4. PASSAGES: For Part 6 and 7, include the full reading passage associated with the questions.
    5. EXPLANATIONS: Provide a concise, expert explanation in English, and its Vietnamese translation.
    6. FORMAT: Return the data as a valid JSON object matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { data: fileBase64, mimeType } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  part: { type: Type.NUMBER },
                  text: { type: Type.STRING },
                  translatedText: { type: Type.STRING },
                  options: {
                    type: Type.OBJECT,
                    properties: {
                      A: { type: Type.STRING },
                      B: { type: Type.STRING },
                      C: { type: Type.STRING },
                      D: { type: Type.STRING }
                    },
                    required: ["A", "B", "C", "D"]
                  },
                  translatedOptions: {
                    type: Type.OBJECT,
                    properties: {
                      A: { type: Type.STRING },
                      B: { type: Type.STRING },
                      C: { type: Type.STRING },
                      D: { type: Type.STRING }
                    },
                    required: ["A", "B", "C", "D"]
                  },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  translatedExplanation: { type: Type.STRING },
                  category: { type: Type.STRING },
                  passage: { type: Type.STRING },
                  translatedPassage: { type: Type.STRING }
                },
                required: ["id", "part", "text", "translatedText", "options", "translatedOptions", "correctAnswer", "explanation", "translatedExplanation", "category"]
              }
            }
          },
          required: ["title", "questions"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (err) {
    console.error('Error parsing AI response:', err);
    throw new Error('The AI response was not in the expected format. Please try again.');
  }
}

export async function generateFeedback(attemptData: any) {
  const model = "gemini-3-flash-preview";
  const prompt = `
    As an English expert, analyze the following TOEIC test attempt:
    Score: ${attemptData.score}/${attemptData.totalQuestions}
    Time Spent: ${Math.floor(attemptData.timeSpent / 60)}m ${attemptData.timeSpent % 60}s
    
    Provide a concise summary in BOTH English and Vietnamese:
    1. Knowledge areas to improve (Điểm cần cải thiện).
    2. Specific advice for the next test (Lời khuyên cụ thể).
    3. Encouragement based on performance (Lời động viên).
    
    Keep it professional, helpful, and clearly separate the English and Vietnamese sections.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt
  });

  return response.text;
}
