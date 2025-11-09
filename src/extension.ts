import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { GeminiService } from './utils/gemini';
import { LearningService } from './utils/learning';
import { EventLogger } from './utils/eventLogger';
import { CommandHandler } from './commands';
import { ChatPanelProvider } from './panels/ChatPanel';
import { AnalyticsPanelProvider } from './panels/AnalyticsPanel';
import { RefactorContentProvider } from './providers/RefactorContentProvider';
import { PredictiveCompletionProvider, manualPredictNextLines } from './providers/CompletionProvider';

let geminiService: GeminiService;
let learningService: LearningService;
let eventLogger: EventLogger;
let commandHandler: CommandHandler;

export async function activate(context: vscode.ExtensionContext) {
  console.log('CodeMuse extension activated!');
  console.log('Extension URI:', context.extensionUri);
  console.log('Extension URI fsPath:', context.extensionUri?.fsPath);

  try {
    // Initialize services
    // Use a simple, reliable storage path
    const storagePath = path.join(os.homedir(), '.codemuse');

    console.log('CodeMuse storage path:', storagePath);

    // Ensure the directory exists
    if (!fs.existsSync(storagePath)) {
      fs.mkdirSync(storagePath, { recursive: true });
      console.log('Created storage directory:', storagePath);
    }

    geminiService = new GeminiService();
    learningService = new LearningService(storagePath);
    eventLogger = new EventLogger();

    // Register RefactorContentProvider
    const refactorProvider = new RefactorContentProvider();
    context.subscriptions.push(
      vscode.workspace.registerTextDocumentContentProvider('codemuse', refactorProvider)
    );

    // Register PredictiveCompletionProvider
    const completionProvider = new PredictiveCompletionProvider(geminiService, eventLogger);
    context.subscriptions.push(
      vscode.languages.registerInlineCompletionItemProvider(
        { pattern: '**' }, // All files
        completionProvider
      )
    );

    commandHandler = new CommandHandler(geminiService, learningService, context, refactorProvider, eventLogger);

    console.log('All services initialized successfully');

    // Register WebView providers
    const chatProvider = new ChatPanelProvider(context.extensionUri, geminiService, learningService);
    const analyticsProvider = new AnalyticsPanelProvider(context.extensionUri, learningService);

    context.subscriptions.push(
      vscode.window.registerWebviewViewProvider('codemuse.chatView', chatProvider)
    );

    context.subscriptions.push(
      vscode.window.registerWebviewViewProvider('codemuse.analyticsView', analyticsProvider)
    );

    // Register commands
    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.refactor', () => commandHandler.refactorCode())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.explain', () => commandHandler.explainCode())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.suggest', () => commandHandler.suggestImprovement())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.generateComments', () => commandHandler.generateComments())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.debug', () => commandHandler.debugCode())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.searchGoogle', () => commandHandler.searchGoogle())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.askChatGPT', () => commandHandler.askChatGPT())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.openChat', () => {
        vscode.commands.executeCommand('codemuse.chatView.focus');
      })
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.getHelp', () => commandHandler.getHelp())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.toggleLearning', () => commandHandler.toggleLearning())
    );

    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.predictNextLines', () => manualPredictNextLines(geminiService, eventLogger))
    );

    // Show User ID command
    context.subscriptions.push(
      vscode.commands.registerCommand('codemuse.showUserId', async () => {
        const userId = eventLogger.getUserId();
        const result = await vscode.window.showInformationMessage(
          `Your CodeMuse User ID:\n${userId}`,
          'Copy to Clipboard',
          'Open Dashboard'
        );

        if (result === 'Copy to Clipboard') {
          vscode.env.clipboard.writeText(userId);
          vscode.window.showInformationMessage('User ID copied to clipboard!');
        } else if (result === 'Open Dashboard') {
          vscode.env.openExternal(vscode.Uri.parse(`http://localhost:3000?userId=${userId}`));
        }
      })
    );

    // Track document changes for learning
    context.subscriptions.push(
      vscode.workspace.onDidChangeTextDocument(event => {
        if (!learningService.isLearningEnabled()) {return;}

        const changes = event.contentChanges;
        if (changes.length === 0) {return;}

        const file = event.document.fileName;
        const linesAdded = changes.reduce((sum, change) => sum + change.text.split('\n').length - 1, 0);
        const linesDeleted = changes.reduce((sum, change) => sum + change.range.end.line - change.range.start.line, 0);

        learningService.trackEdit(file, linesAdded, linesDeleted);

        // Periodically analyze and save style
        if (Math.random() < 0.05 && event.document.getText().length > 100) {
          const code = event.document.getText();
          const language = event.document.languageId;
          const metrics = learningService.analyzeStyle(code, language);
          learningService.saveStyleMetrics(language, metrics, code.substring(0, 500));
        }
      })
    );

    // Start session when editor opens
    const startSession = () => {
      const editor = vscode.window.activeTextEditor;
      if (editor) {
        learningService.startSession(editor.document.languageId);
      }
    };

    startSession();

    context.subscriptions.push(
      vscode.window.onDidChangeActiveTextEditor(editor => {
        if (editor && learningService.isLearningEnabled()) {
          learningService.endSession();
          learningService.startSession(editor.document.languageId);
        }
      })
    );

    // Listen for configuration changes
    context.subscriptions.push(
      vscode.workspace.onDidChangeConfiguration(event => {
        if (event.affectsConfiguration('codemuse.geminiApiKey') ||
            event.affectsConfiguration('codemuse.modelName')) {
          geminiService.refresh();
        }
        if (event.affectsConfiguration('codemuse.learningMode')) {
          const config = vscode.workspace.getConfiguration('codemuse');
          learningService.setLearningMode(config.get<boolean>('learningMode', true));
        }
      })
    );

    // Status bar item
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.text = '$(robot) CodeMuse';
    statusBarItem.tooltip = 'Click to toggle learning mode';
    statusBarItem.command = 'codemuse.toggleLearning';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    // Update status bar based on learning mode
    const updateStatusBar = () => {
      if (learningService.isLearningEnabled()) {
        statusBarItem.text = '$(robot) CodeMuse';
        statusBarItem.backgroundColor = undefined;
      } else {
        statusBarItem.text = '$(robot) CodeMuse (Paused)';
        statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
      }
    };

    updateStatusBar();
    setInterval(updateStatusBar, 2000);

    vscode.window.showInformationMessage('CodeMuse is ready! Right-click selected code to get started.');
  } catch (error: any) {
    console.error('Error activating CodeMuse:', error);
    vscode.window.showErrorMessage(`CodeMuse activation failed: ${error.message || error}`);
    throw error;
  }
}

export function deactivate() {
  if (learningService) {
    learningService.close();
  }
}
