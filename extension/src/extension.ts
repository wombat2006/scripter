import * as vscode from 'vscode';
import { WallBounceClient } from './wall-bounce-client';
import { ScriptGenerator } from './script-generator';

export function activate(context: vscode.ExtensionContext) {
  console.log('Scripter AI extension is now active');

  // Register commands
  context.subscriptions.push(
    vscode.commands.registerCommand('scripter.generate', () => generateScript(context)),
    vscode.commands.registerCommand('scripter.generateBash', () =>
      generateScript(context, 'bash')
    ),
    vscode.commands.registerCommand('scripter.generatePython', () =>
      generateScript(context, 'python')
    ),
    vscode.commands.registerCommand('scripter.generateJavaScript', () =>
      generateScript(context, 'javascript')
    ),
    vscode.commands.registerCommand('scripter.generateTypeScript', () =>
      generateScript(context, 'typescript')
    ),
    vscode.commands.registerCommand('scripter.configure', () => configureAPI(context))
  );
}

async function generateScript(
  context: vscode.ExtensionContext,
  language?: 'bash' | 'python' | 'javascript' | 'typescript'
) {
  try {
    // Get configuration
    const config = vscode.workspace.getConfiguration('scripter');
    const apiEndpoint = config.get<string>('apiEndpoint') || '';
    const apiUsername = config.get<string>('apiUsername') || '';
    const apiPassword = await context.secrets.get('scripter.apiPassword');

    // Check if API is configured
    if (!apiEndpoint || !apiUsername || !apiPassword) {
      const result = await vscode.window.showWarningMessage(
        'API設定が未完了です。設定しますか？',
        'はい',
        'いいえ'
      );
      if (result === 'はい') {
        await configureAPI(context);
        return;
      }
      return;
    }

    // Get script language if not specified
    if (!language) {
      const languageOptions = [
        { label: '🐚 Bash', value: 'bash' },
        { label: '🐍 Python', value: 'python' },
        { label: '📜 JavaScript', value: 'javascript' },
        { label: '📘 TypeScript', value: 'typescript' },
      ];
      const selected = await vscode.window.showQuickPick(languageOptions, {
        placeHolder: 'スクリプト言語を選択してください',
      });
      if (!selected) {
        return;
      }
      language = selected.value as any;
    }

    // Get script description
    const description = await vscode.window.showInputBox({
      prompt: `${language} スクリプトの要件を入力してください`,
      placeHolder: '例: システム監視スクリプト (CPU, メモリ, ディスク使用率を確認)',
      validateInput: (value) => {
        if (!value || value.trim().length < 10) {
          return '10文字以上の詳細な説明を入力してください';
        }
        return null;
      },
    });

    if (!description) {
      return;
    }

    // Show progress
    await vscode.window.withProgress(
      {
        location: vscode.ProgressLocation.Notification,
        title: 'Scripter AI',
        cancellable: false,
      },
      async (progress) => {
        progress.report({ message: 'Wall-Bounce分析中...' });

        // Initialize client and generator
        const client = new WallBounceClient({
          apiEndpoint,
          auth: {
            username: apiUsername,
            password: apiPassword,
          },
        });

        const generator = new ScriptGenerator(client, {
          verbose: config.get<boolean>('verboseOutput') || false,
        });

        progress.report({ message: 'スクリプト生成中...' });

        // Generate script
        const result = await generator.generate({
          language,
          description,
        });

        progress.report({ message: 'スクリプト表示中...' });

        // Create new document with generated script
        const fileExtension = getFileExtension(language);
        const doc = await vscode.workspace.openTextDocument({
          content: result.script,
          language: getVSCodeLanguage(language),
        });

        await vscode.window.showTextDocument(doc);

        // Show explanation in output channel
        const outputChannel = vscode.window.createOutputChannel('Scripter AI');
        outputChannel.clear();
        outputChannel.appendLine('═══════════════════════════════════════════════════');
        outputChannel.appendLine('  Scripter AI - スクリプト生成結果');
        outputChannel.appendLine('═══════════════════════════════════════════════════');
        outputChannel.appendLine('');
        outputChannel.appendLine(`言語: ${language}`);
        outputChannel.appendLine(`要件: ${description}`);
        outputChannel.appendLine('');
        outputChannel.appendLine('📝 説明:');
        outputChannel.appendLine(result.explanation);
        outputChannel.appendLine('');

        if (result.thinking) {
          outputChannel.appendLine('🧠 LLM推論プロセス:');
          outputChannel.appendLine(result.thinking);
          outputChannel.appendLine('');
        }

        outputChannel.appendLine('💡 次のステップ:');
        outputChannel.appendLine('1. スクリプトを確認してください');
        outputChannel.appendLine(
          `2. ファイルに保存してください (拡張子: ${fileExtension})`
        );
        if (language === 'bash' || language === 'python') {
          outputChannel.appendLine('3. 実行権限を付与してください: chmod +x script.sh');
        }
        outputChannel.appendLine('');
        outputChannel.appendLine('Powered by TechSapo Wall-Bounce Technology');
        outputChannel.appendLine('═══════════════════════════════════════════════════');
        outputChannel.show(true);

        vscode.window.showInformationMessage(
          `✅ ${language} スクリプトが生成されました！`
        );
      }
    );
  } catch (error: any) {
    vscode.window.showErrorMessage(`エラー: ${error.message}`);
    console.error('Script generation error:', error);
  }
}

async function configureAPI(context: vscode.ExtensionContext) {
  try {
    const config = vscode.workspace.getConfiguration('scripter');

    // Get API endpoint
    const endpoint = await vscode.window.showInputBox({
      prompt: 'Wall-Bounce API エンドポイントを入力してください',
      value: config.get<string>('apiEndpoint') || 'https://techsapo.com/api/v1/wall-bounce',
      placeHolder: 'https://techsapo.com/api/v1/wall-bounce',
    });

    if (!endpoint) {
      return;
    }

    // Get username
    const username = await vscode.window.showInputBox({
      prompt: 'API認証ユーザー名を入力してください',
      value: config.get<string>('apiUsername') || '',
      placeHolder: 'username',
    });

    if (!username) {
      return;
    }

    // Get password (stored securely)
    const password = await vscode.window.showInputBox({
      prompt: 'API認証パスワードを入力してください',
      password: true,
      placeHolder: 'password',
    });

    if (!password) {
      return;
    }

    // Save configuration
    await config.update('apiEndpoint', endpoint, vscode.ConfigurationTarget.Global);
    await config.update('apiUsername', username, vscode.ConfigurationTarget.Global);
    await context.secrets.store('scripter.apiPassword', password);

    vscode.window.showInformationMessage('✅ API設定が保存されました');
  } catch (error: any) {
    vscode.window.showErrorMessage(`設定エラー: ${error.message}`);
  }
}

function getFileExtension(language: string): string {
  const extensions: { [key: string]: string } = {
    bash: '.sh',
    python: '.py',
    javascript: '.js',
    typescript: '.ts',
  };
  return extensions[language] || '.txt';
}

function getVSCodeLanguage(language: string): string {
  const languages: { [key: string]: string } = {
    bash: 'shellscript',
    python: 'python',
    javascript: 'javascript',
    typescript: 'typescript',
  };
  return languages[language] || 'plaintext';
}

export function deactivate() {}
