#!/usr/bin/env node

/**
 * Scripter CLI
 * AI-powered script generator using Wall-Bounce
 */

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { ScriptGenerator } from './generators/script-generator';
import { ScriptRequirements, ScriptLanguage, GenerationOptions } from './types';

const program = new Command();

program
  .name('scripter')
  .description('AI-powered script generator using Wall-Bounce multi-LLM analysis')
  .version('1.0.0');

/**
 * Generate command
 */
program
  .command('generate')
  .alias('gen')
  .description('Generate a script based on requirements')
  .option('-l, --language <language>', 'Script language (bash, python, javascript, typescript)')
  .option('-d, --description <description>', 'Description of what the script should do')
  .option('-o, --output <path>', 'Output file path')
  .option('-x, --executable', 'Make script executable (bash/python only)', false)
  .option('-v, --verbose', 'Verbose output', false)
  .option('--api <url>', 'Wall-Bounce API endpoint', 'https://techsapo.com/api/v1/wall-bounce')
  .option('--username <username>', 'Basic auth username')
  .option('--password <password>', 'Basic auth password')
  .action(async (options) => {
    try {
      // Interactive mode if no description provided
      let requirements: ScriptRequirements;

      if (!options.description || !options.language) {
        requirements = await promptRequirements(options);
      } else {
        requirements = {
          description: options.description,
          language: options.language as ScriptLanguage,
        };
      }

      // Build generation options
      const genOptions: GenerationOptions = {
        verbose: options.verbose,
        apiEndpoint: options.api,
        output: options.output,
        executable: options.executable,
      };

      if (options.username && options.password) {
        genOptions.auth = {
          username: options.username,
          password: options.password,
        };
      }

      // Generate script
      const spinner = ora('Generating script using Wall-Bounce...').start();

      const generator = new ScriptGenerator(genOptions);
      const result = await generator.generate(requirements);

      spinner.succeed('Script generated successfully!');

      // Display results
      console.log('\n' + chalk.bold.blue('═'.repeat(70)));
      console.log(chalk.bold.cyan('📝 Generated Script'));
      console.log(chalk.bold.blue('═'.repeat(70)));
      console.log();
      console.log(chalk.green(result.script));
      console.log();

      if (result.explanation) {
        console.log(chalk.bold.yellow('💡 Explanation:'));
        console.log(chalk.white(result.explanation));
        console.log();
      }

      if (result.usage) {
        console.log(chalk.bold.yellow('🚀 Usage:'));
        console.log(chalk.white(result.usage));
        console.log();
      }

      if (result.dependencies && result.dependencies.length > 0) {
        console.log(chalk.bold.yellow('📦 Dependencies:'));
        result.dependencies.forEach((dep) => {
          console.log(chalk.white(`  • ${dep}`));
        });
        console.log();
      }

      if (result.consensus !== undefined) {
        console.log(
          chalk.bold.magenta(`🎯 Consensus Score: ${(result.consensus * 100).toFixed(1)}%`)
        );
      }

      if (result.providers && result.providers.length > 0) {
        console.log(chalk.bold.magenta(`🤖 LLM Providers: ${result.providers.join(', ')}`));
      }

      console.log(chalk.bold.blue('═'.repeat(70)));
      console.log();

      if (!options.output) {
        console.log(chalk.yellow('💡 Tip: Use -o <filename> to save the script to a file'));
      }
    } catch (error) {
      console.error(chalk.red('\n❌ Error:'), error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });

/**
 * Health check command
 */
program
  .command('health')
  .description('Check Wall-Bounce API connectivity')
  .option('--api <url>', 'Wall-Bounce API endpoint', 'https://techsapo.com/api/v1/wall-bounce')
  .action(async (options) => {
    const spinner = ora('Checking Wall-Bounce API...').start();

    const generator = new ScriptGenerator({
      apiEndpoint: options.api,
    });

    const isHealthy = await generator.checkHealth();

    if (isHealthy) {
      spinner.succeed(chalk.green('Wall-Bounce API is healthy'));
    } else {
      spinner.fail(chalk.red('Wall-Bounce API is unavailable'));
      process.exit(1);
    }
  });

/**
 * Interactive prompt for requirements
 */
async function promptRequirements(initialOptions: any): Promise<ScriptRequirements> {
  console.log(chalk.bold.cyan('\n🎯 Scripter - AI-Powered Script Generator\n'));

  const answers = await inquirer.prompt([
    {
      type: 'list',
      name: 'language',
      message: 'Select script language:',
      choices: [
        { name: '🐚 Bash', value: 'bash' },
        { name: '🐍 Python', value: 'python' },
        { name: '📜 JavaScript', value: 'javascript' },
        { name: '📘 TypeScript', value: 'typescript' },
      ],
      default: initialOptions.language || 'bash',
    },
    {
      type: 'input',
      name: 'description',
      message: 'Describe what the script should do:',
      default: initialOptions.description,
      validate: (input: string) => {
        if (input.trim().length === 0) {
          return 'Description is required';
        }
        return true;
      },
    },
    {
      type: 'list',
      name: 'complexity',
      message: 'Select complexity level:',
      choices: [
        { name: 'Simple (basic logic)', value: 'simple' },
        { name: 'Moderate (some features)', value: 'moderate' },
        { name: 'Complex (advanced features)', value: 'complex' },
      ],
      default: 'moderate',
    },
    {
      type: 'input',
      name: 'context',
      message: 'Additional context or constraints (optional):',
      default: '',
    },
  ]);

  return {
    language: answers.language,
    description: answers.description,
    complexity: answers.complexity,
    context: answers.context || undefined,
  };
}

program.parse();
