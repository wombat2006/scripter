import { WallBounceClient, WallBounceResponse } from './wall-bounce-client';

export type ScriptLanguage = 'bash' | 'python' | 'javascript' | 'typescript';

export interface ScriptRequirements {
  language: ScriptLanguage;
  description: string;
}

export interface GeneratorOptions {
  verbose?: boolean;
}

export class ScriptGenerator {
  private client: WallBounceClient;
  private options: GeneratorOptions;

  constructor(client: WallBounceClient, options: GeneratorOptions = {}) {
    this.client = client;
    this.options = options;
  }

  async generate(requirements: ScriptRequirements): Promise<WallBounceResponse> {
    // Build enhanced prompt
    const prompt = this.buildPrompt(requirements);

    // Generate script via Wall-Bounce
    const response = await this.client.generateScript(prompt, {
      verbose: this.options.verbose,
    });

    // Post-process the script
    const processedScript = this.postProcess(response.script, requirements.language);

    return {
      ...response,
      script: processedScript,
    };
  }

  private buildPrompt(requirements: ScriptRequirements): string {
    const languageSpecificGuidelines = this.getLanguageGuidelines(requirements.language);

    return `Generate a ${requirements.language} script with the following requirements:

${requirements.description}

Language-Specific Guidelines:
${languageSpecificGuidelines}

Requirements:
- Write clean, well-documented code
- Include error handling
- Follow best practices for ${requirements.language}
- Add comments explaining key logic
- Make the script production-ready

Return ONLY the script code without additional explanation in the code block.`;
  }

  private getLanguageGuidelines(language: ScriptLanguage): string {
    const guidelines: { [key in ScriptLanguage]: string } = {
      bash: `- Use #!/bin/bash shebang
- Add set -euo pipefail for safety
- Use meaningful variable names (UPPER_CASE for constants)
- Quote variables properly
- Use functions for reusable logic
- Add usage/help message
- Handle signals properly (trap)`,

      python: `- Use #!/usr/bin/env python3 shebang
- Follow PEP 8 style guide
- Use type hints where appropriate
- Add docstrings for functions
- Use argparse for command-line arguments
- Handle exceptions properly
- Use context managers (with statement)`,

      javascript: `- Use modern ES6+ syntax
- Use const/let instead of var
- Add proper error handling (try/catch)
- Use async/await for asynchronous operations
- Add JSDoc comments
- Follow consistent naming conventions
- Use modules (import/export)`,

      typescript: `- Use strict TypeScript features
- Define interfaces/types for data structures
- Use proper type annotations
- Leverage TypeScript's type safety
- Add JSDoc comments with types
- Use async/await with proper typing
- Follow consistent naming conventions`,
    };

    return guidelines[language];
  }

  private postProcess(script: string, language: ScriptLanguage): string {
    let processed = script.trim();

    // Add shebang if missing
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

    // Ensure proper line endings
    processed = processed.replace(/\r\n/g, '\n');

    return processed;
  }
}
