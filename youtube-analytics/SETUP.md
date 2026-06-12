# YouTube Analytics Dashboard - Setup Guide for Complete Beginners

This guide will help you set up and deploy the YouTube Analytics Dashboard from scratch. We'll go through every step together.

## What You Need to Understand First

**What is this?** This is a website that analyzes YouTube channels using AI. You'll deploy it to the internet for free.

**What services will we use?** (All completely free)
- **Vercel** - Where your website will live on the internet
- **Neon** - A database to store your data
- **MongoDB Atlas** - Another database for different data
- **Upstash** - A fast storage system
- **Groq** - The AI that analyzes your YouTube data
- **Google Cloud** - To connect to YouTube

**Cost:** $0 - Everything is free

---

## Step 1: Install the Required Software on Your Computer

### 1.1 Install Git (to download the code)

**What is Git?** A tool to download code from the internet.

**For Windows:**
1. Go to https://git-scm.com/download/win
2. Click the download link
3. Run the installer
4. Click "Next" through all the options (use defaults)
5. Click "Finish"

**For Mac:**
1. Open the Terminal app (press Command + Space, type "Terminal", press Enter)
2. Type: `git --version` and press Enter
3. If it asks to install developer tools, click "Install"
4. Wait for it to finish

### 1.2 Install Node.js (to run the website)

**What is Node.js?** The software that runs the website on your computer.

**For Windows:**
1. Go to https://nodejs.org
2. Click the green "Download" button (LTS version)
3. Run the installer
4. Click "Next" through all options (use defaults)
5. Click "Finish"

**For Mac:**
1. Go to https://nodejs.org
2. Click the green "Download" button (LTS version)
3. Open the downloaded file
4. Follow the installation prompts
5. Click "Finish"

### 1.3 Verify Installation

**For Windows:**
1. Open Command Prompt (press Windows key, type "cmd", press Enter)
2. Type: `node --version` and press Enter
3. You should see a version number (like v18.x.x)
4. Type: `npm --version` and press Enter
5. You should see a version number

**For Mac:**
1. Open Terminal (Command + Space, type "Terminal", press Enter)
2. Type: `node --version` and press Enter
3. You should see a version number
4. Type: `npm --version` and press Enter
5. You should see a version number

---

## Step 2: Create a GitHub Account (if you don't have one)

**What is GitHub?** A website where code is stored. We need it to deploy.

1. Go to https://github.com
2. Click "Sign up"
3. Enter your email, create a password, choose a username
4. Complete the signup process
5. Verify your email address

---

## Step 3: Download the Project Code

**For Windows:**
1. Open Command Prompt
2. Type: `cd desktop` and press Enter (this goes to your desktop)
3. Type: `git clone https://github.com/your-username/youtube-analytics.git` and press Enter
   - Note: Replace `your-username` with the actual GitHub username of the repository owner
4. Type: `cd youtube-analytics` and press Enter

**For Mac:**
1. Open Terminal
2. Type: `cd desktop` and press Enter
3. Type: `git clone https://github.com/your-username/youtube-analytics.git` and press Enter
   - Note: Replace `your-username` with the actual GitHub username of the repository owner
4. Type: `cd youtube-analytics` and press Enter

---

## Step 4: Install the Project Dependencies

**What are dependencies?** Extra software packages this project needs to work.

**For Windows:**
1. In Command Prompt (you should still be in the youtube-analytics folder)
2. Type: `npm install` and press Enter
3. Wait for this to finish (may take 1-2 minutes)
4. When you see the command prompt again, it's done

**For Mac:**
1. In Terminal (you should still be in the youtube-analytics folder)
2. Type: `npm install` and press Enter
3. Wait for this to finish (may take 1-2 minutes)
4. When you see the command prompt again, it's done

---

## Step 5: Set Up Neon PostgreSQL (First Database)

**What is Neon?** A place to store your data on the internet. It's free.

