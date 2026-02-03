# Valentine Surprise Site 🌹

A beautiful, interactive, and personalized website to ask someone to be your Valentine. 

## ✨ Features
- **Premium Design**: Soft pink aesthetic with glassmorphism and floating heart animations.
- **Interactive "No" Button**: A playful button that glides away on hover or touch, making it impossible to say no.
- **Our Story**: A personalized timeline of special moments.
- **Full-Stack Integration**: Uses a FastAPI backend to record "Yes" responses.

## 🚀 How to Run Locally

### 1. Prerequisites
- Python 3.7+ installed.

### 2. Setup
1. Clone this repository (once uploaded).
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### 3. Start the Backend
```bash
python main.py
```

### 4. Open the Site
Double-click `index.html` in your browser.

## 🌐 Deployment Details

If you are seeing "Detail not found" or "404 Error":
1. **Root Directory**: Ensure you upload the *contents* of the `valentine` folder to your repository, not the folder itself. Your `index.html` should be at the very top level.
2. **Backend**: The "Yes" counter requires the Python server to be hosted. If you are only using GitHub Pages, the counter will not work but the site will still look beautiful!

### Deploying to Vercel
Vercel is the best way to host this. It will automatically detect the `index.html`. For the backend to work on Vercel, you'll need to move `main.py` logic into a `/api` folder (Vercel Serverless Functions).
