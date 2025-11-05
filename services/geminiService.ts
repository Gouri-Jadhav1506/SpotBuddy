import { GoogleGenAI } from "@google/genai";
import { PlaceCategory, Coordinates, GroundingChunk } from '../types';
import { CATEGORIES } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const findNearbyPlaces = async (
  category: PlaceCategory,
  location: Coordinates
): Promise<GroundingChunk[]> => {
  const categoryInfo = CATEGORIES.find(c => c.key === category);
  if (!categoryInfo) {
    throw new Error('Invalid category');
  }

  const prompt = `What good ${categoryInfo.promptTerm} are nearby?`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: location.latitude,
              longitude: location.longitude
            }
          }
        }
      },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    if (groundingChunks && Array.isArray(groundingChunks)) {
      // Filter out any chunks that don't have the expected 'maps' property
      // FIX: Add a type assertion to match the stricter local GroundingChunk type.
      // The filter ensures that `maps`, `maps.uri`, and `maps.title` are present,
      // aligning the data with the local type definition.
      return groundingChunks.filter(chunk => chunk.maps && chunk.maps.uri && chunk.maps.title) as GroundingChunk[];
    }
    
    return [];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to fetch data from Gemini API.");
  }
};
