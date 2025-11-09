import Database from 'better-sqlite3';
import * as path from 'path';
import * as vscode from 'vscode';
import * as fs from 'fs';

export interface StuckEvent {
  id?: number;
  timestamp: number;
  file: string;
  line: number;
  function: string;
  context: string;
  resolved: boolean;
}

export interface CodingSession {
  id?: number;
  startTime: number;
  endTime?: number;
  filesEdited: string[];
  linesChanged: number;
  language: string;
}

export interface StyleMetrics {
  avgVariableNameLength: number;
  indentationStyle: 'tabs' | 'spaces' | 'mixed';
  indentSize: number;
  commentDensity: number; // comments per 100 lines
  avgFunctionLength: number;
  commonPatterns: string[];
}

export interface LearningAnalytics {
  totalSessions: number;
  totalTimeMinutes: number;
  stuckMoments: number;
  resolvedStuckMoments: number;
  mostEditedFiles: string[];
  styleProfile: StyleMetrics;
  recentActivity: Array<{ date: string; edits: number }>;
}

export class LearningService {
  private db: Database.Database | null = null;
  private dbPath: string;
  private currentSession: CodingSession | null = null;
  private learningEnabled: boolean = true;

  constructor(storagePath: string) {
    if (!storagePath || typeof storagePath !== 'string') {
      throw new Error(`Invalid storage path: ${storagePath}`);
    }
    this.dbPath = path.join(storagePath, 'codemuse-learning.db');
    this.ensureStoragePath(storagePath);
    this.initializeDatabase();
    this.loadSettings();
  }

  private ensureStoragePath(storagePath: string) {
    if (!fs.existsSync(storagePath)) {
      fs.mkdirSync(storagePath, { recursive: true });
    }
  }

  private initializeDatabase() {
    try {
      this.db = new Database(this.dbPath);

      // Create tables
      this.db.exec(`
        CREATE TABLE IF NOT EXISTS sessions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          startTime INTEGER NOT NULL,
          endTime INTEGER,
          filesEdited TEXT,
          linesChanged INTEGER DEFAULT 0,
          language TEXT
        );

        CREATE TABLE IF NOT EXISTS stuck_events (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          timestamp INTEGER NOT NULL,
          file TEXT NOT NULL,
          line INTEGER NOT NULL,
          function TEXT,
          context TEXT,
          resolved INTEGER DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS style_metrics (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          timestamp INTEGER NOT NULL,
          language TEXT,
          avgVariableNameLength REAL,
          indentationStyle TEXT,
          indentSize INTEGER,
          commentDensity REAL,
          avgFunctionLength REAL,
          sampleCode TEXT
        );

        CREATE TABLE IF NOT EXISTS edits (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          sessionId INTEGER,
          timestamp INTEGER NOT NULL,
          file TEXT,
          linesAdded INTEGER,
          linesDeleted INTEGER,
          FOREIGN KEY(sessionId) REFERENCES sessions(id)
        );

        CREATE INDEX IF NOT EXISTS idx_sessions_time ON sessions(startTime);
        CREATE INDEX IF NOT EXISTS idx_stuck_timestamp ON stuck_events(timestamp);
        CREATE INDEX IF NOT EXISTS idx_edits_session ON edits(sessionId);
      `);
    } catch (error) {
      console.error('Failed to initialize database:', error);
    }
  }

  private loadSettings() {
    const config = vscode.workspace.getConfiguration('codemuse');
    this.learningEnabled = config.get<boolean>('learningMode', true);
  }

  public setLearningMode(enabled: boolean) {
    this.learningEnabled = enabled;
  }

  public isLearningEnabled(): boolean {
    return this.learningEnabled;
  }

