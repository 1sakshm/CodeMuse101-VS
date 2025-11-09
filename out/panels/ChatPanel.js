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
exports.ChatPanelProvider = void 0;
const vscode = __importStar(require("vscode"));
class ChatPanelProvider {
    constructor(_extensionUri, gemini, learning) {
        this._extensionUri = _extensionUri;
        this.gemini = gemini;
        this.learning = learning;
    }
    resolveWebviewView(webviewView, context, _token) {
        this._view = webviewView;
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };
        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
        webviewView.webview.onDidReceiveMessage(async (data) => {
            switch (data.type) {
                case 'askQuestion':
                    await this.handleQuestion(data.question);
                    break;
            }
        });
    }
    async handleQuestion(question) {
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
        }
        catch (error) {
            this._view?.webview.postMessage({
                type: 'error',
                message: error.message
            });
        }
    }
    _getHtmlForWebview(webview) {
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
exports.ChatPanelProvider = ChatPanelProvider;
//# sourceMappingURL=ChatPanel.js.map