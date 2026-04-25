This Deployment.md covers your current "CLI bypass" workflow and the upcoming steps for your backend and database.
## 🚀 Deployment Guide: UnFold
This project uses a Vercel CLI Workaround to allow private Organization repositories to run on the Vercel Hobby (Free) plan.
## 1. Frontend Deployment (Vercel CLI)
Since the repository is owned by an Organization, automatic GitHub-to-Vercel deployments are disabled (requires Pro). We deploy manually from the terminal.
## Initial Setup

   1. Install CLI: npm i -g vercel
   2. Login: vercel login (Use personal account)
   3. Link: vercel link
   * Scope: Choose your personal username (e.g., mostafa-nasser).
      * Link to existing: yes (if project exists) or no (to create new).
   
## Deploying Changes
Whenever you finish a feature or merge a branch locally:

# Push code to GitHub for the team
git add .
git commit -m "feat: description"
git push origin <branch-name>
# Push code to the Live Site
vercel --prod

------------------------------
## 2. Moving to MongoDB Atlas (Production DB)
When you are ready to move from local Compass to the cloud:

   1. Create Cluster: Create a FREE Shared Cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
   2. Network Access: Under "Network Access", add IP 0.0.0.0/0 (Allows Vercel/Render to connect).
   3. Get Connection String: Copy the mongodb+srv://... URL.
   4. Update Backend: Replace your local connection string in your backend .env.

------------------------------
## 3. Environment Variables (.env)
NEVER commit .env files to GitHub.
## Local Development

* Keep your secrets in .env (Backend) or .env.local (Frontend).
* These files are ignored by Git.

## Production (Live Site)

* Frontend (Vercel): Go to Vercel Dashboard > Settings > Environment Variables. Add your NEXT_PUBLIC_API_URL there.
* Backend (Render/Railway): Go to your hosting dashboard > Environment Variables. Add your MONGODB_URI and PORT there.

------------------------------
## 4. Backend Deployment (Free Tier)
Since the backend is also in an Organization repo:

   1. Option A: Use the same CLI trick if the provider supports it (e.g., render-cli).
   2. Option B: Temporarily Transfer the repo to your personal GitHub account, connect it to Render/Railway for automatic deploys, and leave it there.

------------------------------
## 🛠 To-Do List (Mostafa)

* Frontend: Run vercel --prod after every major merge.
* Backend: Setup MongoDB Atlas and update the connection logic.
* Integration: Ensure the Frontend NEXT_PUBLIC_API_URL points to the live Backend URL, not localhost:5000.

