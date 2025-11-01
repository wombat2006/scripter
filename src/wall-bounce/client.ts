/**
 * Wall-Bounce API Client
 * Communicates with TechSapo Wall-Bounce API for multi-LLM analysis
 */

import axios, { AxiosInstance } from 'axios';
import { WallBounceRequest, WallBounceResponse, GenerationOptions } from '../types';

export class WallBounceClient {
  private client: AxiosInstance;
  private apiEndpoint: string;

  constructor(options: GenerationOptions = {}) {
    this.apiEndpoint = options.apiEndpoint || 'https://techsapo.com/api/v1/wall-bounce';

    this.client = axios.create({
      baseURL: this.apiEndpoint,
      timeout: 300000, // 5 minutes for LLM processing
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add basic auth if provided
    if (options.auth) {
      this.client.defaults.auth = {
        username: options.auth.username,
        password: options.auth.password,
      };
    }
  }

  /**
   * Generate script using Wall-Bounce analysis
   */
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

      // Parse the final result from wall-bounce response
      const result = this.parseWallBounceResult(response.data);

      return result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Wall-Bounce API error: ${error.response?.status} ${error.response?.statusText}`
        );
      }
      throw error;
    }
  }

  /**
   * Parse wall-bounce response and extract script
   */
  private parseWallBounceResult(data: any): WallBounceResponse {
    // Extract the synthesized result from wall-bounce response
    const finalResponse = data.final_response || data.synthesis || data.result || '';

    // Try to extract script from markdown code blocks
    const scriptMatch = finalResponse.match(
      /```(?:bash|python|javascript|typescript)?\n([\s\S]+?)\n```/
    );
    const script = scriptMatch ? scriptMatch[1].trim() : finalResponse;

    // Extract explanation (text before or after the code block)
    const explanationMatch = finalResponse.split('```');
    const explanation =
      explanationMatch.length > 0
        ? explanationMatch[0].trim() || explanationMatch[explanationMatch.length - 1]?.trim() || ''
        : '';

    // Extract usage instructions
    const usageMatch = finalResponse.match(/(?:Usage|使い方|実行方法):\s*\n([\s\S]+?)(?:\n\n|$)/i);
    const usage = usageMatch ? usageMatch[1].trim() : 'Run the generated script';

    // Extract dependencies
    const depsMatch = finalResponse.match(
      /(?:Dependencies|依存関係|必要なパッケージ):\s*\n([\s\S]+?)(?:\n\n|$)/i
    );
    const dependencies = depsMatch
      ? depsMatch[1].split('\n').map((d) => d.trim().replace(/^[-*]\s*/, ''))
      : [];

    return {
      script,
      explanation: explanation || 'Script generated using Wall-Bounce multi-LLM analysis',
      usage,
      dependencies: dependencies.length > 0 ? dependencies : undefined,
      consensus: data.consensus,
      providers: data.providers || data.llm_votes?.map((v: any) => v.provider),
    };
  }

  /**
   * Health check for Wall-Bounce API
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await axios.get(
        `${this.apiEndpoint.replace('/api/v1/wall-bounce', '')}/health`,
        {
          timeout: 5000,
        }
      );
      return response.status === 200;
    } catch {
      return false;
    }
  }
}
