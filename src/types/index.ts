/**
 * Scripter Type Definitions
 */

export type ScriptLanguage = 'bash' | 'python' | 'javascript' | 'typescript';

export type ScriptComplexity = 'simple' | 'moderate' | 'complex';

export interface ScriptRequirements {
  /** User's description of what the script should do */
  description: string;

  /** Target language for the script */
  language: ScriptLanguage;

  /** Complexity level */
  complexity?: ScriptComplexity;

  /** Additional context or constraints */
  context?: string;

  /** Example input/output if applicable */
  examples?: {
    input?: string;
    output?: string;
  };
}

export interface WallBounceResponse {
  /** Generated script content */
  script: string;

  /** Explanation of how the script works */
  explanation: string;

  /** Usage instructions */
  usage: string;

  /** Dependencies required */
  dependencies?: string[];

  /** Consensus score from wall-bounce analysis */
  consensus?: number;

  /** LLM providers that contributed */
  providers?: string[];
}

export interface GenerationOptions {
  /** Enable verbose output */
  verbose?: boolean;

  /** Wall-Bounce API endpoint */
  apiEndpoint?: string;

  /** Authentication credentials */
  auth?: {
    username: string;
    password: string;
  };

  /** Output file path */
  output?: string;

  /** Make script executable (bash/python) */
  executable?: boolean;
}

export interface WallBounceRequest {
  query: string;
  mode?: 'parallel' | 'sequential';
  depth?: number;
  includeThinking?: boolean;
}

export interface WallBounceStreamEvent {
  event: 'thinking' | 'provider_response' | 'analysis_complete' | 'error';
  data: any;
}
