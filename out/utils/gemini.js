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
exports.GeminiService = void 0;
const generative_ai_1 = require("@google/generative-ai");
const vscode = __importStar(require("vscode"));
class GeminiService {
    constructor() {
        this.genAI = null;
        this.model = null;
        this.initialize();
    }
    initialize() {
        const config = vscode.workspace.getConfiguration('codemuse');
        const apiKey = config.get('geminiApiKey');
        if (apiKey && apiKey.trim()) {
            this.genAI = new generative_ai_1.GoogleGenerativeAI(apiKey);
            const modelName = config.get('modelName') || 'gemini-1.5-flash';
            this.model = this.genAI.getGenerativeModel({ model: modelName });
        }
    }
    isConfigured() {
        return this.model !== null;
    }
    async refactorCode(code, language, styleHints) {
        if (!this.isConfigured()) {
            throw new Error('Gemini API key not configured. Please set it in settings.');
        }
        const prompt = `You are a code refactoring assistant. Analyze and refactor the following ${language} code.

${styleHints ? `User's coding style preferences:
- Variable naming: ${styleHints.avgVariableNameLength || 'N/A'} chars average
- Indentation: ${styleHints.indentationStyle || 'N/A'}
- Comments: ${styleHints.commentDensity || 'N/A'}
` : ''}

Code to refactor:
\`\`\`${language}
${code}
\`\`\`

Provide:
1. Refactored code that improves readability, performance, or maintainability
2. A brief explanation of changes

Format your response as:
REFACTORED:
[refactored code here]

EXPLANATION:
[explanation here]`;
        const result = await this.model.generateContent(prompt);
        const response = result.response;
        const text = response.text();
        return this.parseRefactorResponse(text, code);
    }
    parseRefactorResponse(text, original) {
        const refactoredMatch = text.match(/REFACTORED:\s*([\s\S]*?)(?=EXPLANATION:|$)/);
        const explanationMatch = text.match(/EXPLANATION:\s*([\s\S]*?)$/);
        let refactored = refactoredMatch ? refactoredMatch[1].trim() : text;
        // Remove code fence markers if present
        refactored = refactored.replace(/^```[\w]*\n/, '').replace(/\n```$/, '').trim();
        const explanation = explanationMatch ? explanationMatch[1].trim() : 'Code refactored for better readability and maintainability.';
        return {
            original,
            refactored,
            explanation
        };
    }
    async explainCode(code, language) {
        if (!this.isConfigured()) {
            throw new Error('Gemini API key not configured. Please set it in settings.');
        }
        const prompt = `You are a code explanation assistant. Explain the following ${language} code in plain English.

Code:
\`\`\`${language}
${code}
\`\`\`

Provide:
1. A one-sentence summary
2. Detailed step-by-step explanation (bullet points)
3. Complexity assessment (simple/moderate/complex)

Format:
SUMMARY: [one sentence]
DETAILS:
- [detail 1]
- [detail 2]
COMPLEXITY: [simple|moderate|complex]`;
        const result = await this.model.generateContent(prompt);
        const response = result.response;
        const text = response.text();
        return this.parseExplanationResponse(text);
    }
    parseExplanationResponse(text) {
        const summaryMatch = text.match(/SUMMARY:\s*(.+?)(?=\n|$)/);
        const detailsMatch = text.match(/DETAILS:\s*([\s\S]*?)(?=COMPLEXITY:|$)/);
        const complexityMatch = text.match(/COMPLEXITY:\s*(simple|moderate|complex)/i);
        const summary = summaryMatch ? summaryMatch[1].trim() : 'This code performs specific operations.';
        const detailsText = detailsMatch ? detailsMatch[1].trim() : text;
        const details = detailsText
            .split('\n')
            .filter(line => line.trim().startsWith('-') || line.trim().startsWith('•'))
            .map(line => line.replace(/^[-•]\s*/, '').trim())
            .filter(line => line.length > 0);
        const complexity = (complexityMatch ? complexityMatch[1].toLowerCase() : 'moderate');
        return {
            summary,
            details: details.length > 0 ? details : ['The code performs its designated function.'],
            complexity
        };
    }
    async debugCode(code, language, context) {
        if (!this.isConfigured()) {
            throw new Error('Gemini API key not configured. Please set it in settings.');
        }
        const prompt = `You are a debugging assistant. Help identify potential issues and provide debugging guidance.

${context ? `Context: ${context}\n\n` : ''}Code:
\`\`\`${language}
${code}
\`\`\`

Provide:
1. Potential issues or bugs
2. Debugging suggestions
3. Next steps to resolve

Format:
ISSUE: [main issue]
SUGGESTIONS:
- [suggestion 1]
- [suggestion 2]
NEXT_STEPS:
- [step 1]
- [step 2]`;
        const result = await this.model.generateContent(prompt);
        const response = result.response;
        const text = response.text();
        return this.parseDebugResponse(text);
    }
    parseDebugResponse(text) {
        const issueMatch = text.match(/ISSUE:\s*(.+?)(?=\n|$)/);
        const suggestionsMatch = text.match(/SUGGESTIONS:\s*([\s\S]*?)(?=NEXT_STEPS:|$)/);
        const stepsMatch = text.match(/NEXT_STEPS:\s*([\s\S]*?)$/);
        const issue = issueMatch ? issueMatch[1].trim() : 'Unable to identify specific issues.';
        const suggestionsText = suggestionsMatch ? suggestionsMatch[1].trim() : '';
        const suggestions = suggestionsText
            .split('\n')
            .filter(line => line.trim().startsWith('-') || line.trim().startsWith('•'))
            .map(line => line.replace(/^[-•]\s*/, '').trim())
            .filter(line => line.length > 0);
        const stepsText = stepsMatch ? stepsMatch[1].trim() : '';
        const nextSteps = stepsText
            .split('\n')
            .filter(line => line.trim().startsWith('-') || line.trim().startsWith('•'))
            .map(line => line.replace(/^[-•]\s*/, '').trim())
            .filter(line => line.length > 0);
        return {
            issue,
            suggestions: suggestions.length > 0 ? suggestions : ['Review the code logic carefully', 'Check for edge cases'],
            nextSteps: nextSteps.length > 0 ? nextSteps : ['Add console.log statements', 'Use a debugger']
        };
    }
    async suggestImprovement(code, language) {
        if (!this.isConfigured()) {
            throw new Error('Gemini API key not configured. Please set it in settings.');
        }
        const prompt = `Suggest improvements for this ${language} code. Focus on performance, readability, and best practices.

\`\`\`${language}
${code}
\`\`\`

Provide 3-5 specific, actionable improvements.`;
        const result = await this.model.generateContent(prompt);
        const response = result.response;
        return response.text();
    }
    async generateComments(code, language) {
        if (!this.isConfigured()) {
            throw new Error('Gemini API key not configured. Please set it in settings.');
        }
        const prompt = `Add clear, concise comments to this ${language} code. Follow language-specific comment conventions.

\`\`\`${language}
${code}
\`\`\`

Return the code with appropriate comments added.`;
        const result = await this.model.generateContent(prompt);
        const response = result.response;
        const text = response.text();
        // Remove code fence markers if present
        return text.replace(/^```[\w]*\n/, '').replace(/\n```$/, '').trim();
    }
    async answerQuestion(question, codeContext, language) {
        if (!this.isConfigured()) {
            throw new Error('Gemini API key not configured. Please set it in settings.');
        }
        let prompt = `You are a helpful coding assistant. Answer this question: ${question}`;
        if (codeContext && language) {
            prompt += `\n\nCode context (${language}):\n\`\`\`${language}\n${codeContext}\n\`\`\``;
        }
        const result = await this.model.generateContent(prompt);
        const response = result.response;
        return response.text();
    }
    // Reinitialize when settings change
    refresh() {
        this.initialize();
    }
}
exports.GeminiService = GeminiService;
//# sourceMappingURL=gemini.js.map