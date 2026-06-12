import Groq from "groq-sdk";

interface GroqConfig {
  mainKey: string;
  backupKey: string;
  baseUrl: string;
}

class GroqClient {
  private mainClient: Groq;
  private backupClient: Groq;
  private useMain: boolean = true;

  constructor(config: GroqConfig) {
    this.mainClient = new Groq({
      apiKey: config.mainKey,
      baseURL: config.baseUrl,
    });

    this.backupClient = new Groq({
      apiKey: config.backupKey,
      baseURL: config.baseUrl,
    });
  }

  async chatCompletion(messages: Array<{ role: string; content: string }>, model: string = "llama3-70b-8192") {
    const client = this.useMain ? this.mainClient : this.backupClient;

    try {
      const response = await client.chat.completions.create({
        messages,
        model,
        temperature: 0.7,
        max_tokens: 1024,
      });

      return response.choices[0]?.message?.content || null;
    } catch (error) {
      if (this.useMain) {
        console.warn("Main Groq key failed, switching to backup");
        this.useMain = false;
        return this.chatCompletion(messages, model);
      }
      throw error;
    }
  }

  async analyzeSentiment(text: string): Promise<{ sentiment: string; confidence: number }> {
    const messages = [
      {
        role: "system",
        content: "You are a sentiment analyzer. Analyze the sentiment of the given text and respond with a JSON object containing 'sentiment' (positive, negative, or neutral) and 'confidence' (0-1).",
      },
      {
        role: "user",
        content: text,
      },
    ];

    const response = await this.chatCompletion(messages);
    
    if (!response) {
      return { sentiment: "neutral", confidence: 0.5 };
    }

    try {
      const parsed = JSON.parse(response);
      return parsed;
    } catch {
      return { sentiment: "neutral", confidence: 0.5 };
    }
  }

  async generateInsights(channelData: any): Promise<string> {
    const messages = [
      {
        role: "system",
        content: "You are a YouTube analytics expert. Analyze the provided channel data and generate actionable insights and recommendations for content growth.",
      },
      {
        role: "user",
        content: JSON.stringify(channelData),
      },
    ];

    return await this.chatCompletion(messages) || "Unable to generate insights at this time.";
  }

  async predictViewership(historicalData: any[]): Promise<{ prediction: number; trend: string }> {
    const messages = [
      {
        role: "system",
        content: "You are a data analyst. Predict the next 30 days of viewership based on historical data and provide the trend direction.",
      },
      {
        role: "user",
        content: JSON.stringify(historicalData),
      },
    ];

    const response = await this.chatCompletion(messages);
    
    if (!response) {
      return { prediction: 0, trend: "stable" };
    }

    try {
      const parsed = JSON.parse(response);
      return parsed;
    } catch {
      return { prediction: 0, trend: "stable" };
    }
  }
}

// Singleton instance
let groqClient: GroqClient | null = null;

export function getGroqClient(): GroqClient {
  if (!groqClient) {
    const config: GroqConfig = {
      mainKey: process.env.GROQ_MAIN_API_KEY || "",
      backupKey: process.env.GROQ_BACKUP_API_KEY || "",
      baseUrl: process.env.GROQ_API_BASE_URL || "https://api.groq.com/openai/v1",
    };

    if (!config.mainKey || !config.backupKey) {
      throw new Error("Groq API keys are not configured");
    }

    groqClient = new GroqClient(config);
  }

  return groqClient;
}

export default GroqClient;
