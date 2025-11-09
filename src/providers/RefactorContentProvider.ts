import * as vscode from 'vscode';

export class RefactorContentProvider implements vscode.TextDocumentContentProvider {
  private refactoredContent = new Map<string, string>();

  // Event emitter for content changes
  private _onDidChange = new vscode.EventEmitter<vscode.Uri>();
  readonly onDidChange = this._onDidChange.event;

  /**
   * Store refactored code content for a specific URI
   */
  public setContent(uri: vscode.Uri, content: string): void {
    this.refactoredContent.set(uri.toString(), content);
    this._onDidChange.fire(uri);
  }

  /**
   * Provide the text content for a virtual document
   */
  provideTextDocumentContent(uri: vscode.Uri): string {
    const content = this.refactoredContent.get(uri.toString());
    return content || '// No refactored content available';
  }

  /**
   * Clear stored content
   */
  public clear(): void {
    this.refactoredContent.clear();
  }
}
