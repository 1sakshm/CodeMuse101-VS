import * as vscode from 'vscode';
import { GeminiService } from '../utils/gemini';
import { LearningService } from '../utils/learning';
import { EventLogger } from '../utils/eventLogger';
import { RefactorContentProvider } from '../providers/RefactorContentProvider';
import open from 'open';

export class CommandHandler {
  constructor(
    private gemini: GeminiService,
    private learning: LearningService,
    private context: vscode.ExtensionContext,
    private refactorProvider: RefactorContentProvider,
    private eventLogger: EventLogger
  ) {}

  // Helper to get selected code
  private getSelectedCode(): { code: string; language: string; editor: vscode.TextEditor } | null {
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.selection.isEmpty) {
      vscode.window.showWarningMessage('Please select some code first.');
      return null;
    }

    const code = editor.document.getText(editor.selection);
    const language = editor.document.languageId;

    return { code, language, editor };
  }

  // Check if offline mode
  private isOffline(): boolean {
    const config = vscode.workspace.getConfiguration('codemuse');
    return config.get<boolean>('offlineMode', false);
  }

  // Refactor Code
  async refactorCode() {
    if (this.isOffline()) {
      vscode.window.showInformationMessage('Refactor requires online mode. Disable offline mode in settings.');
      return;
    }

    const selection = this.getSelectedCode();
    if (!selection) {return;}

    const { code, language, editor } = selection;

    try {
      await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'CodeMuse: Refactoring code...',
        cancellable: false
      }, async () => {
        const styleProfile = this.learning.getStyleProfile(language);
        const result = await this.gemini.refactorCode(code, language, styleProfile);

        // Log event for analytics
        await this.eventLogger.logEvent({
          command: 'Refactor Code',
          fileName: editor.document.fileName,
          language: language,
          codeSnippet: code.substring(0, 200),
          prediction: result.refactored.substring(0, 200),
          lineNumber: editor.selection.start.line,
          timestamp: Date.now()
        });

        // Create virtual URI for refactored code
        const uri = vscode.Uri.parse(`codemuse:refactor-${Date.now()}.${language}`);

        // Store the refactored content in the provider
        this.refactorProvider.setContent(uri, result.refactored);

        // Open diff editor
        await vscode.commands.executeCommand('vscode.diff',
          editor.document.uri,
          uri,
          'Original ↔ Refactored',
          { preview: true }
        );

        vscode.window.showInformationMessage(`Refactor suggestion: ${result.explanation}`);
      });
    } catch (error: any) {
      vscode.window.showErrorMessage(`Refactor failed: ${error.message}`);
    }
  }

  // Explain Code
  async explainCode() {
    if (this.isOffline()) {
      vscode.window.showInformationMessage('Explain requires online mode. Disable offline mode in settings.');
      return;
    }

    const selection = this.getSelectedCode();
    if (!selection) {return;}

    const { code, language } = selection;

    try {
      await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'CodeMuse: Explaining code...',
        cancellable: false
      }, async () => {
        const explanation = await this.gemini.explainCode(code, language);

        // Show explanation in information message or panel
        const details = explanation.details.map((d, i) => `${i + 1}. ${d}`).join('\n');
        const message = `**${explanation.summary}**\n\n${details}\n\nComplexity: ${explanation.complexity}`;

        const panel = vscode.window.createWebviewPanel(
          'codemuseExplanation',
          'Code Explanation',
          vscode.ViewColumn.Beside,
          {}
        );

        panel.webview.html = this.getExplanationHtml(explanation);
      });
    } catch (error: any) {
      vscode.window.showErrorMessage(`Explanation failed: ${error.message}`);
    }
  }

  private getExplanationHtml(explanation: any): string {
    return `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: var(--vscode-font-family); padding: 20px; }
    h2 { color: var(--vscode-editor-foreground); }
    .summary { font-size: 1.1em; margin: 15px 0; font-weight: 500; }
    .details { margin: 20px 0; }
    .details li { margin: 10px 0; line-height: 1.6; }
    .complexity {
      display: inline-block;
      padding: 5px 10px;
      border-radius: 3px;
      background: var(--vscode-badge-background);
      color: var(--vscode-badge-foreground);
    }
  </style>
</head>
<body>
  <h2>Code Explanation</h2>
  <div class="summary">${explanation.summary}</div>
  <h3>Details:</h3>
  <ul class="details">
    ${explanation.details.map((d: string) => `<li>${d}</li>`).join('')}
  </ul>
  <p><strong>Complexity:</strong> <span class="complexity">${explanation.complexity}</span></p>
</body>
</html>`;
  }

  // Suggest Improvement
  async suggestImprovement() {
    if (this.isOffline()) {
      vscode.window.showInformationMessage('Suggestions require online mode.');
      return;
    }

    const selection = this.getSelectedCode();
    if (!selection) {return;}

    const { code, language } = selection;

    try {
      await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'CodeMuse: Analyzing for improvements...',
        cancellable: false
      }, async () => {
        const suggestions = await this.gemini.suggestImprovement(code, language);

        const panel = vscode.window.createWebviewPanel(
          'codemuseSuggestions',
          'Improvement Suggestions',
          vscode.ViewColumn.Beside,
          {}
        );

        panel.webview.html = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: var(--vscode-font-family); padding: 20px; }
    pre { background: var(--vscode-textCodeBlock-background); padding: 10px; border-radius: 3px; }
  </style>
</head>
<body>
  <h2>Improvement Suggestions</h2>
  <pre>${suggestions}</pre>
</body>
</html>`;
      });
    } catch (error: any) {
      vscode.window.showErrorMessage(`Suggestion failed: ${error.message}`);
    }
  }

  // Generate Comments
  async generateComments() {
    if (this.isOffline()) {
      vscode.window.showInformationMessage('Comment generation requires online mode.');
      return;
    }

    const selection = this.getSelectedCode();
    if (!selection) {return;}

    const { code, language, editor } = selection;

    try {
      await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'CodeMuse: Generating comments...',
        cancellable: false
      }, async () => {
        const commented = await this.gemini.generateComments(code, language);

        // Replace selection with commented code
        await editor.edit(editBuilder => {
          editBuilder.replace(editor.selection, commented);
        });

        vscode.window.showInformationMessage('Comments added successfully!');
      });
    } catch (error: any) {
      vscode.window.showErrorMessage(`Comment generation failed: ${error.message}`);
    }
  }

  // Debug This
  async debugCode() {
    if (this.isOffline()) {
      vscode.window.showInformationMessage('Debug assistant requires online mode.');
      return;
    }

    const selection = this.getSelectedCode();
    if (!selection) {return;}

    const { code, language, editor } = selection;

    try {
      await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'CodeMuse: Analyzing for bugs...',
        cancellable: false
      }, async () => {
        const debugInfo = await this.gemini.debugCode(code, language);

        const panel = vscode.window.createWebviewPanel(
          'codemuseDebug',
          'Debug Analysis',
          vscode.ViewColumn.Beside,
          {}
        );

        panel.webview.html = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: var(--vscode-font-family); padding: 20px; }
    .issue { color: var(--vscode-errorForeground); font-weight: bold; margin: 15px 0; }
    ul { line-height: 1.8; }
  </style>
</head>
<body>
  <h2>Debug Analysis</h2>
  <div class="issue">Issue: ${debugInfo.issue}</div>
  <h3>Suggestions:</h3>
  <ul>
    ${debugInfo.suggestions.map(s => `<li>${s}</li>`).join('')}
  </ul>
  <h3>Next Steps:</h3>
  <ul>
    ${debugInfo.nextSteps.map(s => `<li>${s}</li>`).join('')}
  </ul>
</body>
</html>`;
      });
    } catch (error: any) {
      vscode.window.showErrorMessage(`Debug analysis failed: ${error.message}`);
    }
  }

  // Search on Google
  async searchGoogle() {
    const selection = this.getSelectedCode();
    if (!selection) {return;}

    const query = encodeURIComponent(selection.code.trim());
    const url = `https://www.google.com/search?q=${query}`;

    await open(url);
    vscode.window.showInformationMessage('Opening Google search in browser...');
  }

  // Ask ChatGPT
  async askChatGPT() {
    const selection = this.getSelectedCode();
    if (!selection) {return;}

    const query = encodeURIComponent(selection.code.trim());
    const url = `https://chat.openai.com/?q=${query}`;

    await open(url);
    vscode.window.showInformationMessage('Opening ChatGPT in browser...');
  }

  // Get Help (Stuck)
  async getHelp() {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage('No active editor.');
      return;
    }

    const position = editor.selection.active;
    const file = editor.document.fileName;
    const line = position.line;
    const code = editor.document.getText();
    const language = editor.document.languageId;

    // Try to find function context
    const functionName = this.getFunctionNameAtPosition(editor.document, position);

    // Get surrounding code context
    const startLine = Math.max(0, line - 5);
    const endLine = Math.min(editor.document.lineCount - 1, line + 5);
    const context = editor.document.getText(new vscode.Range(startLine, 0, endLine, 999));

    // Log stuck event
    const stuckId = this.learning.logStuckEvent(file, line, functionName, context);

    if (this.isOffline()) {
      vscode.window.showInformationMessage(
        `Stuck moment logged locally. Enable online mode for AI assistance.`
      );
      return;
    }

    try {
      await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'CodeMuse: Analyzing context...',
        cancellable: false
      }, async () => {
        const help = await this.gemini.debugCode(context, language, `User is stuck at line ${line}`);

        const action = await vscode.window.showInformationMessage(
          `${help.issue}\n\nSuggestions:\n${help.suggestions.slice(0, 2).join('\n')}`,
          'View Details',
          'Mark Resolved'
        );

        if (action === 'Mark Resolved') {
          this.learning.markStuckResolved(stuckId);
          vscode.window.showInformationMessage('Marked as resolved!');
        } else if (action === 'View Details') {
          // Show full details
          this.debugCode();
        }
      });
    } catch (error: any) {
      vscode.window.showErrorMessage(`Help failed: ${error.message}`);
    }
  }

  private getFunctionNameAtPosition(document: vscode.TextDocument, position: vscode.Position): string {
    // Simple heuristic to find function name
    for (let i = position.line; i >= Math.max(0, position.line - 20); i--) {
      const lineText = document.lineAt(i).text;
      const match = lineText.match(/function\s+(\w+)|const\s+(\w+)\s*=|class\s+(\w+)/);
      if (match) {
        return match[1] || match[2] || match[3] || 'unknown';
      }
    }
    return 'unknown';
  }

  // Toggle Learning Mode
  async toggleLearning() {
    const current = this.learning.isLearningEnabled();
    this.learning.setLearningMode(!current);

    const config = vscode.workspace.getConfiguration('codemuse');
    await config.update('learningMode', !current, vscode.ConfigurationTarget.Global);

    const status = !current ? 'enabled' : 'disabled';
    vscode.window.showInformationMessage(`Learning mode ${status}`);
  }
}
