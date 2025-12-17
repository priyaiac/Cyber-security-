import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generatePythonProject = async (): Promise<string> => {
  const model = "gemini-2.5-flash";
  const prompt = `
    Act as a cyber security expert and Python instructor.
    Create a complete, single-file Python solution for "Phishing Website Detection Using Machine Learning".
    
    The code must include:
    1. A mock dataset creation (using pandas DataFrame) with URL features like length, having IP, presence of '@', etc.
    2. Data preprocessing (splitting features and targets).
    3. Model training using scikit-learn (RandomForestClassifier).
    4. Model evaluation (accuracy score).
    5. A function \`extract_features(url)\` that mimics the feature extraction logic.
    6. A simple interactive loop or Flask route mock to check a URL.
    
    Add copious comments explaining every step for a beginner student.
    Return ONLY the raw Python code. Do not use markdown backticks.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "# Error generating code.";
  } catch (error) {
    console.error("Gemini Code Gen Error:", error);
    return "# Error generating code. Please check API Key.";
  }
};

export const analyzeUrlSecurity = async (url: string): Promise<AnalysisResult> => {
  const model = "gemini-2.5-flash";
  
  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      isPhishing: { type: Type.BOOLEAN, description: "True if the site appears malicious" },
      confidenceScore: { type: Type.NUMBER, description: "0 to 100 representing confidence in the classification" },
      riskFactors: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of suspicious features found (e.g. 'Suspicious TLD', 'IP address in URL')" 
      },
      safeFactors: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of safe signals (e.g. 'Valid SSL', 'Known domain')"
      },
      technicalAnalysis: { type: Type.STRING, description: "A brief paragraph explaining the ML model's reasoning." }
    },
    required: ["isPhishing", "confidenceScore", "riskFactors", "safeFactors", "technicalAnalysis"]
  };

  const prompt = `
    Analyze the following URL for phishing indicators as if you were a Machine Learning model trained on URL lexical features: "${url}"
    
    Consider features like:
    - URL Length
    - Presence of IP address
    - usage of '@' symbol
    - Number of subdomains
    - Suspicious keywords
    - Top Level Domain (TLD) reputation
    
    Provide a realistic assessment based on heuristics.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      isPhishing: false,
      confidenceScore: 0,
      riskFactors: ["Analysis Failed"],
      safeFactors: [],
      technicalAnalysis: "Could not analyze URL due to API error."
    };
  }
};