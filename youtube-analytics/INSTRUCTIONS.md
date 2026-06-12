# YouTube Analytics Dashboard - Complete Setup & Deployment Guide

This document provides comprehensive step-by-step instructions for setting up, developing, and deploying the YouTube Analytics Dashboard using the best free-tier services.

## Table of Contents
1. [Project Overview](#project-overview)
2. [Recommended Free-Tier Services](#recommended-free-tier-services)
3. [Prerequisites](#prerequisites)
4. [Step-by-Step Setup](#step-by-step-setup)
5. [Running the Project](#running-the-project)
6. [Deployment to Vercel](#deployment-to-vercel)
7. [Development Guide](#development-guide)
8. [Troubleshooting](#troubleshooting)
9. [API Reference](#api-reference)

---

## Project Overview

The YouTube Analytics Dashboard is a full-stack application that:
- Connects to YouTube via OAuth 2.0 to access channel data
- Fetches channel metrics, video data, and analytics using YouTube API v3
- Uses Groq AI for sentiment analysis, insights generation, and predictive analytics
- Implements dual API key system for Groq with automatic fallback
- Stores data in PostgreSQL, MongoDB, and Redis
- Built with Next.js 14, TypeScript, and TailwindCSS
- Includes dark mode, export functionality, video comparison, posting times analysis, content calendar, and revenue estimation

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes, Node.js
- **AI/ML**: Groq API (LPU inference engine)
- **Databases**: PostgreSQL (Neon), MongoDB (Atlas), Redis (Upstash)
- **Authentication**: YouTube OAuth 2.0
- **Deployment**: Vercel

---

## Recommended Free-Tier Services

For the best free-tier deployment experience, we recommend the following services:

### 1. Vercel - Hosting & Deployment (Best for Next.js)
- **Free Tier**: Unlimited deployments, 100GB bandwidth/month
- **Why**: Native Next.js support, automatic SSL, edge functions, zero-config deployment
- **Website**: https://vercel.com

### 2. Neon - PostgreSQL Database (Best Serverless Postgres)
- **Free Tier**: 3 projects, 512MB storage, 1 compute unit, auto-suspend after inactivity
- **Why**: Serverless PostgreSQL, branching, instant scaling, Vercel integration
- **Website**: https://neon.tech

### 3. MongoDB Atlas - MongoDB Database
- **Free Tier**: 512MB storage, shared RAM, M0 cluster
- **Why**: Official MongoDB cloud, free forever tier, excellent documentation
- **Website**: https://www.mongodb.com/atlas

### 4. Upstash - Redis Database (Best for Serverless)
- **Free Tier**: 10,000 commands/day, 256MB storage, 1 database
- **Why**: Serverless Redis, edge-compatible, HTTP API, Vercel integration
- **Website**: https://upstash.com

### 5. Groq - AI API
- **Free Tier**: Generous free tier with fast inference
- **Why**: Extremely fast LPU inference, multiple model options, dual-key support
- **Website**: https://groq.com

### 6. Google Cloud Platform - YouTube API
- **Free Tier**: 10,000 units/day quota for YouTube Data API v3
- **Why**: Official YouTube API, reliable, sufficient for most use cases
- **Website**: https://console.cloud.google.com

---

## Prerequisites

### Required Software
- **Node.js** 18 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or yarn
- **Git** ([Download](https://git-scm.com/))

### Required Accounts (All Free)
- **Vercel account** - For deployment
- **Neon account** - For PostgreSQL
- **MongoDB Atlas account** - For MongoDB
- **Upstash account** - For Redis
- **Groq account** - For AI API
- **Google Cloud account** - For YouTube API

---

## Step-by-Step Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/youtube-analytics.git
cd youtube-analytics
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all dependencies including:
- Next.js and React
- Groq SDK
- Google APIs
- Database connectors (PostgreSQL, MongoDB, Redis)
- UI libraries (TailwindCSS, Lucide icons, next-themes, jspdf, papaparse)

### Step 3: Set Up Neon PostgreSQL (Free Tier)

#### 3.1 Create Neon Account
1. Go to [https://neon.tech](https://neon.tech)
2. Click "Sign up" and create an account (GitHub/Google auth available)

#### 3.2 Create a Project
1. After signing in, click "Create a project"
2. Enter project name: `youtube-analytics`
3. Select a region closest to you (recommended for performance)
4. Click "Create project"

#### 3.3 Get Connection String
1. Neon will create a database automatically
2. Copy the connection string from the dashboard
3. It will look like: `postgresql://username:password@ep-xyz.aws.neon.tech/neondb?sslmode=require`
4. Save this for your `.env` file

**Free Tier Limits**: 512MB storage, auto-suspends after 1 hour of inactivity (wakes up on next request)

### Step 4: Set Up MongoDB Atlas (Free Tier)

#### 4.1 Create MongoDB Atlas Account
1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" and create an account

#### 4.2 Create a Cluster
1. After signing in, click "Build a Database"
2. Select "M0 Free" (512MB storage, shared RAM)
3. Choose a region closest to you
4. Cluster name: `youtube-analytics`
5. Click "Create"

#### 4.3 Create Database User
1. Under "Database Access", click "Create Database User"
2. Username: `youtube-analytics-user`
3. Password: Generate a strong password (save it!)
4. Database User Privileges: Read and write to any database
5. Click "Create User"

#### 4.4 Configure Network Access
1. Under "Network Access", click "Add IP Address"
2. Select "Allow Access from Anywhere" (0.0.0.0/0)
3. Click "Confirm"

#### 4.5 Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Select Node.js version
4. Copy the connection string
5. Replace `<password>` with your actual password
6. Save this for your `.env` file

**Free Tier Limits**: 512MB storage, shared RAM, M0 cluster (free forever)

### Step 5: Set Up Upstash Redis (Free Tier)

#### 5.1 Create Upstash Account
1. Go to [https://upstash.com](https://upstash.com)
2. Click "Sign up" and create an account (GitHub auth available)

#### 5.2 Create a Redis Database
1. After signing in, click "Create Database"
2. Database name: `youtube-analytics`
3. Region: Select closest to your Neon and Atlas regions
4. Click "Create"

#### 5.3 Get Connection Details
1. Upstash will show connection details
2. Copy the REST API URL or Redis URL
3. For this project, use the Redis URL format
4. Save this for your `.env` file

**Free Tier Limits**: 10,000 commands/day, 256MB storage

### Step 6: Set Up Groq API (Free Tier)

#### 6.1 Create Groq Account
1. Go to [https://console.groq.com](https://console.groq.com)
2. Click "Sign up" and create an account

#### 6.2 Create API Keys
1. Navigate to "API Keys" section
2. Click "Create API Key"
3. Name it "Main Key" and copy it
4. Create a second API key named "Backup Key" and copy it
5. Save both keys for your `.env` file

**Free Tier**: Generous free tier with fast LPU inference

### Step 7: Set Up YouTube API (Free Quota)

#### 7.1 Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Project name: `YouTube Analytics Dashboard`
4. Click "Create"

#### 7.2 Enable YouTube Data API v3
1. In Google Cloud Console, go to "APIs & Services" → "Library"
2. Search for "YouTube Data API v3"
3. Click on it and click "Enable"

#### 7.3 Configure OAuth Consent Screen
1. Go to "APIs & Services" → "OAuth consent screen"
2. Choose "External" (for public access)
3. Fill in required fields:
   - App name: "YouTube Analytics Dashboard"
   - User support email: your email
   - Developer contact: your email
4. Click "Save and Continue"
5. Skip scopes for now
6. Add your email as a test user
7. Click "Save and Continue"

#### 7.4 Create OAuth Client ID
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. Application type: "Web application"
4. Name: "YouTube Analytics Dashboard"
5. Authorized redirect URIs:
   - Development: `http://localhost:3000/api/auth/callback`
   - Production: `https://your-domain.vercel.app/api/auth/callback` (add after Vercel deployment)
6. Click "Create"
7. Copy the **Client ID** and **Client Secret**

#### 7.5 Get YouTube API Key
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "API key"
3. Copy the API key
4. (Optional) Click "Edit API key" and restrict to YouTube Data API v3 only

**Free Quota**: 10,000 units/day for YouTube Data API v3 (sufficient for most use cases)

### Step 8: Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Open `.env` in your text editor and fill in all values:

```env
# Groq API Configuration
GROQ_MAIN_API_KEY=your_main_groq_api_key_here
GROQ_BACKUP_API_KEY=your_backup_groq_api_key_here
GROQ_API_BASE_URL=https://api.groq.com/openai/v1

# YouTube API Configuration
YOUTUBE_API_KEY=your_youtube_api_key_here
YOUTUBE_CLIENT_ID=your_youtube_client_id_here
YOUTUBE_CLIENT_SECRET=your_youtube_client_secret_here

# Database Configuration (Neon PostgreSQL)
DATABASE_URL=postgresql://username:password@ep-xyz.aws.neon.tech/neondb?sslmode=require

# Database Configuration (MongoDB Atlas)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/youtube_analytics

# Database Configuration (Upstash Redis)
REDIS_URL=redis://username:password@host:port

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here

# Application Configuration
NODE_ENV=development
```

### Step 9: Generate NextAuth Secret

Run this command to generate a secure secret:
```bash
openssl rand -base64 32
```

Copy the output to your `.env` file:
```env
NEXTAUTH_SECRET=your_generated_secret_here
```

---

## Running the Project

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

Build the application:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

### Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Deployment to Vercel

### Step 1: Prepare for Deployment

1. Push your code to GitHub
2. Ensure `.env` is NOT committed (it's in `.gitignore`)
3. Verify all dependencies are installed

### Step 2: Deploy to Vercel

#### 2.1 Create Vercel Account
1. Go to [https://vercel.com](https://vercel.com)
2. Click "Sign up" (GitHub auth recommended)

#### 2.2 Import Repository
1. Click "Add New Project"
2. Import your GitHub repository
3. Configure project settings:
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Click "Deploy"

### Step 3: Add Environment Variables in Vercel

1. Go to your project in Vercel
2. Navigate to "Settings" → "Environment Variables"
3. Add all variables from your `.env` file:
   - `GROQ_MAIN_API_KEY`
   - `GROQ_BACKUP_API_KEY`
   - `GROQ_API_BASE_URL`
   - `YOUTUBE_API_KEY`
   - `YOUTUBE_CLIENT_ID`
   - `YOUTUBE_CLIENT_SECRET`
   - `DATABASE_URL` (Neon connection string)
   - `MONGODB_URI` (MongoDB Atlas connection string)
   - `REDIS_URL` (Upstash Redis URL)
   - `NEXTAUTH_URL` (your Vercel domain, e.g., `https://your-app.vercel.app`)
   - `NEXTAUTH_SECRET`
   - `NODE_ENV=production`

4. Select all environments (Development, Preview, Production)
5. Click "Save"

### Step 4: Update OAuth Redirect URIs

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to "APIs & Services" → "Credentials"
3. Edit your OAuth client ID
4. Add production redirect URI: `https://your-app.vercel.app/api/auth/callback`
5. Click "Save"

### Step 5: Redeploy

1. In Vercel, go to "Deployments"
2. Click the three dots on the latest deployment
3. Click "Redeploy"

### Step 6: Verify Deployment

1. Visit your Vercel domain
2. Test the OAuth flow
3. Verify all features work correctly

**Vercel Free Tier**: Unlimited deployments, 100GB bandwidth/month, automatic SSL, edge functions

---

## Development Guide

### Project Structure

```
youtube-analytics/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   │   ├── youtube/  # OAuth initiation
│   │   │   │   └── callback/ # OAuth callback
│   │   │   └── analytics/     # Analytics data endpoint
│   │   ├── compare/          # Video comparison page
│   │   ├── posting-times/    # Best posting times page
│   │   ├── calendar/          # Content calendar page
│   │   ├── revenue/          # Revenue estimation page
│   │   ├── dashboard/         # Dashboard page
│   │   ├── layout.tsx         # Root layout with ThemeProvider
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── theme-provider.tsx # Theme provider wrapper
│   │   ├── theme-toggle.tsx   # Dark mode toggle
│   │   └── ui/               # UI components (button, card, etc.)
│   └── lib/                  # Utility libraries
│       ├── groq-client.ts    # Groq API client with dual-key support
│       ├── youtube-api.ts    # YouTube API wrapper
│       ├── db.ts             # Database connections
│       ├── export-utils.ts   # CSV/PDF export utilities
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # TailwindCSS config
├── next.config.js           # Next.js config
└── README.md                # Project documentation
```

### Key Features

#### Dark Mode
- Uses `next-themes` for theme management
- ThemeProvider wraps the entire application
- ThemeToggle component in header of all pages
- Persists theme preference

#### Export Functionality
- CSV export using `papaparse`
- PDF export using `jspdf`
- Export buttons in dashboard header
- Downloads formatted analytics data

#### Video Comparison
- Compare two videos side-by-side
- Display metrics: views, likes, comments, engagement rate
- Show winner and percent difference
- AI-powered insights

#### Best Posting Times
- Performance heatmap by day and time
- Day filtering
- Top performing time slots
- AI recommendations for optimal posting

#### Content Calendar
- Monthly calendar view
- Schedule videos
- View upcoming and draft videos
- Add video modal

#### Revenue Estimation
- Revenue breakdown by month
- CPM tracking
- Growth metrics
- Revenue sources (ads, memberships, Super Chat)
- AI-powered revenue insights

### Adding New Features

#### 1. Add a New API Route
Create a new file in `src/app/api/your-feature/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // Your logic here
  return NextResponse.json({ data: 'your data' })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  // Your logic here
  return NextResponse.json({ success: true })
}
```

#### 2. Add a New Page
Create a new directory in `src/app/your-page/page.tsx`:
```typescript
"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"

export default function YourPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => window.location.href = '/dashboard'}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Page</h1>
            </div>
          </div>
          <ThemeToggle />
        </header>
        <Card>
          <CardContent>
            {/* Your content */}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
```

---

## Troubleshooting

### Common Issues and Solutions

#### Issue: "Cannot find module 'next'"
**Solution**: Run `npm install` to install dependencies

#### Issue: YouTube OAuth Error
**Solutions**:
- Ensure redirect URIs match exactly in Google Cloud Console
- Check that YouTube Data API v3 is enabled
- Verify Client ID and Secret are correct in `.env`
- Make sure OAuth consent screen is configured
- Add your email as a test user in OAuth consent screen

#### Issue: Groq API Error
**Solutions**:
- Verify both API keys are valid
- Check API key permissions
- Monitor rate limits (Groq has generous free tier)
- Ensure `GROQ_API_BASE_URL` is correct

#### Issue: Database Connection Error
**Solutions**:
- **Neon**: Check connection string includes `?sslmode=require`
- **MongoDB Atlas**: Ensure IP whitelist includes 0.0.0.0/0
- **Upstash**: Verify Redis URL format
- Check credentials in connection strings
- Ensure databases are not suspended (Neon auto-suspends after inactivity)

#### Issue: Port 3000 Already in Use
**Solution**: Kill the process or use a different port:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

#### Issue: Environment Variables Not Loading
**Solutions**:
- Ensure `.env` file is in project root
- Restart the development server after changing `.env`
- Check for typos in variable names
- Ensure no spaces around `=` in `.env`

#### Issue: TypeScript Errors
**Solutions**:
- Run `npm install` to ensure type definitions are installed
- Check `tsconfig.json` for correct configuration
- Restart TypeScript server in your IDE

#### Issue: Neon Database Suspended
**Solution**: Neon auto-suspends after 1 hour of inactivity. It will automatically wake up on the next request. No action needed.

#### Issue: Vercel Build Fails
**Solutions**:
- Check all environment variables are set in Vercel
- Ensure `NEXTAUTH_URL` matches your Vercel domain
- Verify build command is `npm run build`
- Check deployment logs for specific errors

### Debug Mode

To enable debug logging, set:
```env
NODE_ENV=development
DEBUG=true
```

---

## API Reference

### Authentication Endpoints

#### `GET /api/auth/youtube`
Initiates YouTube OAuth flow.

**Response**: Redirects to Google OAuth consent screen

#### `GET /api/auth/callback`
Handles OAuth callback from Google.

**Query Parameters**:
- `code` (required): Authorization code from Google

**Response**: Redirects to `/dashboard` with access token in cookies

### Analytics Endpoints

#### `GET /api/analytics`
Fetches channel analytics data.

**Authentication**: Requires valid `youtube_access_token` cookie

**Response**:
```json
{
  "channel": {
    "id": "channel_id",
    "title": "Channel Name",
    "subscriberCount": 1000,
    "videoCount": 50,
    "viewCount": 10000
  },
  "videos": [
    {
      "id": "video_id",
      "title": "Video Title",
      "viewCount": 1000,
      "likeCount": 100,
      "commentCount": 50
    }
  ],
  "insights": "AI-generated insights text"
}
```

### Error Responses

All endpoints return error responses in this format:
```json
{
  "error": "Error message"
}
```

**Status Codes**:
- `200` - Success
- `400` - Bad request
- `401` - Unauthorized
- `404` - Not found
- `500` - Internal server error

---

## Security Best Practices

1. **Never commit `.env` files** - They contain sensitive credentials
2. **Use HTTP-only cookies** - For storing access tokens
3. **Implement rate limiting** - For API endpoints (add in production)
4. **Regularly rotate API keys** - Every 90 days recommended
5. **Keep dependencies updated** - Run `npm audit` regularly
6. **Use environment variables** - Never hardcode credentials
7. **Enable HTTPS** - Vercel provides automatic SSL
8. **Validate all inputs** - Sanitize user data
9. **Implement CORS** - Restrict allowed origins
10. **Monitor logs** - Set up error tracking (e.g., Sentry)

---

## Performance Optimization

### Database Optimization
- Use Upstash Redis for caching frequently accessed data
- Implement database indexing for common queries
- Neon provides automatic connection pooling
- Consider read replicas for high traffic

### API Optimization
- Implement request caching with Redis
- Use pagination for large datasets
- Optimize YouTube API calls (batch requests)
- Implement rate limiting

### Frontend Optimization
- Use Next.js Image component for images
- Implement lazy loading for components
- Use React.memo for expensive components
- Optimize bundle size (code splitting)

---

## Testing

### Manual Testing Checklist

- [ ] OAuth flow works end-to-end
- [ ] Dashboard displays channel data
- [ ] Videos list shows correct data
- [ ] AI insights are generated
- [ ] Disconnect button works
- [ ] Error handling works for invalid tokens
- [ ] Loading states display correctly
- [ ] Responsive design works on mobile
- [ ] Dark mode toggle works
- [ ] CSV export downloads correctly
- [ ] PDF export downloads correctly
- [ ] Video comparison works
- [ ] Posting times page loads
- [ ] Calendar page loads
- [ ] Revenue page loads

### Automated Testing (Future)
- Unit tests for utility functions
- Integration tests for API routes
- E2E tests with Playwright
- Load testing for performance

---

## Additional Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [Groq API Documentation](https://console.groq.com/docs)

### Service Documentation
- [Vercel Docs](https://vercel.com/docs)
- [Neon Docs](https://neon.tech/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)
- [Upstash Docs](https://upstash.com/docs)

### Community
- [Next.js GitHub](https://github.com/vercel/next.js)
- [Groq Discord](https://discord.gg/groq)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/youtube-api)

---

## Support

For issues and questions:
1. Check this INSTRUCTIONS.md file
2. Review the [README.md](README.md)
3. Check existing GitHub issues
4. Open a new issue with detailed information

---

## License

This project is licensed under the MIT License.

---

## Changelog

### Version 0.2.0 (June 2026)
- Added dark mode toggle with next-themes
- Added CSV and PDF export functionality
- Added video comparison feature
- Added best posting times analysis
- Added content calendar view
- Added revenue estimation feature
- Updated deployment guide with best free-tier services
- Updated to use Neon, MongoDB Atlas, and Upstash

### Version 0.1.0 (Initial Release)
- Initial project setup
- YouTube OAuth integration
- Groq AI integration with dual-key support
- Dashboard with real-time analytics
- Channel and video data display
- AI-powered insights generation
- Database connections (PostgreSQL, MongoDB, Redis)
- Responsive UI with TailwindCSS

---

**Last Updated**: June 2026
**Version**: 0.2.0
