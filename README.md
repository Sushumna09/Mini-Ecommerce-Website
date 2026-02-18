# Project — DSA & Mini E-commerce

This repository contains:

1. **Library Management System (C++)** — Arrays, Strings, Linked List  
   - `main.cpp`, `include/`, `src/`  
   - Build: see `build.bat` or `CMakeLists.txt`

2. **Mini E-commerce (Node.js)** — Product catalog (array), Cart (linked list), SQL orders, Frontend  
   - `mini-ecommerce/`  
   - Run: `cd mini-ecommerce && npm install && npm start`  
   - Currency: Indian Rupees (₹)

3. **E-commerce Standalone (no Node.js)** — Same app, runs 100% in browser  
   - `ecommerce-standalone/`  
   - Open `ecommerce-standalone/index.html` in a browser  
   - Currency: Indian Rupees (₹)

## Quick start

- **C++ Library:** `build.bat` or `g++ -std=c++17 -I. main.cpp src/MyString.cpp src/Book.cpp src/Library.cpp -o library_app`
- **Mini E-commerce (with server):** `cd mini-ecommerce && npm install && npm start` then open http://localhost:3000
- **Standalone (no server):** Open `ecommerce-standalone/index.html` in your browser

## Git — upload to your repo

From the project root (folder containing this README):

```bash
git init
git add .
git commit -m "Initial commit: C++ Library, Mini E-commerce, Standalone app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repository name.  
If the repo already exists on GitHub, create it first (empty, no README), then run the commands above.
