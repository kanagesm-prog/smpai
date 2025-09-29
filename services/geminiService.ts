
import { GoogleGenAI, Type, Modality, GenerateContentResponse } from "@google/genai";
import type { Poster } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedData = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

const generatePromptVariations = async (userPrompt: string, count: number): Promise<string[]> => {
  try {
    const model = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
      model: model,
      contents: `Based on the user's request: "${userPrompt}", generate ${count} unique, creative, and distinct prompts for generating social media posters. Each prompt should be a concise instruction for an image generation model. Return the result as a JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prompts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    if (result.prompts && Array.isArray(result.prompts) && result.prompts.length > 0) {
      return result.prompts;
    }
  } catch (error) {
    console.error("Failed to generate prompt variations, falling back to original prompt:", error);
  }
  // Fallback to repeating the original prompt
  return Array(count).fill(userPrompt);
};

export const generatePosters = async (
  prompt: string,
  files: File[],
  count: number,
  onProgress: (message: string) => void
): Promise<Poster[]> => {
  onProgress(`Generating ${count} creative ideas...`);
  const promptVariations = await generatePromptVariations(prompt, count);

  onProgress('Preparing images...');
  const imageParts = await Promise.all(files.map(fileToGenerativePart));

  const generationPromises = promptVariations.map((p, index) => {
    const allParts = [...imageParts, { text: p }];
    return ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: { parts: allParts },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    }).then(response => {
        onProgress(`Generating poster ${index + 1} of ${count}...`);
        return response;
    });
  });

  const results = await Promise.allSettled(generationPromises);

  onProgress('Finalizing posters...');
  const posters: Poster[] = [];
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      const response: GenerateContentResponse = result.value;
      const contentParts = response.candidates?.[0]?.content?.parts || [];
      
      let imageUrl = '';
      let text = `Poster variation ${index + 1}`;

      for (const part of contentParts) {
        if (part.inlineData?.data) {
          imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        } else if (part.text) {
          text = part.text;
        }
      }

      if (imageUrl) {
        posters.push({ id: `poster-${Date.now()}-${index}`, imageUrl, text });
      }
    } else {
      console.error(`Failed to generate poster for prompt: "${promptVariations[index]}"`, result.reason);
    }
  });

  if (posters.length === 0 && results.some(r => r.status === 'rejected')) {
    throw new Error('All poster generation attempts failed. Please check the console for details and try again.');
  }

  return posters;
};
