import { GoogleGenAI } from "@google/genai";

// Initialize the client
// NOTE: process.env.API_KEY is provided by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Edits an image using Gemini 2.5 Flash Image model.
 * @param base64Image The base64 encoded image string.
 * @param mimeType The mime type of the image (e.g., 'image/png').
 * @param prompt The user instruction for editing.
 * @returns The base64 encoded string of the result image.
 */
export const editImage = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Parse the response to find the image part
    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
            return part.inlineData.data;
          }
        }
      }
    }

    throw new Error("No image data found in the response.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message) {
        throw new Error(`AI generation failed: ${error.message}`);
    }
    throw new Error("Failed to connect to the AI service.");
  }
};