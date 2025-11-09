# CodeMuse Extension Troubleshooting Guide

## Quick Fixes (Try these first!)

### 1. **Set Your API Key**
The extension WILL NOT WORK without a Gemini API key.

**Steps:**
1. Open VS Code Settings (Ctrl+,)
2. Search for "CodeMuse"
3. Find "Gemini Api Key" setting
4. Paste your API key: `AIzaSyAVwRIuUddeGw0LJHCNBwrV4RiJNFMIpI8`
5. Reload VS Code (Ctrl+Shift+P → "Developer: Reload Window")

### 2. **Check if Extension is Activated**
1. Open VS Code
2. Look for CodeMuse icon in the Activity Bar (left sidebar)
3. If you don't see it, the extension might not be installed properly

### 3. **View Error Logs**
1. Open Output panel (Ctrl+Shift+U or View → Output)
2. Select "CodeMuse" from dropdown
3. Look for error messages
4. Copy and share the errors

### 4. **Check Developer Console**
1. Press Ctrl+Shift+I (or Help → Toggle Developer Tools)
2. Go to Console tab
3. Look for red error messages
4. Share any errors you see

## Common Issues & Solutions

### Issue: "Extension not activating"

**Solution 1:** Check package.json main entry
- Should point to `./dist/extension.js`
- Verify the file exists

**Solution 2:** Rebuild the extension
```bash
cd codemuse-vscode
npm install
npm run build
```

### Issue: "Commands not appearing"

**Solution:** Reload VS Code
1. Press Ctrl+Shift+P
2. Type "Developer: Reload Window"
3. Press Enter

### Issue: "API errors / 404 Not Found"

**Solution:** Update model name
1. Open Settings (Ctrl+,)
2. Search "CodeMuse Model"
3. Select "gemini-2.5-flash" (NOT gemini-1.5-flash)

### Issue: "Predictive completion not working"

**Possible causes:**
1. No API key set
2. Model name incorrect
3. Offline mode enabled

**Solution:**
1. Check API key is set
2. Model should be "gemini-2.5-flash"
3. Disable offline mode in settings

### Issue: "Refactor not showing diff view"

This should be fixed now with RefactorContentProvider.

**If still broken:**
1. Check if `src/providers/RefactorContentProvider.ts` exists
2. Verify it's registered in `extension.ts`
3. Rebuild: `npm run build`

### Issue: "Better-sqlite3 binding error"

**Solution:** Rebuild native modules
```bash
cd codemuse-vscode
npm rebuild better-sqlite3
```

Or delete node_modules and reinstall:
```bash
cd codemuse-vscode
rmdir /s /q node_modules
npm install
npm run build
```

## Testing Checklist

Run through this checklist:

- [ ] Extension installed from marketplace
- [ ] CodeMuse icon visible in sidebar
- [ ] API key set in settings
- [ ] Model name is "gemini-2.5-flash"
- [ ] Reload window performed
- [ ] Select some code → right-click → see CodeMuse options
- [ ] Try "Explain Code" on selected text
- [ ] Check Output panel for errors
- [ ] Check Developer Console for errors

## Manual Installation (if marketplace install fails)

If the marketplace version doesn't work, install from .vsix:

1. Build the extension:
```bash
cd C:\Users\Saksham\codemuse-vscode
npm install
npm run build
npm run package
```

2. Install the .vsix file:
- Open VS Code
- Press Ctrl+Shift+P
- Type "Extensions: Install from VSIX"
- Select the `.vsix` file created in step 1

3. Reload VS Code

## Settings to Verify

Open Settings and check these:

```json
{
  "codemuse.geminiApiKey": "AIzaSyAVwRIuUddeGw0LJHCNBwrV4RiJNFMIpI8",
  "codemuse.modelName": "gemini-2.5-flash",
  "codemuse.learningMode": true,
  "codemuse.offlineMode": false,
  "codemuse.enablePredictiveCompletion": true,
  "codemuse.enableAnalytics": true
}
```

## Getting Detailed Logs

Add this to your VS Code settings.json to enable verbose logging:

```json
{
  "codemuse.logLevel": "debug"
}
```

Then check Output → CodeMuse for detailed logs.

## Still Not Working?

Share these details:
1. VS Code version
2. Extension version (from Extensions panel)
3. Error messages from Output panel
4. Error messages from Developer Console
5. Which command you're trying to use
6. What happens when you try to use it

## Contact

If none of this helps, email: sakshamsai26@gmail.com
