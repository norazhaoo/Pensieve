
import { GoogleGenAI } from "@google/genai";
import { Language } from "../utils/translations";

const getClient = () => {
  if (!process.env.API_KEY) {
    console.warn("API_KEY not found in environment.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const enhanceMemoryText = async (rawText: string, lang: Language): Promise<string> => {
  const ai = getClient();
  if (!ai) return rawText;

  const promptEn = `Rewrite the following memory to make it sound like a poetic, ancient, and atmospheric recollection found in a Pensieve from Harry Potter. Keep the core meaning but enhance the prose. Make it mystical but readable. \n\nMemory: "${rawText}"`;
  
  const promptZh = `请重写以下这段记忆，使其读起来像是在《哈利波特》冥想盆中提取出的古老、充满魔法氛围的回忆。保留核心含义，但用更有诗意、更有画面感的中文散文风格润色。保持神秘感。\n\n记忆内容：“${rawText}”`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: lang === 'zh' ? promptZh : promptEn,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Fast response needed
      }
    });

    return response.text || rawText;
  } catch (error) {
    console.error("Gemini enhancement failed:", error);
    return rawText;
  }
};
