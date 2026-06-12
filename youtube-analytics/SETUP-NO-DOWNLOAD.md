# YouTube Analytics Dashboard - No Download Setup Guide

This guide lets you set up and deploy the website without downloading anything to your computer. Everything happens in your web browser.

**What you need:** A web browser and internet connection
**Cost:** $0 - Everything is free

---

## Step 1: Create a GitHub Account (if you don't have one)

1. Go to https://github.com
2. Click "Sign up"
3. Enter your email, create a password, choose a username
4. Complete the signup process
5. Verify your email address

---

## Step 2: Fork the Repository

**What is forking?** Making a copy of the code in your own GitHub account.

1. Go to the original YouTube Analytics repository on GitHub
2. Click the "Fork" button in the top right
3. Click "Create fork"
4. Now you have your own copy of the code

---

## Step 3: Set Up Neon PostgreSQL (First Database)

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
13. Open a new browser tab with a notes app (like Google Docs or Notepad)
14. Paste this connection string and save it - label it "Neon Connection String"

---

## Step 4: Set Up MongoDB Atlas (Second Database)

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
15. Copy this password and save it in your notes - label it "MongoDB Password"
16. For privileges, select "Read and write to any database"
17. Click "Create User"
18. Under "Network Access", click "Add IP Address"
19. Select "Allow Access from Anywhere" (this is 0.0.0.0/0)
20. Click "Confirm"
21. Click "Connect" on your cluster
22. Choose "Connect your application"
23. Select Node.js version (the latest one)
24. Copy the connection string
25. In your notes, paste it
26. Replace `<password>` with your actual MongoDB password you saved earlier
27. Label this "MongoDB Connection String"

---

## Step 5: Set Up Upstash Redis (Fast Storage)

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
12. Paste it in your notes
13. Label it "Upstash Redis URL"

---

## Step 6: Set Up Groq API (The AI)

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
10. Paste it in your notes - label it "Groq Main Key"
11. Click "Create API Key" again
12. Name this one: `Backup Key`
13. Copy this API key
14. Paste it in your notes - label it "Groq Backup Key"

---

## Step 7: Set Up Google Cloud (YouTube Connection)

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

### 7.1 Set Up OAuth Consent Screen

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

### 7.2 Create OAuth Credentials

1. In the left menu, click "Credentials"
2. Click "Create Credentials" at the top
3. Select "OAuth client ID"
4. Application type: Select "Web application"
5. Name: `YouTube Analytics Dashboard`
6. Scroll down to "Authorized redirect URIs"
7. Click "Add URI"
8. Type: `https://YOUR_APP.vercel.app/api/auth/callback`
   - Note: We'll update this later with your actual Vercel URL
9. Click "Create"
10. You'll see a popup with your Client ID and Client Secret
11. Copy the Client ID - paste in your notes, label it "YouTube Client ID"
12. Copy the Client Secret - paste in your notes, label it "YouTube Client Secret"
13. Click "OK"

### 7.3 Create API Key

1. Still on the Credentials page
2. Click "Create Credentials" at the top
3. Select "API key"
4. You'll see a popup with an API key
5. Copy this API key
6. Paste in your notes - label it "YouTube API Key"
7. (Optional) Click "Edit API key" and restrict it to YouTube Data API v3 only for security

---

## Step 8: Generate NextAuth Secret

**What is NextAuth Secret?** A random password that keeps your user sessions secure.

1. Open a new browser tab
2. Go to https://www.browserling.com/tools/random-string-generator
3. Set length to 64
4. Click "Generate"
5. Copy the random string
6. Paste in your notes - label it "NextAuth Secret"

---

## Step 9: Deploy to Vercel (Put Your Website on the Internet)

**What is Vercel?** The service that will host your website on the internet for free.

### 9.1 Create Vercel Account

1. Open your web browser
2. Go to https://vercel.com
3. Click "Sign up"
4. Click "Continue with GitHub" (easiest option)
5. Authorize Vercel to access your GitHub
6. Fill in your details and create account

### 9.2 Import Your Forked Repository

1. After signing in, you'll see a dashboard
2. Click "Add New Project"
3. You'll see your GitHub repositories
4. Find your forked `youtube-analytics` repository and click "Import"
5. Configure the project:
   - Framework Preset: Next.js (should be auto-detected)
   - Root Directory: `./` (leave as is)
   - Build Command: `npm run build` (should be auto-detected)
   - Output Directory: `.next` (should be auto-detected)
6. Click "Deploy"
7. Wait for it to build and deploy (may take 2-3 minutes)
8. When done, you'll see a "Congratulations!" message
9. Copy your website URL (it will look like https://your-app.vercel.app)
10. Paste it in your notes - label it "Vercel Website URL"

### 9.3 Add Environment Variables in Vercel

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

### 9.4 Update YouTube OAuth Redirect URI

1. Go to https://console.cloud.google.com
2. Click "APIs & Services" → "Credentials"
3. Find your OAuth client ID and click the pencil icon (edit)
4. Under "Authorized redirect URIs", find the placeholder you added earlier
5. Replace it with: `https://YOUR_APP.vercel.app/api/auth/callback`
   - Replace `YOUR_APP` with your actual Vercel app name
6. Click "Save"

### 9.5 Redeploy Your Website

1. Go back to Vercel
2. Click "Deployments" at the top
3. Find your latest deployment
4. Click the three dots (...) on the right
5. Select "Redeploy"
6. Click "Redeploy" to confirm
7. Wait for it to finish (1-2 minutes)

### 9.6 Test Your Live Website

1. Click your Vercel website URL
2. You should see the YouTube Analytics Dashboard
3. Click "Connect YouTube Channel"
4. Sign in with your Google account
5. Authorize the app
6. You should see your dashboard with your channel data

---

## Congratulations! Your Website is Live!

Your YouTube Analytics Dashboard is now deployed on the internet for free. You didn't have to download anything!

---

## Troubleshooting (If Something Goes Wrong)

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

## What You Didn't Have to Download

- ❌ No Git installation
- ❌ No Node.js installation
- ❌ No code editor installation
- ❌ No local testing
- ✅ Everything done in the browser
