# YouTube Analytics Dashboard

AI-powered YouTube channel analytics dashboard built with Next.js, TypeScript, and Groq for fast inference.

## Features

- **Channel Analytics**: Overview of channel performance with key metrics
- **Video Performance**: Detailed analysis of individual video performance
- **AI-Powered Insights**: Intelligent recommendations powered by Groq's fast inference
- **Sentiment Analysis**: Understand audience sentiment through comment analysis
- **Predictive Analytics**: Forecast viewership growth and trends
- **Competitor Analysis**: Compare performance with other channels
- **Real-time Data**: OAuth integration with YouTube API for live data

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS
- **Backend**: Next.js API routes, Node.js
- **AI/ML**: Groq API (LPU inference engine)
- **Database**: PostgreSQL, MongoDB, Redis
- **APIs**: YouTube Data API v3, YouTube Analytics API
- **Authentication**: YouTube OAuth 2.0
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+ 
- PostgreSQL database
- MongoDB database
- Redis server
- Google Cloud Project with YouTube Data API enabled
- Groq API account with 2 API keys (main + backup)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/youtube-analytics.git
cd youtube-analytics
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example environment file and fill in your credentials:

```bash
cp .env.example .env
```

Update `.env` with your actual values:

```env
# Groq API Configuration
GROQ_MAIN_API_KEY=your_main_groq_api_key_here
GROQ_BACKUP_API_KEY=your_backup_groq_api_key_here
GROQ_API_BASE_URL=https://api.groq.com/openai/v1

# YouTube API Configuration
YOUTUBE_API_KEY=your_youtube_api_key_here
YOUTUBE_CLIENT_ID=your_youtube_client_id_here
YOUTUBE_CLIENT_SECRET=your_youtube_client_secret_here

# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/youtube_analytics
MONGODB_URI=mongodb://localhost:27017/youtube_analytics
REDIS_URL=redis://localhost:6379

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here

# Application Configuration
NODE_ENV=development
```

### 4. Get YouTube API Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable YouTube Data API v3
4. Go to Credentials → Create Credentials → OAuth client ID
5. Configure consent screen and add authorized redirect URIs:
   - Development: `http://localhost:3000/api/auth/callback`
   - Production: `https://your-domain.com/api/auth/callback`
6. Copy Client ID and Client Secret to your `.env` file

### 5. Get Groq API Keys

1. Go to [Groq Console](https://console.groq.com/)
2. Sign up or log in
3. Create 2 API keys (one main, one backup)
4. Add them to your `.env` file

### 6. Set Up Databases

**PostgreSQL:**
```bash
# Create database
createdb youtube_analytics

# Or using psql
psql -U postgres
CREATE DATABASE youtube_analytics;
```

**MongoDB:**
```bash
# MongoDB should be running on default port 27017
# No additional setup required for basic usage
```

**Redis:**
```bash
# Start Redis server
redis-server
```

### 7. Initialize Database Schema

```bash
# Run database migrations (when implemented)
npm run db:migrate
```

### 8. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
youtube-analytics/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   └── analytics/     # Analytics endpoints
│   │   ├── dashboard/         # Dashboard page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   └── ui/               # UI components
│   └── lib/                  # Utility libraries
│       ├── groq-client.ts    # Groq API client
│       ├── youtube-api.ts    # YouTube API client
│       ├── db.ts             # Database connections
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # TailwindCSS config
├── next.config.js           # Next.js config
└── README.md                # This file
```

## API Endpoints

### Authentication
- `GET /api/auth/youtube` - Initiate YouTube OAuth flow
- `GET /api/auth/callback` - OAuth callback handler

### Analytics
- `GET /api/analytics` - Get channel analytics data

## Key Features Implementation

### Groq API Client with Dual Key Support

The application uses a dual-key system for Groq API:
- Main key for normal operations
- Automatic fallback to backup key if main key fails
- Configured in `src/lib/groq-client.ts`

### YouTube OAuth Integration

Secure OAuth 2.0 flow for channel access:
- User grants permission to access their channel
- Access tokens stored securely in HTTP-only cookies
- Automatic token refresh when implemented

### AI-Powered Features

- **Sentiment Analysis**: Analyze comment sentiment using Groq
- **Content Recommendations**: AI-generated content strategy suggestions
- **Predictive Analytics**: Forecast growth and trends
- **Natural Language Queries**: Ask questions about your analytics

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

Update the following for production:
- `NEXTAUTH_URL` - Your production domain
- `DATABASE_URL` - Production database URL
- `MONGODB_URI` - Production MongoDB URI
- `REDIS_URL` - Production Redis URL
- OAuth redirect URIs in Google Cloud Console

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Adding New Features

1. Create components in `src/components/`
2. Add API routes in `src/app/api/`
3. Update types and interfaces
4. Test thoroughly

## Troubleshooting

### Common Issues

**YouTube OAuth Error**
- Ensure redirect URIs match exactly in Google Cloud Console
- Check that YouTube Data API v3 is enabled
- Verify Client ID and Secret are correct

**Groq API Error**
- Verify both API keys are valid
- Check API key permissions
- Monitor rate limits

**Database Connection Error**
- Ensure databases are running
- Check connection strings in `.env`
- Verify credentials

## Security Considerations

- Never commit `.env` files
- Use HTTP-only cookies for sensitive data
- Implement rate limiting for API endpoints
- Regularly rotate API keys
- Keep dependencies updated

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review API documentation for Groq and YouTube

## Acknowledgments

- [Groq](https://groq.com/) for fast AI inference
- [YouTube Data API](https://developers.google.com/youtube/v3) for channel data
- [Next.js](https://nextjs.org/) for the framework
- [TailwindCSS](https://tailwindcss.com/) for styling
