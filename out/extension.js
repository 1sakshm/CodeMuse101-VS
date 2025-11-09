"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const gemini_1 = require("./utils/gemini");
const learning_1 = require("./utils/learning");
const commands_1 = require("./commands");
const ChatPanel_1 = require("./panels/ChatPanel");
const AnalyticsPanel_1 = require("./panels/AnalyticsPanel");
let geminiService;
let learningService;
let commandHandler;
function activate(context) {
    console.log('CodeMuse extension activated!');
    // Initialize services
    const storagePath = context.globalStorageUri.fsPath;
    geminiService = new gemini_1.GeminiService();
    learningService = new learning_1.LearningService(storagePath);
    commandHandler = new commands_1.CommandHandler(geminiService, learningService, context);
    // Register WebView providers
    const chatProvider = new ChatPanel_1.ChatPanelProvider(context.extensionUri, geminiService, learningService);
    const analyticsProvider = new AnalyticsPanel_1.AnalyticsPanelProvider(context.extensionUri, learningService);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider('codemuse.chatView', chatProvider));
    context.subscriptions.push(vscode.window.registerWebviewViewProvider('codemuse.analyticsView', analyticsProvider));
    // Register commands
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.refactor', () => commandHandler.refactorCode()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.explain', () => commandHandler.explainCode()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.suggest', () => commandHandler.suggestImprovement()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.generateComments', () => commandHandler.generateComments()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.debug', () => commandHandler.debugCode()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.searchGoogle', () => commandHandler.searchGoogle()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.askChatGPT', () => commandHandler.askChatGPT()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.openChat', () => {
        vscode.commands.executeCommand('codemuse.chatView.focus');
    }));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.getHelp', () => commandHandler.getHelp()));
    context.subscriptions.push(vscode.commands.registerCommand('codemuse.toggleLearning', () => commandHandler.toggleLearning()));
    // Track document changes for learning
    context.subscriptions.push(vscode.workspace.onDidChangeTextDocument(event => {
        if (!learningService.isLearningEnabled()) {
            return;
        }
        const changes = event.contentChanges;
        if (changes.length === 0) {
            return;
        }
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
    }));
    // Start session when editor opens
    const startSession = () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            learningService.startSession(editor.document.languageId);
        }
    };
    startSession();
    context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(editor => {
        if (editor && learningService.isLearningEnabled()) {
            learningService.endSession();
            learningService.startSession(editor.document.languageId);
        }
    }));
    // Listen for configuration changes
    context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(event => {
        if (event.affectsConfiguration('codemuse.geminiApiKey') ||
            event.affectsConfiguration('codemuse.modelName')) {
            geminiService.refresh();
        }
        if (event.affectsConfiguration('codemuse.learningMode')) {
            const config = vscode.workspace.getConfiguration('codemuse');
            learningService.setLearningMode(config.get('learningMode', true));
        }
    }));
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
        }
        else {
            statusBarItem.text = '$(robot) CodeMuse (Paused)';
            statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        }
    };
    updateStatusBar();
    setInterval(updateStatusBar, 2000);
    vscode.window.showInformationMessage('CodeMuse is ready! Right-click selected code to get started.');
}
function deactivate() {
    if (learningService) {
        learningService.close();
    }
}
//# sourceMappingURL=extension.js.map