  // Session management
  public startSession(language: string) {
    if (!this.learningEnabled || !this.db) {return;}

    this.currentSession = {
      startTime: Date.now(),
      filesEdited: [],
      linesChanged: 0,
      language
    };

    const stmt = this.db.prepare(
      'INSERT INTO sessions (startTime, language) VALUES (?, ?)'
    );
    const result = stmt.run(this.currentSession.startTime, language);
    this.currentSession.id = result.lastInsertRowid as number;
  }

  public endSession() {
    if (!this.currentSession || !this.db) {return;}

    const stmt = this.db.prepare(
      'UPDATE sessions SET endTime = ?, filesEdited = ?, linesChanged = ? WHERE id = ?'
    );
    stmt.run(
      Date.now(),
      JSON.stringify(this.currentSession.filesEdited),
      this.currentSession.linesChanged,
      this.currentSession.id
    );

    this.currentSession = null;
  }

  public trackEdit(file: string, linesAdded: number, linesDeleted: number) {
    if (!this.learningEnabled || !this.db || !this.currentSession) {return;}

    // Update current session
    if (!this.currentSession.filesEdited.includes(file)) {
      this.currentSession.filesEdited.push(file);
    }
    this.currentSession.linesChanged += linesAdded + linesDeleted;

    // Log edit
    const stmt = this.db.prepare(
      'INSERT INTO edits (sessionId, timestamp, file, linesAdded, linesDeleted) VALUES (?, ?, ?, ?, ?)'
    );
    stmt.run(
      this.currentSession.id,
      Date.now(),
      file,
      linesAdded,
      linesDeleted
    );
  }

  // Stuck events
  public logStuckEvent(file: string, line: number, functionName: string, context: string): number {
    if (!this.learningEnabled || !this.db) {return -1;}

    const stmt = this.db.prepare(
      'INSERT INTO stuck_events (timestamp, file, line, function, context, resolved) VALUES (?, ?, ?, ?, ?, 0)'
    );
    const result = stmt.run(Date.now(), file, line, functionName, context);
    return result.lastInsertRowid as number;
  }

  public markStuckResolved(id: number) {
    if (!this.db) {return;}

    const stmt = this.db.prepare('UPDATE stuck_events SET resolved = 1 WHERE id = ?');
    stmt.run(id);
  }

  public getRecentStuckEvents(limit: number = 10): StuckEvent[] {
    if (!this.db) {return [];}

    const stmt = this.db.prepare(
      'SELECT * FROM stuck_events ORDER BY timestamp DESC LIMIT ?'
    );
    return stmt.all(limit) as StuckEvent[];
  }