1. Open your web browser
2. Go to https://neon.tech
3. Click "Sign up" in the top right
4. You can sign up with your GitHub account or Google account (easier)
5. After signing in, you'll see a dashboard
6. Click "Create a project" button
7. In the project name field, type: `youtube-analytics`
8. For region, select the one closest to where you live (this makes it faster)
9. Click "Create project"
10. Wait a moment for it to create
11. You'll see a connection string that looks like: `postgresql://username:password@ep-xyz.aws.neon.tech/neondb?sslmode=require`
12. Click the "Copy" button next to it
13. Open a text editor (like Notepad on Windows or TextEdit on Mac)
14. Paste this connection string and save it - you'll need it later
15. Label it "Neon Connection String"

---

## Step 6: Set Up MongoDB Atlas (Second Database)

**What is MongoDB Atlas?** Another place to store different types of data. Also free.

1. Open your web browser
2. Go to https://www.mongodb.com/atlas
3. Click "Try Free" button
4. Create an account (use your email)
5. After signing in, click "Build a Database"
6. You'll see different options - select "M0 Free" (it says FREE)
7. Choose a region (try to pick the same one as Neon if available)
8. In the cluster name field, type: `youtube-analytics`
9. Click "Create"
10. Wait for it to create (may take 1-2 minutes)
11. Once created, you'll see a "Security Quick Start" screen
12. Under "Database Access", click "Create Database User"
13. In the username field, type: `youtube-analytics-user`
14. Click "Autogenerate Secure Password"
15. Copy this password and save it in your text editor - label it "MongoDB Password"
16. For privileges, select "Read and write to any database"
17. Click "Create User"
18. Under "Network Access", click "Add IP Address"
19. Select "Allow Access from Anywhere" (this is 0.0.0.0/0)
20. Click "Confirm"
21. Click "Connect" on your cluster
22. Choose "Connect your application"
23. Select Node.js version (the latest one)
24. Copy the connection string
25. In your text editor, paste it
26. Replace `<password>` with your actual MongoDB password you saved earlier
27. Label this "MongoDB Connection String"

---

## Step 7: Set Up Upstash Redis (Fast Storage)

**What is Upstash?** A super-fast storage system for temporary data. Free.

1. Open your web browser
2. Go to https://upstash.com
3. Click "Sign up"
4. You can sign up with GitHub (easier)
5. After signing in, click "Create Database"
6. In the database name field, type: `youtube-analytics`
7. For region, select the same one as Neon and MongoDB if possible
8. Click "Create"
9. You'll see connection details
10. Look for "Redis URL" or "REST API URL"
11. Copy the Redis URL
12. Paste it in your text editor
13. Label it "Upstash Redis URL"

---

## Step 8: Set Up Groq API (The AI)

**What is Groq?** The AI service that will analyze your YouTube data. Free.

1. Open your web browser
2. Go to https://console.groq.com
3. Click "Sign up"
4. Create an account with your email
5. After signing in, look for "API Keys" in the menu (usually on the left)
6. Click "Create API Key"
7. In the name field, type: `Main Key`
8. Click "Create"
9. Copy this API key
10. Paste it in your text editor - label it "Groq Main Key"
11. Click "Create API Key" again
12. Name this one: `Backup Key`
13. Copy this API key
14. Paste it in your text editor - label it "Groq Backup Key"

---

## Step 9: Set Up Google Cloud (YouTube Connection)

**What is Google Cloud?** Google's platform that lets us connect to YouTube. Free quota.

1. Open your web browser
2. Go to https://console.cloud.google.com
3. Sign in with your Google account (or create one)
4. At the top, click the project selector (it might say "Select a project")
5. Click "New Project"
6. In the project name field, type: `YouTube Analytics Dashboard`
7. Click "Create"
8. Wait for it to create (may take a moment)
9. In the search bar at the top, type: "YouTube Data API v3"
10. Click on the result that says "YouTube Data API v3"
11. Click the blue "Enable" button
12. Wait for it to enable

### 9.1 Set Up OAuth Consent Screen

1. In the left menu, click "APIs & Services"
2. Click "OAuth consent screen"
3. Select "External" (this means anyone can use it)
4. Click "Create"
5. Fill in the required fields:
   - App name: `YouTube Analytics Dashboard`
   - User support email: your email address
   - Developer contact: your email address
