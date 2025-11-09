import * as vscode from 'vscode';
import * as path from 'path';

/**
 * Event Log Entry Interface
 *
 * Represents a single AI assistance event for analytics tracking
 */
export interface EventLogEntry {
  command: string;           // e.g., "Refactor", "Explain", "Predict Next Lines"
  fileName: string;          // Full file path
  language: string;          // Programming language
  codeSnippet: string;       // Code that was analyzed (truncated)
  prediction?: string;       // AI prediction/suggestion (if applicable)
  lineNumber: number;        // Line number where event occurred
  timestamp: number;         // Unix timestamp
}

/**
 * Event Logger
 *
 * Logs all AI assistance events and sends them to the backend dashboard.
 * Also maintains a local cache for offline mode and retry logic.
 *
 * Features:
 * - Sends events to remote backend API
 * - Local caching for offline scenarios
 * - Retry mechanism for failed uploads
 * - User identification via workspace/machine ID
 */
export class EventLogger {
  private pendingEvents: EventLogEntry[] = [];
  private isOnline: boolean = true;
  private userId: string = '';
  private apiEndpoint: string = '';
  private maxRetries: number = 3;
  private retryDelay: number = 5000; // 5 seconds

  constructor() {
    this.initialize();
  }

  /**
   * Initialize the event logger
   */
  private async initialize() {
    // Get or create user ID (based on machine ID or workspace)
    const config = vscode.workspace.getConfiguration('codemuse');
    this.userId = config.get<string>('userId') || await this.generateUserId();
    this.apiEndpoint = config.get<string>('dashboardApiEndpoint') || 'http://localhost:3001/api/log';

    // Check if user wants analytics
    const analyticsEnabled = config.get<boolean>('enableAnalytics', true);
    if (!analyticsEnabled) {
      console.log('CodeMuse analytics disabled by user');
      return;
    }

    // Try to flush any pending events from previous session
    await this.flushPendingEvents();

    // Set up periodic flush (every 30 seconds)
    setInterval(() => {
      this.flushPendingEvents();
    }, 30000);
  }

  /**
   * Generate a unique user ID based on machine/workspace
   */
  private async generateUserId(): Promise<string> {
    const machineId = vscode.env.machineId;
    const workspaceName = vscode.workspace.name || 'unknown';
    const userId = `${machineId}-${workspaceName}`.replace(/[^a-zA-Z0-9-_]/g, '');

    // Save it to config for future use
    const config = vscode.workspace.getConfiguration('codemuse');
    await config.update('userId', userId, vscode.ConfigurationTarget.Global);

    return userId;
  }

  /**
   * Log an event
   */
  public async logEvent(event: EventLogEntry): Promise<void> {
    // Check if analytics is enabled
    const config = vscode.workspace.getConfiguration('codemuse');
    const analyticsEnabled = config.get<boolean>('enableAnalytics', true);
    if (!analyticsEnabled) {
      return;
    }

    // Add to pending queue
    this.pendingEvents.push(event);

    // Try to send immediately if online
    if (this.isOnline) {
      await this.sendEvent(event);
    }
  }

  /**
   * Send a single event to the backend
   */
  private async sendEvent(event: EventLogEntry): Promise<boolean> {
    try {
      const payload = {
        userId: this.userId,
        ...event,
        // Sanitize file path to just show filename
        fileName: path.basename(event.fileName)
      };

      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        // Remove from pending queue if successful
        const index = this.pendingEvents.indexOf(event);
        if (index > -1) {
          this.pendingEvents.splice(index, 1);
        }
        return true;
      } else {
        console.error('Failed to send event:', response.statusText);
        this.isOnline = false;
        return false;
      }
    } catch (error) {
      console.error('Error sending event:', error);
      this.isOnline = false;
      return false;
    }
  }

  /**
   * Flush all pending events to backend
   */
  private async flushPendingEvents(): Promise<void> {
    if (this.pendingEvents.length === 0) {
      return;
    }

    // Try to send each pending event
    const eventsToFlush = [...this.pendingEvents];
    for (const event of eventsToFlush) {
      const success = await this.sendEvent(event);
      if (success) {
        console.log('Event flushed successfully');
      }
    }

    // If all events sent successfully, mark as online
    if (this.pendingEvents.length === 0) {
      this.isOnline = true;
    }
  }

  /**
   * Get current user ID
   */
  public getUserId(): string {
    return this.userId;
  }

  /**
   * Get pending events count
   */
  public getPendingEventsCount(): number {
    return this.pendingEvents.length;
  }

  /**
   * Update API endpoint
   */
  public setApiEndpoint(endpoint: string): void {
    this.apiEndpoint = endpoint;
  }

  /**
   * Clear all pending events (for testing)
   */
  public clearPendingEvents(): void {
    this.pendingEvents = [];
  }
}
