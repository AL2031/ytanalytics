import { NextRequest, NextResponse } from 'next/server'
import YouTubeAPI from '@/lib/youtube-api'
import { getGroqClient } from '@/lib/groq-client'

export async function GET(request: NextRequest) {
  try {
    const accessToken = request.cookies.get('youtube_access_token')?.value

    if (!accessToken) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const youtube = new YouTubeAPI(accessToken)
    
    // Get the authenticated user's channel ID
    const channelId = await youtube.getMyChannelId()
    
    const channelData = await youtube.getChannelData(channelId)
    const videos = await youtube.getVideos(channelId, 20)
    
    // Get AI insights
    const groqClient = getGroqClient()
    const insights = await groqClient.generateInsights({
      channel: channelData,
      videos: videos.slice(0, 10),
    })

    return NextResponse.json({
      channel: channelData,
      videos,
      insights,
    })
  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