  // Style analysis
  public analyzeStyle(code: string, language: string): StyleMetrics {
    const lines = code.split('\n');
    const nonEmptyLines = lines.filter(l => l.trim().length > 0);

    // Variable name analysis
    const variablePattern = /\b(?:const|let|var|function|class|def|fn)\s+([a-zA-Z_][a-zA-Z0-9_]*)/g;
    const variables: string[] = [];
    let match;
    while ((match = variablePattern.exec(code)) !== null) {
      variables.push(match[1]);
    }
    const avgVariableNameLength = variables.length > 0
      ? variables.reduce((sum, v) => sum + v.length, 0) / variables.length
      : 0;

    // Indentation analysis
    const indentedLines = lines.filter(l => /^\s+/.test(l));
    const hasTabsLines = indentedLines.filter(l => l.startsWith('\t')).length;
    const hasSpaceLines = indentedLines.filter(l => l.startsWith(' ')).length;

    let indentationStyle: 'tabs' | 'spaces' | 'mixed' = 'spaces';
    if (hasTabsLines > hasSpaceLines * 2) {
      indentationStyle = 'tabs';
    } else if (hasSpaceLines > 0 && hasTabsLines > 0) {
      indentationStyle = 'mixed';
    }

    // Detect indent size for spaces
    const spaceIndents = indentedLines
      .filter(l => l.startsWith(' '))
      .map(l => l.match(/^ +/)![0].length);
    const indentSize = spaceIndents.length > 0
      ? Math.round(spaceIndents.reduce((a, b) => a + b, 0) / spaceIndents.length)
      : 2;

    // Comment density
    const commentPattern = /\/\/|\/\*|\*\/|#|<!--|-->/g;
    const commentMatches = code.match(commentPattern) || [];
    const commentDensity = (commentMatches.length / nonEmptyLines.length) * 100;

    // Function length (simplified)
    const functionPattern = /function\s+\w+|=>\s*{|def\s+\w+|fn\s+\w+/g;
    const functions = code.match(functionPattern) || [];
    const avgFunctionLength = functions.length > 0 ? nonEmptyLines.length / functions.length : 0;

    return {
      avgVariableNameLength,
      indentationStyle,
      indentSize,
      commentDensity,
      avgFunctionLength,
      commonPatterns: [] // Could be expanded
    };
  }

  public saveStyleMetrics(language: string, metrics: StyleMetrics, sampleCode: string) {
    if (!this.learningEnabled || !this.db) {return;}

    const stmt = this.db.prepare(`
      INSERT INTO style_metrics
      (timestamp, language, avgVariableNameLength, indentationStyle, indentSize, commentDensity, avgFunctionLength, sampleCode)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      Date.now(),
      language,
      metrics.avgVariableNameLength,
      metrics.indentationStyle,
      metrics.indentSize,
      metrics.commentDensity,
      metrics.avgFunctionLength,
      sampleCode
    );
  }

  public getStyleProfile(language?: string): StyleMetrics | null {
    if (!this.db) {return null;}

    const query = language
      ? 'SELECT * FROM style_metrics WHERE language = ? ORDER BY timestamp DESC LIMIT 20'
      : 'SELECT * FROM style_metrics ORDER BY timestamp DESC LIMIT 20';

    const stmt = language ? this.db.prepare(query) : this.db.prepare(query);
    const rows = language ? stmt.all(language) : stmt.all();

    if (rows.length === 0) {return null;}

    // Average recent style metrics
    interface MetricsAcc {
      avgVariableNameLength: number;
      indentSize: number;
      commentDensity: number;
      avgFunctionLength: number;
    }

    const avgMetrics = rows.reduce<MetricsAcc>((acc, row: any) => {
      acc.avgVariableNameLength += row.avgVariableNameLength || 0;
      acc.indentSize += row.indentSize || 0;
      acc.commentDensity += row.commentDensity || 0;
      acc.avgFunctionLength += row.avgFunctionLength || 0;
      return acc;
    }, { avgVariableNameLength: 0, indentSize: 0, commentDensity: 0, avgFunctionLength: 0 });

    const count = rows.length;
    return {
      avgVariableNameLength: avgMetrics.avgVariableNameLength / count,
      indentationStyle: (rows[0] as any).indentationStyle || 'spaces',
      indentSize: Math.round(avgMetrics.indentSize / count),
      commentDensity: avgMetrics.commentDensity / count,
      avgFunctionLength: avgMetrics.avgFunctionLength / count,
      commonPatterns: []
    };
  }

  // Analytics
  public getAnalytics(): LearningAnalytics {
    if (!this.db) {
      return {
        totalSessions: 0,
        totalTimeMinutes: 0,
        stuckMoments: 0,
        resolvedStuckMoments: 0,
        mostEditedFiles: [],
        styleProfile: {
          avgVariableNameLength: 0,
          indentationStyle: 'spaces',
          indentSize: 2,
          commentDensity: 0,
          avgFunctionLength: 0,
          commonPatterns: []
        },
        recentActivity: []
      };
    }

    // Total sessions
    const sessionsStmt = this.db.prepare('SELECT COUNT(*) as count FROM sessions');
    const totalSessions = (sessionsStmt.get() as any).count;

    // Total time
    const timeStmt = this.db.prepare(
      'SELECT SUM(endTime - startTime) as total FROM sessions WHERE endTime IS NOT NULL'
    );
    const totalTimeMs = (timeStmt.get() as any).total || 0;
    const totalTimeMinutes = Math.round(totalTimeMs / 60000);

    // Stuck moments
    const stuckStmt = this.db.prepare('SELECT COUNT(*) as count, SUM(resolved) as resolved FROM stuck_events');
    const stuckData = stuckStmt.get() as any;
    const stuckMoments = stuckData.count;
    const resolvedStuckMoments = stuckData.resolved || 0;

    // Most edited files
    const filesStmt = this.db.prepare(`
      SELECT file, COUNT(*) as count
      FROM edits
      GROUP BY file
      ORDER BY count DESC
      LIMIT 5
    `);
    const mostEditedFiles = (filesStmt.all() as any[]).map(row => row.file);

    // Style profile
    const styleProfile = this.getStyleProfile() || {
      avgVariableNameLength: 0,
      indentationStyle: 'spaces' as const,
      indentSize: 2,
      commentDensity: 0,
      avgFunctionLength: 0,
      commonPatterns: []
    };

    // Recent activity (last 7 days)
    const now = Date.now();
    const sevenDaysAgo = now - (7 * 24 * 60 * 60 * 1000);
    const activityStmt = this.db.prepare(`
      SELECT DATE(timestamp/1000, 'unixepoch') as date, COUNT(*) as edits
      FROM edits
      WHERE timestamp >= ?
      GROUP BY date
      ORDER BY date DESC
    `);
    const recentActivity = activityStmt.all(sevenDaysAgo) as Array<{ date: string; edits: number }>;

    return {
      totalSessions,
      totalTimeMinutes,
      stuckMoments,
      resolvedStuckMoments,
      mostEditedFiles,
      styleProfile,
      recentActivity
    };
  }

  // Export learning data
  public exportToMarkdown(): string {
    const analytics = this.getAnalytics();
    const recentStuck = this.getRecentStuckEvents(5);

    let markdown = `# CodeMuse Learning Report\n\n`;
    markdown += `Generated: ${new Date().toLocaleString()}\n\n`;
    markdown += `## Overview\n\n`;
    markdown += `- **Total Sessions**: ${analytics.totalSessions}\n`;
    markdown += `- **Total Time**: ${analytics.totalTimeMinutes} minutes\n`;
    markdown += `- **Stuck Moments**: ${analytics.stuckMoments} (${analytics.resolvedStuckMoments} resolved)\n\n`;

    markdown += `## Coding Style Profile\n\n`;
    markdown += `- **Avg Variable Name Length**: ${analytics.styleProfile.avgVariableNameLength.toFixed(1)} characters\n`;
    markdown += `- **Indentation**: ${analytics.styleProfile.indentationStyle} (${analytics.styleProfile.indentSize} ${analytics.styleProfile.indentationStyle === 'spaces' ? 'spaces' : 'tabs'})\n`;
    markdown += `- **Comment Density**: ${analytics.styleProfile.commentDensity.toFixed(1)} per 100 lines\n`;
    markdown += `- **Avg Function Length**: ${analytics.styleProfile.avgFunctionLength.toFixed(1)} lines\n\n`;

    markdown += `## Most Edited Files\n\n`;
    analytics.mostEditedFiles.forEach((file, i) => {
      markdown += `${i + 1}. ${file}\n`;
    });

    markdown += `\n## Recent Stuck Moments\n\n`;
    recentStuck.forEach((stuck) => {
      markdown += `- **${stuck.file}:${stuck.line}** (${new Date(stuck.timestamp).toLocaleString()})\n`;
      markdown += `  ${stuck.resolved ? '✅ Resolved' : '⏳ Unresolved'}\n\n`;
    });

    return markdown;
  }

  public close() {
    if (this.currentSession) {
      this.endSession();
    }
    if (this.db) {
      this.db.close();
    }
  }
}
