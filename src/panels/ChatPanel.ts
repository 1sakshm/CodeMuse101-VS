import * as vscode from 'vscode';
import { GeminiService } from '../utils/gemini';
import { LearningService } from '../utils/learning';

export class ChatPanelProvider implements vscode.WebviewViewProvider {
  private _view?: vscode.WebviewView;

  constructor(
    private readonly _extensionUri: vscode.Uri,
    private readonly gemini: GeminiService,
    private readonly learning: LearningService
  ) {}

  public resolveWebviewView(
    webviewView: vscode.WebviewView,
    context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken
  ) {
    this._view = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri]
    };

    webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

    webviewView.webview.onDidReceiveMessage(async data => {
      switch (data.type) {
        case 'askQuestion':
          await this.handleQuestion(data.question);
          break;
      }
    });
  }

  private async handleQuestion(question: string) {
    try {
      const editor = vscode.window.activeTextEditor;
      const code = editor ? editor.document.getText() : undefined;
      const language = editor ? editor.document.languageId : undefined;

      const answer = await this.gemini.answerQuestion(question, code, language);

      this._view?.webview.postMessage({
        type: 'answer',
        question,
        answer
      });
    } catch (error: any) {
      this._view?.webview.postMessage({
        type: 'error',
        message: error.message
      });
    }
  }

  private _getHtmlForWebview(webview: vscode.Webview) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeMuse Chat</title>
  <style>
    body {
      padding: 10px;
      font-family: var(--vscode-font-family);
      color: var(--vscode-foreground);
    }
    #messages {
      height: calc(100vh - 100px);
      overflow-y: auto;
      margin-bottom: 10px;
      padding: 10px;
      border: 1px solid var(--vscode-panel-border);
      border-radius: 4px;
    }
    .message {
      margin: 10px 0;
      padding: 10px;
      border-radius: 4px;
    }
    .question {
      background: var(--vscode-input-background);
      text-align: right;
    }
    .answer {
      background: var(--vscode-editor-background);
    }
    .error {
      background: var(--vscode-inputValidation-errorBackground);
      color: var(--vscode-inputValidation-errorForeground);
    }
    #input-container {
      display: flex;
      gap: 5px;
    }
    #question-input {
      flex: 1;
      padding: 8px;
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
    }
    button {
      padding: 8px 16px;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: none;
      border-radius: 3px;
      cursor: pointer;
    }
    button:hover {
      background: var(--vscode-button-hoverBackground);
    }
    .hint {
      font-size: 0.9em;
      color: var(--vscode-descriptionForeground);
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <h3>CodeMuse Chat</h3>
  <div id="messages"></div>
  <div id="input-container">
    <input type="text" id="question-input" placeholder="Ask about your code..." />
    <button onclick="askQuestion()">Ask</button>
  </div>
  <div class="hint">
    💡 Tip: Open a file to get contextual answers about your code!
  </div>

  <script>
    const vscode = acquireVsCodeApi();
    const messagesDiv = document.getElementById('messages');
    const input = document.getElementById('question-input');

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        askQuestion();
      }
    });

    function askQuestion() {
      const question = input.value.trim();
      if (!question) return;

      addMessage('question', question);
      input.value = '';

      vscode.postMessage({
        type: 'askQuestion',
        question
      });

      addMessage('answer', 'Thinking...');
    }

    function addMessage(type, text) {
      const msg = document.createElement('div');
      msg.className = 'message ' + type;
      msg.textContent = text;
      messagesDiv.appendChild(msg);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    window.addEventListener('message', event => {
      const message = event.data;

      switch (message.type) {
        case 'answer':
          const lastMsg = messagesDiv.lastChild;
          if (lastMsg && lastMsg.textContent === 'Thinking...') {
            messagesDiv.removeChild(lastMsg);
          }
          addMessage('answer', message.answer);
          break;
        case 'error':
          addMessage('error', 'Error: ' + message.message);
          break;
      }
    });
  </script>
</body>
</html>`;
  }
}
