# CodeMuse - Quick Start Guide

## Get Running in 5 Minutes

### Step 1: Install Dependencies

```bash
cd C:\Users\Saksham\codemuse-vscode
npm install
```

### Step 2: Get Gemini API Key (Free!)

1. Go to https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key

### Step 3: Build Extension

```bash
npm run build
```

### Step 4: Install in VS Code

**Option A: Development Mode (F5)**
- Open this folder in VS Code
- Press `F5` to launch Extension Development Host
- Test immediately!

**Option B: Install as VSIX**
```bash
npm run package
code --install-extension codemuse-1.0.0.vsix
```

### Step 5: Configure API Key

1. Open VS Code Settings (`Ctrl+,`)
2. Search "CodeMuse"
3. Paste your API key in `codemuse.geminiApiKey`

### Step 6: Try It Out!

1. Open any code file
2. Select a few lines of code
3. Right-click → **CodeMuse: Explain Code**
4. Watch the magic happen!

## Key Features to Try

1. **Refactor** - Select code → Right-click → CodeMuse: Refactor Code
2. **Chat** - Press `Ctrl+Shift+C` → Ask "How does this function work?"
3. **Stuck Mode** - Press `Ctrl+Shift+H` when debugging
4. **Analytics** - Click CodeMuse icon in Activity Bar → Learning Analytics tab

## Common Issues

**"Gemini API key not configured"**
→ Go to Settings and add your API key

**Commands not showing**
→ Make sure you've selected code before right-clicking

**Extension not loading**
→ Reload VS Code: `Ctrl+Shift+P` → "Reload Window"

## Next Steps

- Check README.md for full documentation
- Customize settings (model choice, offline mode, etc.)
- Export your learning report: Analytics tab → Export Button

---

**Happy Coding with CodeMuse!**
