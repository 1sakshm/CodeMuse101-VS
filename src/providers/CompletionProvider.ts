import * as vscode from 'vscode';
import { GeminiService } from '../utils/gemini';
import { EventLogger } from '../utils/eventLogger';

/**
 * Predictive Code Completion Provider
 *
 * This provider offers AI-powered inline code completions similar to GitHub Copilot.
 * It analyzes the current code context and predicts the next lines using AI.
 *
 * Features:
 * - Triggered by Ctrl+Shift+H or automatically
 * - Analyzes last 20 lines of code for context
 * - Shows predictions as inline ghost text
 * - Logs every completion event for analytics
 */
export class PredictiveCompletionProvider implements vscode.InlineCompletionItemProvider {
  private isEnabled: boolean = true;
  private lastPredictionTime: number = 0;
  private minTimeBetweenPredictions: number = 1000; // 1 second cooldown

  constructor(
    private gemini: GeminiService,
    private eventLogger: EventLogger
  ) {}

  /**
   * Main method that provides inline completions
   */
  async provideInlineCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position,
    context: vscode.InlineCompletionContext,
    token: vscode.CancellationToken
  ): Promise<vscode.InlineCompletionItem[] | vscode.InlineCompletionList | undefined> {

    // Check if feature is enabled
    if (!this.isEnabled) {
      return undefined;
    }

    // Rate limiting to prevent too many API calls
    const now = Date.now();
    if (now - this.lastPredictionTime < this.minTimeBetweenPredictions) {
      return undefined;
    }
    this.lastPredictionTime = now;

    // Check if offline mode is enabled
    const config = vscode.workspace.getConfiguration('codemuse');
    const isOffline = config.get<boolean>('offlineMode', false);
    if (isOffline) {
      return undefined;
    }

    try {
      // Get context: last 20 lines before cursor
      const contextLines = this.getCodeContext(document, position);
      if (contextLines.length === 0) {
        return undefined;
      }

      // Get language
      const language = document.languageId;

      // Generate prediction using AI
      const prediction = await this.gemini.predictNextLines(contextLines, language);

      if (!prediction || prediction.trim().length === 0) {
        return undefined;
      }

      // Log the event for analytics
      await this.eventLogger.logEvent({
        command: 'Predict Next Lines',
        fileName: document.fileName,
        language: language,
        codeSnippet: contextLines.substring(0, 200), // First 200 chars
        prediction: prediction.substring(0, 200),
        lineNumber: position.line,
        timestamp: Date.now()
      });

      // Create inline completion item
      const completionItem = new vscode.InlineCompletionItem(
        prediction,
        new vscode.Range(position, position)
      );

      return [completionItem];

    } catch (error: any) {
      console.error('Error in predictive completion:', error);
      return undefined;
    }
  }

  /**
   * Extract code context (last 20 lines before cursor)
   */
  private getCodeContext(document: vscode.TextDocument, position: vscode.Position): string {
    const startLine = Math.max(0, position.line - 20);
    const endLine = position.line;

    const lines: string[] = [];
    for (let i = startLine; i <= endLine; i++) {
      if (i === position.line) {
        // Include current line up to cursor position
        lines.push(document.lineAt(i).text.substring(0, position.character));
      } else {
        lines.push(document.lineAt(i).text);
      }
    }

    return lines.join('\n');
  }

  /**
   * Enable/disable the completion provider
   */
  public setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }

  /**
   * Check if provider is enabled
   */
  public isProviderEnabled(): boolean {
    return this.isEnabled;
  }
}

/**
 * Manual Prediction Command Handler
 *
 * This allows users to manually trigger predictions with Ctrl+Shift+H
 * and see them in a quick pick or inline.
 */
export async function manualPredictNextLines(
  gemini: GeminiService,
  eventLogger: EventLogger
): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showWarningMessage('No active editor.');
    return;
  }

  // Check offline mode
  const config = vscode.workspace.getConfiguration('codemuse');
  const isOffline = config.get<boolean>('offlineMode', false);
  if (isOffline) {
    vscode.window.showInformationMessage('Predictive completion requires online mode.');
    return;
  }

  const document = editor.document;
  const position = editor.selection.active;

  try {
    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: 'CodeMuse: Predicting next lines...',
      cancellable: false
    }, async () => {
      // Get context
      const startLine = Math.max(0, position.line - 20);
      const endLine = position.line;

      const lines: string[] = [];
      for (let i = startLine; i <= endLine; i++) {
        if (i === position.line) {
          lines.push(document.lineAt(i).text.substring(0, position.character));
        } else {
          lines.push(document.lineAt(i).text);
        }
      }

      const context = lines.join('\n');
      const language = document.languageId;

      // Generate prediction
      const prediction = await gemini.predictNextLines(context, language);

      if (!prediction || prediction.trim().length === 0) {
        vscode.window.showInformationMessage('No prediction available for current context.');
        return;
      }

      // Log event
      await eventLogger.logEvent({
        command: 'Manual Predict Next Lines',
        fileName: document.fileName,
        language: language,
        codeSnippet: context.substring(0, 200),
        prediction: prediction.substring(0, 200),
        lineNumber: position.line,
        timestamp: Date.now()
      });

      // Show prediction options
      const action = await vscode.window.showQuickPick([
        { label: '✅ Insert Prediction', value: 'insert' },
        { label: '👁️ Preview Only', value: 'preview' },
        { label: '❌ Cancel', value: 'cancel' }
      ], {
        placeHolder: 'AI Prediction Ready'
      });

      if (action?.value === 'insert') {
        // Insert the prediction at cursor
        await editor.edit(editBuilder => {
          editBuilder.insert(position, prediction);
        });
        vscode.window.showInformationMessage('Prediction inserted!');
      } else if (action?.value === 'preview') {
        // Show in a new document
        const previewDoc = await vscode.workspace.openTextDocument({
          content: `// AI Prediction:\n${prediction}`,
          language: language
        });
        await vscode.window.showTextDocument(previewDoc, vscode.ViewColumn.Beside);
      }
    });
  } catch (error: any) {
    vscode.window.showErrorMessage(`Prediction failed: ${error.message}`);
  }
}
