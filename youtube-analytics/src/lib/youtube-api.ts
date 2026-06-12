import { google } from 'googleapis';

interface YouTubeChannelData {
  id: string;
  title: string;
  description: string;
  customUrl: string;
  publishedAt: string;
  thumbnails: any;
  subscriberCount: number;
  videoCount: number;
  viewCount: number;
}

interface YouTubeVideoData {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnails: any;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  duration: string;
  tags: string[];
  categoryId: string;
}

interface YouTubeCommentData {
  id: string;
  videoId: string;
  author: string;
  text: string;
  publishedAt: string;
  likeCount: number;
  replyCount: number;
}

class YouTubeAPI {
  private youtube: any;

  constructor(accessToken: string) {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });
    this.youtube = google.youtube({ version: 'v3', auth });
  }

  async getChannelData(channelId: string): Promise<YouTubeChannelData> {
    try {
      const response = await this.youtube.channels.list({
        part: 'snippet,statistics',
        id: channelId,
      });

      const channel = response.data.items[0];
      return {
        id: channel.id,
        title: channel.snippet.title,
        description: channel.snippet.description,
        customUrl: channel.snippet.customUrl,
        publishedAt: channel.snippet.publishedAt,
        thumbnails: channel.snippet.thumbnails,
        subscriberCount: parseInt(channel.statistics.subscriberCount),
        videoCount: parseInt(channel.statistics.videoCount),
        viewCount: parseInt(channel.statistics.viewCount),
      };
    } catch (error) {
      console.error('Error fetching channel data:', error);
      throw error;
    }
  }

  async getVideos(channelId: string, maxResults: number = 50): Promise<YouTubeVideoData[]> {
    try {
      const response = await this.youtube.search.list({
        part: 'snippet',
        channelId,
        maxResults,
        order: 'date',
        type: 'video',
      });

      const videoIds = response.data.items.map((item: any) => item.id.videoId);
      
      const videosResponse = await this.youtube.videos.list({
        part: 'snippet,statistics,contentDetails',
        id: videoIds.join(','),
      });

      return videosResponse.data.items.map((video: any) => ({
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        publishedAt: video.snippet.publishedAt,
        thumbnails: video.snippet.thumbnails,
        viewCount: parseInt(video.statistics.viewCount),
        likeCount: parseInt(video.statistics.likeCount || 0),
        commentCount: parseInt(video.statistics.commentCount),
        duration: video.contentDetails.duration,
        tags: video.snippet.tags || [],
        categoryId: video.snippet.categoryId,
      }));
    } catch (error) {
      console.error('Error fetching videos:', error);
      throw error;
    }
  }

  async getVideoComments(videoId: string, maxResults: number = 100): Promise<YouTubeCommentData[]> {
    try {
      const response = await this.youtube.commentThreads.list({
        part: 'snippet',
        videoId,
        maxResults,
        order: 'relevance',
      });

      return response.data.items.map((item: any) => ({
        id: item.id,
        videoId,
        author: item.snippet.topLevelComment.snippet.authorDisplayName,
        text: item.snippet.topLevelComment.snippet.textDisplay,
        publishedAt: item.snippet.topLevelComment.snippet.publishedAt,
        likeCount: item.snippet.topLevelComment.snippet.likeCount,
        replyCount: item.snippet.totalReplyCount,
      }));
    } catch (error) {
      console.error('Error fetching comments:', error);
      throw error;
    }
  }

  async getAnalytics(channelId: string, startDate: string, endDate: string): Promise<any> {
    try {
      const response = await this.youtube.reports.query({
        ids: `channel==MINE`,
        startDate,
        endDate,
        metrics: 'views,estimatedMinutesWatched,averageViewDuration,subscribersGained',
        dimensions: 'day',
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching analytics:', error);
      throw error;
    }
  }

  async getMyChannelId(): Promise<string> {
    try {
      const response = await this.youtube.channels.list({
        part: 'snippet',
        mine: true,
      });

      if (!response.data.items || response.data.items.length === 0) {
        throw new Error('No channel found for authenticated user');
      }

      return response.data.items[0].id;
    } catch (error) {
      console.error('Error fetching channel ID:', error);
      throw error;
    }
  }
}

export default YouTubeAPI;
