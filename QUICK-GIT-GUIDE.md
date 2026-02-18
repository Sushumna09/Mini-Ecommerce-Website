# Quick Git Upload Guide

Since you already have Git installed, follow these steps:

---

## Method 1: Use the PowerShell Script (Easiest)

1. **Open PowerShell** in the project folder:
   - Right-click in the folder → "Open in Terminal" or "Open PowerShell window here"
   - Or open PowerShell and run: `cd "c:\Users\Sushumna\OneDrive\Desktop\project new"`

2. **Run the script:**
   ```powershell
   .\setup-git.ps1
   ```

3. **Follow the output** — it will tell you if you need to add a remote or can push directly.

---

## Method 2: Manual Commands (If script doesn't work)

### Step 1: Open Git Bash or Terminal

- **Option A:** Right-click in the project folder → "Git Bash Here"
- **Option B:** Open PowerShell/Command Prompt and navigate:
  ```powershell
  cd "c:\Users\Sushumna\OneDrive\Desktop\project new"
  ```

### Step 2: Initialize and Commit

```bash
git init
git add .
git commit -m "Initial commit: C++ Library, Mini E-commerce, Standalone (INR)"
git branch -M main
```

### Step 3: Create Repository on GitHub

1. Go to [https://github.com/new](https://github.com/new)
2. Repository name: `project-new` (or your choice)
3. Choose **Public** or **Private**
4. **DO NOT** check "Add a README file" (we already have one)
5. Click **Create repository**

### Step 4: Connect and Push

Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual GitHub username and repo name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/Sushumna/project-new.git
git push -u origin main
```

---

## If Git Commands Don't Work

If you see "git: command not found":

1. **Find Git installation:**
   - Usually at: `C:\Program Files\Git\bin\git.exe`
   - Or: `C:\Program Files (x86)\Git\bin\git.exe`

2. **Use full path:**
   ```powershell
   "C:\Program Files\Git\bin\git.exe" --version
   ```

3. **Or add Git to PATH:**
   - Search Windows for "Environment Variables"
   - Edit System Environment Variables → Path → Add
   - Add: `C:\Program Files\Git\bin`
   - Restart terminal

---

## After Uploading

Your project will be on GitHub! To make future changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

---

## Need Help?

- See `GIT-UPLOAD.md` for detailed instructions
- GitHub docs: https://docs.github.com/en/get-started/quickstart/create-a-repo
