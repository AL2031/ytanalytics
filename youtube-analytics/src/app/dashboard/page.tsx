"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { exportToCSV, exportToPDF } from "@/lib/export-utils"
import { BarChart3, TrendingUp, Users, Video, MessageSquare, ThumbsUp, Download, GitCompare, Clock, Calendar, DollarSign } from "lucide-react"

interface ChannelData {
  title: string
  subscriberCount: number
  videoCount: number
  viewCount: number
}

interface VideoData {
  id: string
  title: string
  viewCount: number
  likeCount: number
  commentCount: number
}

export default function DashboardPage() {
  const [channelData, setChannelData] = useState<ChannelData | null>(null)
  const [videos, setVideos] = useState<VideoData[]>([])
  const [insights, setInsights] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const response = await fetch('/api/analytics')
        if (!response.ok) {
          throw new Error('Failed to fetch analytics')
        }
        const data = await response.json()
        setChannelData(data.channel)
        setVideos(data.videos)
        setInsights(data.insights)
      } catch (error) {
        console.error('Error fetching analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  function formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  function handleExportCSV() {
    if (channelData && videos && insights) {
      exportToCSV({ channel: channelData, videos, insights })
    }
  }

  function handleExportPDF() {
    if (channelData && videos && insights) {
      exportToPDF({ channel: channelData, videos, insights })
    }
  }
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Your YouTube Analytics</p>
          </div>
          <div className="flex gap-2">
            <ThemeToggle />
            <Button 
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/compare'}
            >
              <GitCompare className="h-4 w-4 mr-2" />
              Compare
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/posting-times'}
            >
              <Clock className="h-4 w-4 mr-2" />
              Best Times
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/calendar'}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Calendar
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/revenue'}
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Revenue
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              disabled={!channelData || !videos || !insights}
            >
              <Download className="h-4 w-4 mr-2" />
              CSV
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={handleExportPDF}
              disabled={!channelData || !videos || !insights}
            >
              <Download className="h-4 w-4 mr-2" />
              PDF
            </Button>
            <Button 
              variant="outline"
              onClick={() => {
                document.cookie = 'youtube_access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
                document.cookie = 'youtube_refresh_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
                window.location.href = '/';
              }}
            >
              Disconnect
            </Button>
          </div>
        </header>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-gray-600">Loading analytics...</div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                  <BarChart3 className="h-4 w-4 text-gray-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {channelData ? formatNumber(channelData.viewCount) : 'N/A'}
                  </div>
                  <p className="text-xs text-gray-600">Channel views</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Subscribers</CardTitle>
                  <Users className="h-4 w-4 text-gray-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {channelData ? formatNumber(channelData.subscriberCount) : 'N/A'}
                  </div>
                  <p className="text-xs text-gray-600">Total subscribers</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Videos</CardTitle>
                  <Video className="h-4 w-4 text-gray-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {channelData ? channelData.videoCount : 'N/A'}
                  </div>
                  <p className="text-xs text-gray-600">Total videos</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Channel</CardTitle>
                  <TrendingUp className="h-4 w-4 text-gray-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {channelData ? channelData.title.substring(0, 15) + '...' : 'N/A'}
                  </div>
                  <p className="text-xs text-gray-600">Channel name</p>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {insights ? (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800 whitespace-pre-wrap">{insights}</p>
                  </div>
                ) : (
                  <p className="text-gray-600 text-sm">Loading AI insights...</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Performing Videos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {videos.length > 0 ? (
                  videos.slice(0, 5).map((video, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{video.title}</h4>
                        <div className="flex gap-4 mt-1 text-xs text-gray-600">
                          <span className="flex items-center gap-1">
                            <BarChart3 className="h-3 w-3" /> {formatNumber(video.viewCount)}
                          </span>
                          <span className="flex items-center gap-1">
                            <ThumbsUp className="h-3 w-3" /> {formatNumber(video.likeCount)}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" /> {formatNumber(video.commentCount)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600 text-sm">Loading videos...</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sentiment Analysis Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">78%</div>
                <div className="text-sm text-gray-600">Positive</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-600">15%</div>
                <div className="text-sm text-gray-600">Neutral</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">7%</div>
                <div className="text-sm text-gray-600">Negative</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
