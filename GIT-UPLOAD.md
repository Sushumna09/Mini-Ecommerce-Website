# Upload this project to your Git (GitHub / GitLab / etc.)

Follow these steps **in order**. Run them in a terminal (PowerShell, Command Prompt, or Git Bash) from the **project root** (the folder that contains this file).

---

## Step 1: Open terminal in project folder

```powershell
cd "c:\Users\Sushumna\OneDrive\Desktop\project new"
```

---

## Step 2: Initialize Git and make first commit

**If Git is in your PATH:**

```bash
git init
git add .
git status
git commit -m "Initial commit: C++ Library, Mini E-commerce, Standalone (INR)"
git branch -M main
```

**If you use Git Bash or “Git for Windows”:**  
Open **Git Bash**, then:

```bash
cd "/c/Users/Sushumna/OneDrive/Desktop/project new"
git init
git add .
git commit -m "Initial commit: C++ Library, Mini E-commerce, Standalone (INR)"
git branch -M main
```

---

## Step 3: Create a new repository on GitHub (if you don’t have one)

1. Go to [https://github.com/new](https://github.com/new)
2. Set **Repository name** (e.g. `project-new` or `dsa-ecommerce`)
3. Choose **Public**
4. Do **not** add a README, .gitignore, or license (we already have them)
5. Click **Create repository**

---

## Step 4: Connect this folder to your repo and push

Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

**Example:**

```bash
git remote add origin https://github.com/Sushumna/project-new.git
git push -u origin main
```

If GitHub asks for login, use your GitHub username and a **Personal Access Token** (not your password).  
Create a token: GitHub → Settings → Developer settings → Personal access tokens.

---

## Step 5: Done

Your project is now on GitHub. To push future changes:

```bash
git add .
git commit -m "Your message"
git push
```

---

## If “git” is not recognized

Install **Git for Windows**: [https://git-scm.com/download/win](https://git-scm.com/download/win)  
During setup, choose “Git from the command line and also from 3rd-party software”.  
Then **close and reopen** your terminal and run the commands again.