6. Click "Save and Continue"
7. You'll see "Scopes" - click "Save and Continue" (we don't need to add any)
8. You'll see "Test users" - click "Add users"
9. Type your email address
10. Click "Add"
11. Click "Save and Continue"
12. Click "Back to Dashboard"

### 9.2 Create OAuth Credentials

1. In the left menu, click "Credentials"
2. Click "Create Credentials" at the top
3. Select "OAuth client ID"
4. Application type: Select "Web application"
5. Name: `YouTube Analytics Dashboard`
6. Scroll down to "Authorized redirect URIs"
7. Click "Add URI"
8. Type: `http://localhost:3000/api/auth/callback`
9. Click "Create"
10. You'll see a popup with your Client ID and Client Secret
11. Copy the Client ID - paste in your text editor, label it "YouTube Client ID"
12. Copy the Client Secret - paste in your text editor, label it "YouTube Client Secret"
13. Click "OK"

### 9.3 Create API Key

1. Still on the Credentials page
2. Click "Create Credentials" at the top
3. Select "API key"
4. You'll see a popup with an API key
5. Copy this API key
6. Paste in your text editor - label it "YouTube API Key"
7. (Optional) Click "Edit API key" and restrict it to YouTube Data API v3 only for security

---

## Step 10: Configure the Environment File

**What is an environment file?** A file that stores all your secret keys and passwords. The website reads this file to know how to connect to all the services.

### 10.1 Create the .env File

**For Windows:**
1. Open File Explorer
2. Navigate to your desktop
3. Open the `youtube-analytics` folder
4. Look for a file named `.env.example`
5. Right-click it and select "Copy"
6. Right-click in the empty space and select "Paste"
7. Rename the copy from `.env.example - Copy` to `.env`
8. Right-click the `.env` file and select "Open with" → "Notepad"

**For Mac:**
1. Open Finder
2. Navigate to your desktop
3. Open the `youtube-analytics` folder
4. Look for a file named `.env.example`
5. Right-click it and select "Duplicate"
6. Rename the duplicate from `.env.example copy` to `.env`
7. Open the `.env` file with TextEdit

### 10.2 Fill in the Environment Variables

In your `.env` file, you'll see placeholder text. Replace each one with the values you saved in your text editor:

```env
# Groq API Configuration
GROQ_MAIN_API_KEY=paste_your_groq_main_key_here
GROQ_BACKUP_API_KEY=paste_your_groq_backup_key_here
GROQ_API_BASE_URL=https://api.groq.com/openai/v1

# YouTube API Configuration
YOUTUBE_API_KEY=paste_your_youtube_api_key_here
YOUTUBE_CLIENT_ID=paste_your_youtube_client_id_here
YOUTUBE_CLIENT_SECRET=paste_your_youtube_client_secret_here

# Database Configuration (Neon PostgreSQL)
DATABASE_URL=paste_your_neon_connection_string_here

# Database Configuration (MongoDB Atlas)
MONGODB_URI=paste_your_mongodb_connection_string_here

# Database Configuration (Upstash Redis)
REDIS_URL=paste_your_upstash_redis_url_here

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=you_need_to_generate_this_next

# Application Configuration
NODE_ENV=development
```

### 10.3 Generate NextAuth Secret

**What is NextAuth Secret?** A random password that keeps your user sessions secure.

**For Windows:**
1. Open Command Prompt
2. Type: `openssl rand -base64 32` and press Enter
3. You'll see a long string of random characters
4. Copy this entire string
5. Paste it in your `.env` file where it says `NEXTAUTH_SECRET=you_need_to_generate_this_next`

**For Mac:**
1. Open Terminal
2. Type: `openssl rand -base64 32` and press Enter
3. You'll see a long string of random characters
4. Copy this entire string
5. Paste it in your `.env` file where it says `NEXTAUTH_SECRET=you_need_to_generate_this_next`

### 10.4 Save the .env File

1. In Notepad/TextEdit, click "File" → "Save"
2. Close the file

---

## Step 11: Test the Website on Your Computer

