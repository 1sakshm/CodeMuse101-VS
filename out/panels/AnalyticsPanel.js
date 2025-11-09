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
exports.AnalyticsPanelProvider = void 0;
const vscode = __importStar(require("vscode"));
class AnalyticsPanelProvider {
    constructor(_extensionUri, learning) {
        this._extensionUri = _extensionUri;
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
                case 'refresh':
                    this.updateAnalytics();
                    break;
                case 'export':
                    this.exportReport();
                    break;
            }
        });
        // Initial load
        this.updateAnalytics();
    }
    updateAnalytics() {
        const analytics = this.learning.getAnalytics();
        this._view?.webview.postMessage({
            type: 'analytics',
            data: analytics
        });
    }
    async exportReport() {
        const markdown = this.learning.exportToMarkdown();
        const doc = await vscode.workspace.openTextDocument({
            content: markdown,
            language: 'markdown'
        });
        await vscode.window.showTextDocument(doc);
    }
    _getHtmlForWebview(webview) {
        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Learning Analytics</title>
  <style>
    body {
      padding: 15px;
      font-family: var(--vscode-font-family);
      color: var(--vscode-foreground);
    }
    h3 {
      margin-top: 0;
      border-bottom: 1px solid var(--vscode-panel-border);
      padding-bottom: 10px;
    }
    .stat-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin: 15px 0;
    }
    .stat-card {
      background: var(--vscode-editor-background);
      padding: 15px;
      border-radius: 4px;
      border: 1px solid var(--vscode-panel-border);
    }
    .stat-value {
      font-size: 1.8em;
      font-weight: bold;
      color: var(--vscode-textLink-foreground);
    }
    .stat-label {
      font-size: 0.9em;
      color: var(--vscode-descriptionForeground);
      margin-top: 5px;
    }
    .section {
      margin: 20px 0;
    }
    .section-title {
      font-weight: bold;
      margin-bottom: 10px;
      color: var(--vscode-editor-foreground);
    }
    .metric {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid var(--vscode-widget-border);
    }
    .metric-label {
      color: var(--vscode-descriptionForeground);
    }
    .metric-value {
      font-weight: 500;
    }
    button {
      width: 100%;
      padding: 10px;
      margin: 5px 0;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: none;
      border-radius: 3px;
      cursor: pointer;
      font-size: 0.9em;
    }
    button:hover {
      background: var(--vscode-button-hoverBackground);
    }
    .file-list {
      list-style: none;
      padding: 0;
    }
    .file-list li {
      padding: 5px 0;
      font-size: 0.9em;
      color: var(--vscode-editor-foreground);
    }
  </style>
</head>
<body>
  <h3>Learning Analytics</h3>

  <div class="stat-grid">
    <div class="stat-card">
      <div class="stat-value" id="total-sessions">0</div>
      <div class="stat-label">Sessions</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" id="total-time">0</div>
      <div class="stat-label">Minutes</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" id="stuck-moments">0</div>
      <div class="stat-label">Stuck Moments</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" id="resolved-stuck">0</div>
      <div class="stat-label">Resolved</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Coding Style Profile</div>
    <div class="metric">
      <span class="metric-label">Avg Variable Length</span>
      <span class="metric-value" id="var-length">-</span>
    </div>
    <div class="metric">
      <span class="metric-label">Indentation</span>
      <span class="metric-value" id="indentation">-</span>
    </div>
    <div class="metric">
      <span class="metric-label">Comment Density</span>
      <span class="metric-value" id="comment-density">-</span>
    </div>
    <div class="metric">
      <span class="metric-label">Avg Function Length</span>
      <span class="metric-value" id="func-length">-</span>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Most Edited Files</div>
    <ul class="file-list" id="file-list">
      <li>No files yet</li>
    </ul>
  </div>

  <button onclick="refresh()">Refresh</button>
  <button onclick="exportReport()">Export Report</button>

  <script>
    const vscode = acquireVsCodeApi();

    function refresh() {
      vscode.postMessage({ type: 'refresh' });
    }

    function exportReport() {
      vscode.postMessage({ type: 'export' });
    }

    window.addEventListener('message', event => {
      const message = event.data;

      if (message.type === 'analytics') {
        const data = message.data;

        document.getElementById('total-sessions').textContent = data.totalSessions;
        document.getElementById('total-time').textContent = data.totalTimeMinutes;
        document.getElementById('stuck-moments').textContent = data.stuckMoments;
        document.getElementById('resolved-stuck').textContent = data.resolvedStuckMoments;

        const style = data.styleProfile;
        document.getElementById('var-length').textContent = style.avgVariableNameLength.toFixed(1) + ' chars';
        document.getElementById('indentation').textContent = style.indentationStyle + ' (' + style.indentSize + ')';
        document.getElementById('comment-density').textContent = style.commentDensity.toFixed(1) + '/100 lines';
        document.getElementById('func-length').textContent = style.avgFunctionLength.toFixed(1) + ' lines';

        const fileList = document.getElementById('file-list');
        if (data.mostEditedFiles.length > 0) {
          fileList.innerHTML = data.mostEditedFiles.map(file =>
            '<li>' + file.split(/[\\/]/).pop() + '</li>'
          ).join('');
        }
      }
    });
  </script>
</body>
</html>`;
    }
}
exports.AnalyticsPanelProvider = AnalyticsPanelProvider;
//# sourceMappingURL=AnalyticsPanel.js.map