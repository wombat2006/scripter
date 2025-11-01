/**
 * Script Generator Core
 * Orchestrates script generation using Wall-Bounce
 */

import { writeFileSync, chmodSync } from 'fs';
import { WallBounceClient } from '../wall-bounce/client';
import {
  ScriptRequirements,
  WallBounceResponse,
  GenerationOptions,
  ScriptLanguage,
} from '../types';

export class ScriptGenerator {
  private client: WallBounceClient;
  private options: GenerationOptions;

  constructor(options: GenerationOptions = {}) {
    this.options = options;
    this.client = new WallBounceClient(options);
  }

  /**
   * Generate script based on requirements
   */
  async generate(requirements: ScriptRequirements): Promise<WallBounceResponse> {
    // Build comprehensive prompt for Wall-Bounce
    const prompt = this.buildPrompt(requirements);

    if (this.options.verbose) {
      console.log('\n📝 Sending request to Wall-Bounce...');
      console.log(`Language: ${requirements.language}`);
      console.log(`Complexity: ${requirements.complexity || 'moderate'}`);
    }

    // Get script from Wall-Bounce
    const response = await this.client.generateScript(prompt, {
      verbose: this.options.verbose,
    });

    // Post-process the script
    const processedScript = this.postProcess(response.script, requirements.language);

    // Save to file if output path specified
    if (this.options.output) {
      this.saveScript(processedScript, requirements.language, this.options.output);
    }

    return {
      ...response,
      script: processedScript,
    };
  }

  /**
   * Build prompt for Wall-Bounce API
   */
  private buildPrompt(requirements: ScriptRequirements): string {
    let prompt = `Generate a ${requirements.language} script with the following requirements:\n\n`;

    prompt += `Description: ${requirements.description}\n\n`;

    if (requirements.complexity) {
      prompt += `Complexity Level: ${requirements.complexity}\n\n`;
    }

    if (requirements.context) {
      prompt += `Additional Context: ${requirements.context}\n\n`;
    }

    if (requirements.examples) {
      prompt += `Examples:\n`;
      if (requirements.examples.input) {
        prompt += `Input: ${requirements.examples.input}\n`;
      }
      if (requirements.examples.output) {
        prompt += `Expected Output: ${requirements.examples.output}\n`;
      }
      prompt += `\n`;
    }

    // Language-specific instructions
    prompt += this.getLanguageInstructions(requirements.language);

    prompt += `\nPlease provide:\n`;
    prompt += `1. Complete, production-ready script\n`;
    prompt += `2. Proper error handling\n`;
    prompt += `3. Clear comments explaining the logic\n`;
    prompt += `4. Usage instructions\n`;
    prompt += `5. Required dependencies (if any)\n`;

    return prompt;
  }

  /**
   * Get language-specific instructions
   */
  private getLanguageInstructions(language: ScriptLanguage): string {
    const instructions: Record<ScriptLanguage, string> = {
      bash: `
Requirements for Bash script:
- Include shebang (#!/bin/bash)
- Use set -euo pipefail for safety
- Add function documentation
- Handle command-line arguments properly
- Exit codes for different scenarios
`,
      python: `
Requirements for Python script:
- Include shebang (#!/usr/bin/env python3)
- Use type hints
- Follow PEP 8 style guide
- Add docstrings for functions
- Use argparse for CLI arguments
- Include if __name__ == "__main__" guard
`,
      javascript: `
Requirements for JavaScript script:
- Use modern ES6+ syntax
- Include JSDoc comments
- Handle async operations properly
- Add proper error handling
- Use const/let instead of var
`,
      typescript: `
Requirements for TypeScript script:
- Use strict type checking
- Include interface definitions
- Add JSDoc comments
- Handle async operations properly
- Use proper error types
`,
    };

    return instructions[language] || '';
  }

  /**
   * Post-process generated script
   */
  private postProcess(script: string, language: ScriptLanguage): string {
    let processed = script.trim();

    // Ensure shebang for bash/python
    if (language === 'bash' && !processed.startsWith('#!/bin/bash')) {
      processed = '#!/bin/bash\n\n' + processed;
    } else if (language === 'python' && !processed.startsWith('#!/usr/bin/env python')) {
      processed = '#!/usr/bin/env python3\n\n' + processed;
    }

    // Add safety flags for bash
    if (language === 'bash' && !processed.includes('set -')) {
      const lines = processed.split('\n');
      const shebangIndex = lines.findIndex((l) => l.startsWith('#!'));
      if (shebangIndex !== -1) {
        lines.splice(shebangIndex + 1, 0, 'set -euo pipefail\n');
        processed = lines.join('\n');
      }
    }

    return processed;
  }

  /**
   * Save script to file
   */
  private saveScript(script: string, language: ScriptLanguage, outputPath: string): void {
    // Add file extension if not present
    let filePath = outputPath;
    const extensions: Record<ScriptLanguage, string> = {
      bash: '.sh',
      python: '.py',
      javascript: '.js',
      typescript: '.ts',
    };

    if (!filePath.endsWith(extensions[language])) {
      filePath += extensions[language];
    }

    // Write file
    writeFileSync(filePath, script, 'utf-8');

    // Make executable for bash/python
    if (this.options.executable && (language === 'bash' || language === 'python')) {
      chmodSync(filePath, 0o755);
    }

    if (this.options.verbose) {
      console.log(`\n✅ Script saved to: ${filePath}`);
      if (this.options.executable) {
        console.log('   Made executable (chmod +x)');
      }
    }
  }

  /**
   * Check if Wall-Bounce API is available
   */
  async checkHealth(): Promise<boolean> {
    return this.client.healthCheck();
  }
}