**For Windows:**
1. Open Command Prompt
2. Type: `cd desktop` and press Enter
3. Type: `cd youtube-analytics` and press Enter
4. Type: `npm run dev` and press Enter
5. Wait for it to start (you'll see "Ready" message)
6. Open your web browser
7. Go to http://localhost:3000
8. You should see the YouTube Analytics Dashboard homepage
9. To stop the website, go back to Command Prompt and press Ctrl + C

**For Mac:**
1. Open Terminal
2. Type: `cd desktop` and press Enter
3. Type: `cd youtube-analytics` and press Enter
4. Type: `npm run dev` and press Enter
5. Wait for it to start (you'll see "Ready" message)
6. Open your web browser
7. Go to http://localhost:3000
8. You should see the YouTube Analytics Dashboard homepage
9. To stop the website, go back to Terminal and press Ctrl + C

---

## Step 12: Upload Your Code to GitHub

**What is this?** Putting your code on GitHub so Vercel can access it to deploy your website.

### 12.1 Create a New GitHub Repository

1. Go to https://github.com
2. Click the "+" in the top right
3. Select "New repository"
4. Repository name: `youtube-analytics`
5. Make sure "Public" is selected
6. Click "Create repository"

### 12.2 Push Your Code

**For Windows:**
1. Open Command Prompt
2. Type: `cd desktop` and press Enter
3. Type: `cd youtube-analytics` and press Enter
4. Type: `git init` and press Enter
5. Type: `git add .` and press Enter
6. Type: `git commit -m "Initial commit"` and press Enter
7. Type: `git branch -M main` and press Enter
8. Type: `git remote add origin https://github.com/YOUR_USERNAME/youtube-analytics.git` and press Enter
   - Replace `YOUR_USERNAME` with your actual GitHub username
9. Type: `git push -u origin main` and press Enter
10. If it asks for username and password, use your GitHub credentials

**For Mac:**
1. Open Terminal
2. Type: `cd desktop` and press Enter
3. Type: `cd youtube-analytics` and press Enter
4. Type: `git init` and press Enter
5. Type: `git add .` and press Enter
6. Type: `git commit -m "Initial commit"` and press Enter
7. Type: `git branch -M main` and press Enter
8. Type: `git remote add origin https://github.com/YOUR_USERNAME/youtube-analytics.git` and press Enter
   - Replace `YOUR_USERNAME` with your actual GitHub username
9. Type: `git push -u origin main` and press Enter
10. If it asks for username and password, use your GitHub credentials

---

## Step 13: Deploy to Vercel (Put Your Website on the Internet)

**What is Vercel?** The service that will host your website on the internet for free.

### 13.1 Create Vercel Account

1. Open your web browser
2. Go to https://vercel.com
3. Click "Sign up"
4. Click "Continue with GitHub" (easiest option)
5. Authorize Vercel to access your GitHub
6. Fill in your details and create account

### 13.2 Import Your Repository

1. After signing in, you'll see a dashboard
2. Click "Add New Project"
3. You'll see your GitHub repositories
4. Find `youtube-analytics` and click "Import"
5. Configure the project:
   - Framework Preset: Next.js (should be auto-detected)
   - Root Directory: `./` (leave as is)
   - Build Command: `npm run build` (should be auto-detected)
   - Output Directory: `.next` (should be auto-detected)
6. Click "Deploy"
7. Wait for it to build and deploy (may take 2-3 minutes)
8. When done, you'll see a "Congratulations!" message
9. Copy your website URL (it will look like https://your-app.vercel.app)
10. Paste it in your text editor - label it "Vercel Website URL"

### 13.3 Add Environment Variables in Vercel

1. On your Vercel project page, click "Settings" at the top
2. Click "Environment Variables" in the left menu
3. Click "Add New"
4. For each variable below, add them one at a time:
   - Name: `GROQ_MAIN_API_KEY` | Value: Your Groq Main Key
   - Name: `GROQ_BACKUP_API_KEY` | Value: Your Groq Backup Key
   - Name: `GROQ_API_BASE_URL` | Value: `https://api.groq.com/openai/v1`
   - Name: `YOUTUBE_API_KEY` | Value: Your YouTube API Key
   - Name: `YOUTUBE_CLIENT_ID` | Value: Your YouTube Client ID
   - Name: `YOUTUBE_CLIENT_SECRET` | Value: Your YouTube Client Secret
   - Name: `DATABASE_URL` | Value: Your Neon Connection String
   - Name: `MONGODB_URI` | Value: Your MongoDB Connection String
   - Name: `REDIS_URL` | Value: Your Upstash Redis URL
   - Name: `NEXTAUTH_URL` | Value: Your Vercel Website URL
   - Name: `NEXTAUTH_SECRET` | Value: Your NextAuth Secret
   - Name: `NODE_ENV` | Value: `production`
5. For each variable, select all environments (Development, Preview, Production)
6. Click "Add" for each one
7. After adding all, click "Save"

### 13.4 Update YouTube OAuth Redirect URI

1. Go to https://console.cloud.google.com
2. Click "APIs & Services" → "Credentials"
3. Find your OAuth client ID and click the pencil icon (edit)
4. Under "Authorized redirect URIs", click "Add URI"
5. Type: `https://YOUR_APP.vercel.app/api/auth/callback`
   - Replace `YOUR_APP` with your actual Vercel app name
6. Click "Save"

### 13.5 Redeploy Your Website

1. Go back to Vercel
2. Click "Deployments" at the top
3. Find your latest deployment
4. Click the three dots (...) on the right
5. Select "Redeploy"
6. Click "Redeploy" to confirm
7. Wait for it to finish (1-2 minutes)

### 13.6 Test Your Live Website

1. Click your Vercel website URL
2. You should see the YouTube Analytics Dashboard
3. Click "Connect YouTube Channel"
4. Sign in with your Google account
5. Authorize the app
6. You should see your dashboard with your channel data

---

## Congratulations! Your Website is Live!

Your YouTube Analytics Dashboard is now deployed on the internet for free. Anyone can visit your Vercel URL to use it.

---

## Troubleshooting (If Something Goes Wrong)

### Problem: Command Prompt says "command not found"

**Solution:** Make sure you installed Node.js and Git correctly. Restart your computer and try again.

### Problem: Neon database says "suspended"

**Solution:** This is normal. Neon suspends when not used for 1 hour. It will automatically wake up when someone visits your website. No action needed.

### Problem: MongoDB connection error

**Solution:** Go to MongoDB Atlas, make sure you added 0.0.0.0/0 to the IP whitelist in Network Access settings.

### Problem: YouTube OAuth doesn't work

**Solution:**
- Make sure the redirect URI in Google Cloud exactly matches your website URL
- Add your email as a test user in the OAuth consent screen
- Make sure YouTube Data API v3 is enabled

### Problem: Vercel build fails

**Solution:**
- Make sure all environment variables are added in Vercel settings
- Make sure NEXTAUTH_URL matches your Vercel domain exactly
- Check the deployment logs for specific error messages

### Problem: Port 3000 already in use (when testing locally)

**For Windows:**
1. Open Command Prompt
2. Type: `netstat -ano | findstr :3000` and press Enter
3. You'll see a number at the end (PID)
4. Type: `taskkill /PID <that_number> /F` and press Enter

**For Mac:**
1. Open Terminal
2. Type: `lsof -i :3000` and press Enter
3. You'll see a number at the end (PID)
4. Type: `kill -9 <that_number>` and press Enter

---

## What Each Service Costs (All Free!)

- **Vercel:** $0 - Unlimited deployments, 100GB bandwidth per month
- **Neon:** $0 - 512MB storage, auto-suspends when not used
- **MongoDB Atlas:** $0 - 512MB storage, free forever
- **Upstash:** $0 - 10,000 commands per day, 256MB storage
- **Groq:** $0 - Generous free tier with fast AI
- **Google Cloud:** $0 - 10,000 YouTube API units per day

**Total Cost: $0 per month**

---

## Need More Help?

If you get stuck, check the INSTRUCTIONS.md file in the project folder for more detailed technical information.
