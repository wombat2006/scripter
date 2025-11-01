# Scripter AI - VSCode Extension

AI-powered script generator using Wall-Bounce multi-LLM analysis. Generate Bash, Python, JavaScript, and TypeScript scripts from natural language descriptions.

## ✨ Features

- 🤖 **Multi-LLM Analysis**: Uses Wall-Bounce technology with GPT-5 Codex, Claude Sonnet 4, and Gemini 2.5 Pro
- 🐚 **Multiple Languages**: Generate Bash, Python, JavaScript, and TypeScript scripts
- 📝 **Natural Language Input**: Describe what you want in plain language
- 🔒 **Secure Authentication**: API credentials stored in VSCode secret storage
- 📊 **Detailed Explanations**: Get comprehensive explanations of generated scripts
- 🧠 **LLM Reasoning**: Optional verbose mode shows the AI's thinking process
- ⚡ **Fast Generation**: Optimized parallel LLM processing

## 📸 Screenshots

![Generate Script Command](resources/screenshot-generate.png)
![Language Selection](resources/screenshot-language.png)
![Generated Script](resources/screenshot-result.png)

## 🚀 Quick Start

### 1. Install Extension

Install from VSCode Marketplace or from VSIX file:

```bash
code --install-extension scripter-ai-1.0.0.vsix
```

### 2. Configure API

Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on macOS) and run:

```
Scripter: Configure API Settings
```

Enter your Wall-Bounce API credentials:
- API Endpoint: `https://techsapo.com/api/v1/wall-bounce`
- Username: Your API username
- Password: Your API password (stored securely)

### 3. Generate Your First Script

Press `Ctrl+Shift+P` and run:

```
Scripter: Generate Script
```

Or use specific language commands:
- `Scripter: Generate Bash Script`
- `Scripter: Generate Python Script`
- `Scripter: Generate JavaScript Script`
- `Scripter: Generate TypeScript Script`

## 📖 Usage

### Command Palette

All commands are available from the Command Palette (`Ctrl+Shift+P`):

| Command | Description |
|---------|-------------|
| `Scripter: Generate Script` | Generate a script (choose language) |
| `Scripter: Generate Bash Script` | Generate Bash script directly |
| `Scripter: Generate Python Script` | Generate Python script directly |
| `Scripter: Generate JavaScript Script` | Generate JavaScript script directly |
| `Scripter: Generate TypeScript Script` | Generate TypeScript script directly |
| `Scripter: Configure API Settings` | Configure API credentials |

### Context Menu

Right-click in any editor and select `Scripter: Generate Script` from the context menu.

### Keyboard Shortcuts

You can assign custom keyboard shortcuts via:
1. File → Preferences → Keyboard Shortcuts
2. Search for "scripter"
3. Assign your preferred shortcut

Suggested shortcuts:
- `Ctrl+Alt+S`: Generate Script
- `Ctrl+Alt+B`: Generate Bash Script
- `Ctrl+Alt+P`: Generate Python Script

## ⚙️ Configuration

Configure Scripter AI via VSCode settings (`Ctrl+,`):

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `scripter.apiEndpoint` | string | `https://techsapo.com/api/v1/wall-bounce` | API endpoint URL |
| `scripter.apiUsername` | string | `""` | API username |
| `scripter.defaultLanguage` | enum | `bash` | Default script language |
| `scripter.makeExecutable` | boolean | `true` | Make scripts executable (bash/python) |
| `scripter.addShebang` | boolean | `true` | Add shebang line to scripts |
| `scripter.verboseOutput` | boolean | `false` | Show LLM reasoning details |

**Note**: API password is stored securely in VSCode's secret storage and won't appear in settings.

## 💡 Examples

### Example 1: System Monitor

**Input**: "システム監視スクリプト (CPU, メモリ, ディスク使用率を確認)"

**Generated Bash**:
```bash
#!/bin/bash
set -euo pipefail

# System monitoring script
echo "=== System Monitor ==="
echo "CPU Usage: $(top -bn1 | grep "Cpu(s)" | awk '{print $2}')"
echo "Memory Usage: $(free -h | grep Mem | awk '{print $3 "/" $2}')"
echo "Disk Usage: $(df -h / | tail -1 | awk '{print $5}')"
```

### Example 2: File Backup

**Input**: "Backup specified directory to timestamped tar.gz archive"

**Generated Python**:
```python
#!/usr/bin/env python3
import argparse
import tarfile
from datetime import datetime
from pathlib import Path

def backup_directory(source: str, destination: str):
    """Backup directory to timestamped archive"""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    archive_name = f"backup_{timestamp}.tar.gz"
    # ... implementation
```

### Example 3: API Client

**Input**: "TypeScript client for REST API with error handling and retry logic"

**Generated TypeScript**:
```typescript
import axios, { AxiosInstance, AxiosError } from 'axios';

interface RequestConfig {
  maxRetries?: number;
  retryDelay?: number;
}

class APIClient {
  private client: AxiosInstance;
  // ... implementation
}
```

## 🔧 Troubleshooting

### Authentication Failed

**Error**: "API Error: 401"

**Solution**:
1. Run `Scripter: Configure API Settings`
2. Re-enter your credentials
3. Contact your administrator if issues persist

### Network Timeout

**Error**: "Network Error: Unable to reach Wall-Bounce API"

**Solution**:
1. Check your internet connection
2. Verify firewall settings allow HTTPS to techsapo.com
3. Try increasing timeout in settings

### Empty or Invalid Response

**Issue**: Generated script is empty or malformed

**Solution**:
1. Try making your description more specific
2. Include concrete examples of input/output
3. Enable verbose output to see LLM reasoning

## 📚 Advanced Features

### Custom Prompts

The extension builds optimized prompts based on:
- Selected language and best practices
- Error handling patterns
- Documentation requirements
- Production-ready standards

### Wall-Bounce Technology

Uses 3-round multi-LLM analysis for high-quality results:
1. **Round 1**: Initial generation (GPT-5 Codex/Qwen3)
2. **Round 2**: Validation & improvement (Claude Sonnet 4)
3. **Round 3**: Final optimization (Gemini 2.5 Pro)

### Output Channels

View detailed information in the "Scripter AI" output channel:
- Script explanation
- LLM reasoning (if verbose enabled)
- Next steps and usage instructions

## 🤝 Contributing

Found a bug or have a feature request? Please file an issue on [GitHub](https://github.com/techsapo/scripter/issues).

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🔗 Links

- [GitHub Repository](https://github.com/techsapo/scripter)
- [Wall-Bounce Documentation](https://techsapo.com/docs/wall-bounce)
- [Issue Tracker](https://github.com/techsapo/scripter/issues)
- [TechSapo Website](https://techsapo.com)

## 📞 Support

- GitHub Issues: [techsapo/scripter](https://github.com/techsapo/scripter/issues)
- Email: support@techsapo.com
- Documentation: [techsapo.com/docs](https://techsapo.com/docs)

---

**Powered by TechSapo Wall-Bounce Technology** 🎯
