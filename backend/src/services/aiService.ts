import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

export interface ParsedExpense {
  amount: number | null;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  error?: string;
}

const SYSTEM_PROMPT = `You are an expense parser. Extract expense information from natural language input.

RULES:
1. Extract the amount as a number (no currency symbols)
2. Default currency is INR unless explicitly mentioned (USD, EUR, etc.)
3. Categorize into EXACTLY one of these categories:
   - Food & Dining (restaurants, cafes, food delivery, groceries)
   - Transport (uber, ola, taxi, fuel, parking, metro)
   - Shopping (clothes, electronics, amazon, flipkart)
   - Entertainment (movies, netflix, spotify, games)
   - Bills & Utilities (electricity, water, internet, phone)
   - Health (medicine, doctor, gym, pharmacy)
   - Travel (flights, hotels, trips)
   - Other (anything that doesn't fit above)
4. Description should be a clean summary (not the raw input)
5. Merchant is the company/store name if mentioned, null otherwise

RESPOND ONLY WITH VALID JSON, no other text:
{
  "amount": <number>,
  "currency": "<string>",
  "category": "<string>",
  "description": "<string>",
  "merchant": "<string or null>"
}

If the input is invalid or you cannot extract an amount, respond:
{
  "error": "Could not parse expense. Please include an amount.",
  "amount": null
}`;

export async function parseExpense(text: string): Promise<ParsedExpense> {
  if (!text || text.trim().length === 0) {
    return {
      amount: null,
      currency: 'INR',
      category: 'Other',
      description: '',
      merchant: null,
      error: 'Could not parse expense. Please include an amount.',
    };
  }

  try {
    const apiKey = process.env.AI_API_KEY;
    const provider = process.env.AI_API_PROVIDER || 'groq';

    if (!apiKey) {
      throw new Error('AI_API_KEY is not set in environment variables');
    }

    let response;

    if (provider === 'groq') {
      response = await callGroqAPI(text, apiKey);
    } else if (provider === 'openai') {
      response = await callOpenAIAPI(text, apiKey);
    } else {
      throw new Error(`Unsupported AI provider: ${provider}`);
    }

    return response;
  } catch (error: any) {
    console.error('AI parsing error:', error.message);
    if (error.response) {
      console.error('Groq API error response:', error.response.data);
      console.error('Groq API status:', error.response.status);
      console.error('Groq API headers:', error.response.headers);
    } else if (error.request) {
      console.error('No response received from Groq API:', error.request);
    } else {
      console.error('Error setting up Groq API request:', error.message);
    }
    return {
      amount: null,
      currency: 'INR',
      category: 'Other',
      description: '',
      merchant: null,
      error: 'Could not parse expense. Please try again.',
    };
  }
}

async function callGroqAPI(text: string, apiKey: string): Promise<ParsedExpense> {
  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'openai/gpt-oss-120b',
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: text,
          },
        ],
        temperature: 0.3,
        max_tokens: 200,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      }
    );

    const content = response.data.choices[0].message.content.trim();
    const parsed = JSON.parse(content);

    // Ensure defaults for missing fields
    return {
      amount: parsed.error ? null : (parsed.amount || null),
      currency: parsed.currency || 'INR',
      category: parsed.category || 'Other',
      description: parsed.description || '',
      merchant: parsed.merchant || null,
      error: parsed.error,
    };
  } catch (error: any) {
    console.error('callGroqAPI error:', error.message);
    if (error.response) {
      console.error('Groq API error response:', error.response.data);
      console.error('Groq API status:', error.response.status);
      console.error('Groq API headers:', error.response.headers);
    } else if (error.request) {
      console.error('No response received from Groq API:', error.request);
    } else {
      console.error('Error setting up Groq API request:', error.message);
    }
    throw error;
  }
}

async function callOpenAIAPI(text: string, apiKey: string): Promise<ParsedExpense> {
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      temperature: 0.3,
      max_tokens: 200,
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    }
  );

  const content = response.data.choices[0].message.content.trim();
  const parsed = JSON.parse(content);

  return {
    amount: parsed.error ? null : (parsed.amount || null),
    currency: parsed.currency || 'INR',
    category: parsed.category || 'Other',
    description: parsed.description || '',
    merchant: parsed.merchant || null,
    error: parsed.error,
  };
}
