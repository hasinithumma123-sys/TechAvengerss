# Git Upload Instructions for Style Sense-AI

## Problem
Git is not installed or not found in your system PATH.

## Solutions

### Option 1: Install Git (Recommended)

1. **Download Git for Windows**
   - Visit: https://git-scm.com/download/win
   - Download the latest version

2. **Install Git**
   - Run the installer
   - Use default settings
   - Make sure "Git from the command line and also from 3rd-party software" is selected

3. **Verify Installation**
   ```powershell
   git --version
   ```

4. **Run the Upload Commands**
   ```bash
   cd c:\Users\HP\.gemini\antigravity\playground\cobalt-magnetar
   git init
   git add .
   git commit -m "first commit - Style Sense-AI Fashion Stylist"
   git branch -M main
   git remote add origin https://github.com/hasinithumma123-sys/TechAvengerss.git
   git push -u origin main
   ```

### Option 2: Use GitHub Desktop (Easiest)

1. **Download GitHub Desktop**
   - Visit: https://desktop.github.com/
   - Install the application

2. **Sign In**
   - Open GitHub Desktop
   - Sign in with your GitHub account

3. **Add Repository**
   - Click "File" → "Add local repository"
   - Browse to: `c:\Users\HP\.gemini\antigravity\playground\cobalt-magnetar`
   - Click "Add repository"

4. **Publish to GitHub**
   - Click "Publish repository"
   - Repository name: `TechAvengerss`
   - Uncheck "Keep this code private" (if you want it public)
   - Click "Publish repository"

### Option 3: Manual Upload via GitHub Web

1. **Create Repository**
   - Go to: https://github.com/new
   - Repository name: `TechAvengerss`
   - Click "Create repository"

2. **Upload Files**
   - Click "uploading an existing file"
   - Drag and drop these files:
     - `index.html`
     - `styles.css`
     - `app.js`
     - `stylist-engine.js`
     - `storage.js`
     - `test-images.html`
     - `README.md`
   - Commit message: "Initial commit - Style Sense-AI"
   - Click "Commit changes"

## Files to Upload

Essential files for the project:
- ✅ `index.html` - Main application
- ✅ `styles.css` - All styling
- ✅ `app.js` - Application logic
- ✅ `stylist-engine.js` - AI engine
- ✅ `storage.js` - Data persistence
- ✅ `README.md` - Project documentation
- ✅ `test-images.html` - Image verification

Optional (can exclude):
- ❌ `node_modules/` - Not needed for pure HTML/CSS/JS
- ❌ `src/` - Old React files (not used)
- ❌ `.gitignore` - Can create new one

## Recommended .gitignore

Create a `.gitignore` file with:
```
node_modules/
.DS_Store
*.log
.vscode/
.idea/
```

## After Upload

Your repository will be available at:
https://github.com/hasinithumma123-sys/TechAvengerss

To enable GitHub Pages (free hosting):
1. Go to repository Settings
2. Click "Pages" in sidebar
3. Source: Deploy from branch
4. Branch: main, folder: / (root)
5. Click Save

Your app will be live at:
https://hasinithumma123-sys.github.io/TechAvengerss/
