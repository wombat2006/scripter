import axios, { AxiosInstance } from 'axios';

export interface WallBounceRequest {
  query: string;
  mode?: 'parallel' | 'serial';
  depth?: number;
  includeThinking?: boolean;
}

export interface WallBounceResponse {
  script: string;
  explanation: string;
  thinking?: string;
  confidence?: number;
  timestamp?: string;
}

export interface GenerationOptions {
  apiEndpoint?: string;
  auth?: {
    username: string;
    password: string;
  };
  timeout?: number;
}

export class WallBounceClient {
  private client: AxiosInstance;
  private apiEndpoint: string;

  constructor(options: GenerationOptions = {}) {
    this.apiEndpoint = options.apiEndpoint || 'https://techsapo.com/api/v1/wall-bounce';

    this.client = axios.create({
      baseURL: this.apiEndpoint,
      timeout: options.timeout || 300000, // 5 minutes default
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add authentication if provided
    if (options.auth) {
      this.client.defaults.auth = {
        username: options.auth.username,
        password: options.auth.password,
      };
    }
  }

  async generateScript(
    requirements: string,
    options: { verbose?: boolean } = {}
  ): Promise<WallBounceResponse> {
    const request: WallBounceRequest = {
      query: requirements,
      mode: 'parallel',
      depth: 3,
      includeThinking: options.verbose || false,
    };

    try {
      const response = await this.client.post('/analyze', request);
      return this.parseWallBounceResult(response.data);
    } catch (error: any) {
      if (error.response) {
        throw new Error(
          `API Error: ${error.response.status} - ${error.response.data?.error || error.message}`
        );
      } else if (error.request) {
        throw new Error('Network Error: Unable to reach Wall-Bounce API');
      } else {
        throw new Error(`Request Error: ${error.message}`);
      }
    }
  }

  private parseWallBounceResult(data: any): WallBounceResponse {
    // Handle different response formats
    if (data.result) {
      return {
        script: this.extractScript(data.result),
        explanation: this.extractExplanation(data.result),
        thinking: data.thinking || data.reasoning,
        confidence: data.confidence,
        timestamp: data.timestamp,
      };
    }

    // Fallback parsing
    return {
      script: this.extractScript(data),
      explanation: this.extractExplanation(data),
      thinking: data.thinking,
      confidence: data.confidence,
      timestamp: data.timestamp,
    };
  }

  private extractScript(text: string): string {
    // Try to extract code blocks
    const codeBlockMatch = text.match(/```[\w]*\n([\s\S]*?)\n```/);
    if (codeBlockMatch) {
      return codeBlockMatch[1].trim();
    }

    // If no code block, return the whole text
    return text.trim();
  }

  private extractExplanation(text: string): string {
    // Try to extract explanation before code block
    const parts = text.split('```');
    if (parts.length > 1) {
      return parts[0].trim();
    }

    // If no code block, generate a default explanation
    return 'Generated script based on your requirements.';
  }
}
