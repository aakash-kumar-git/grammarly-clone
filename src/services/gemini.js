import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Gets the configured API key from environment variables or localStorage.
 */
export function getApiKey() {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (envKey && envKey !== 'your_gemini_api_key_here') {
    return envKey;
  }
  return localStorage.getItem('VITE_GEMINI_API_KEY') || '';
}

/**
 * Saves the API key to localStorage.
 */
export function saveApiKey(key) {
  if (key) {
    localStorage.setItem('VITE_GEMINI_API_KEY', key);
  } else {
    localStorage.removeItem('VITE_GEMINI_API_KEY');
  }
}

/**
 * Initializes the Gemini API client.
 */
function getClient() {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('API key is missing. Please configure it in your settings.');
  }
  return new GoogleGenerativeAI(apiKey);
}

/**
 * Analyze text for grammar, spelling, punctuation, and clarity issues.
 * Returns a list of structured issue objects.
 */
export async function checkGrammar(text) {
  if (!text || text.trim().length === 0) {
    return [];
  }

  const ai = getClient();
  // Using gemini-2.5-flash for fast response times and high quality
  const model = ai.getGenerativeModel({ 
    model: 'gemini-2.5-flash',
    generationConfig: {
      responseMimeType: "application/json",
    }
  });

  const prompt = `
You are a highly advanced grammar checker, editor, and proofreader.
Analyze the following text and find all issues including spelling mistakes, grammar errors, punctuation mistakes, and clarity improvements.
Respond ONLY with a valid JSON object. Do not include any markdown styling like \`\`\`json or explanations outside the JSON structure.

The JSON schema must be exactly:
{
  "issues": [
    {
      "original": "the exact word or phrase in the text with the error",
      "replacement": "the suggested correction",
      "explanation": "a brief, polite explanation of why it is incorrect and why the correction is better",
      "type": "spelling" | "grammar" | "punctuation" | "clarity"
    }
  ]
}

If there are no errors or improvements, return:
{
  "issues": []
}

Text to proofread:
"${text.replace(/"/g, '\\"')}"
`;

  try {
    const response = await model.generateContent(prompt);
    const responseText = response.response.text();
    const parsed = JSON.parse(responseText);
    return parsed.issues || [];
  } catch (error) {
    console.error('Failed to check grammar with Gemini API:', error);
    throw new Error(error.message || 'Failed to analyze text. Please verify your API key or try again.');
  }
}

/**
 * Rewrite the provided text in the specified style or tone.
 */
export async function rewriteText(text, mode) {
  if (!text || text.trim().length === 0) {
    return text;
  }

  const ai = getClient();
  const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

  let instruction = '';
  switch (mode) {
    case 'professional':
      instruction = 'Rewrite the text to sound highly professional, polished, and formal, suitable for workplace emails, reports, or business communications. Maintain the original core meaning.';
      break;
    case 'casual':
      instruction = 'Rewrite the text to sound casual, friendly, warm, and conversational, suitable for messages to friends or informal settings. Maintain the original core meaning.';
      break;
    case 'shorten':
      instruction = 'Rewrite the text to be significantly shorter, more concise, and straight to the point. Remove fluff while retaining the primary information.';
      break;
    case 'expand':
      instruction = 'Rewrite the text to expand on the ideas, adding relevant detail, sophistication, and descriptive depth without sounding unnecessarily verbose.';
      break;
    case 'clarity':
      instruction = 'Rewrite the text to maximize clarity, readability, and logical flow. Simplify complex phrasing so it is extremely easy to understand.';
      break;
    case 'punctuation':
      instruction = 'Fix all punctuation, capitalization, and sentence structuring issues. Keep the tone and words exactly the same as the original, only rectifying structural mechanics.';
      break;
    default:
      instruction = 'Polish and refine the text for general improvements.';
  }

  const prompt = `
${instruction}

Original Text:
"${text}"

Provide ONLY the final rewritten text as output. Do not add intros like "Here is the rewritten text:" or any quotation marks around the output unless they were part of the original text.
`;

  try {
    const response = await model.generateContent(prompt);
    return response.response.text().trim();
  } catch (error) {
    console.error(`Failed to rewrite text in style '${mode}':`, error);
    throw new Error(error.message || 'Failed to rewrite text. Please verify your connection or API key.');
  }
}
