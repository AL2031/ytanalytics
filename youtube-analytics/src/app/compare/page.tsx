"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { BarChart3, TrendingUp, ArrowLeft, ArrowRight } from "lucide-react"

interface VideoData {
  id: string
  title: string
  viewCount: number
  likeCount: number
  commentCount: number
  publishedAt: string
}

export default function ComparePage() {
  const [selectedVideos, setSelectedVideos] = useState<{ video1: VideoData | null; video2: VideoData | null }>({
    video1: null,
    video2: null,
  })

  // Mock video data - in real app, this would come from API
  const mockVideos: VideoData[] = [
    { id: "1", title: "Complete Tutorial 2024", viewCount: 125000, likeCount: 8200, commentCount: 1200, publishedAt: "2024-01-15" },
    { id: "2", title: "Tips and Tricks", viewCount: 98000, likeCount: 6500, commentCount: 980, publishedAt: "2024-02-01" },
    { id: "3", title: "Beginner's Guide", viewCount: 87000, likeCount: 5800, commentCount: 756, publishedAt: "2024-02-15" },
    { id: "4", title: "Advanced Techniques", viewCount: 76000, likeCount: 4900, commentCount: 623, publishedAt: "2024-03-01" },
    { id: "5", title: "Quick Start", viewCount: 65000, likeCount: 4200, commentCount: 545, publishedAt: "2024-03-15" },
  ]

  function formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  function calculateEngagementRate(video: VideoData): number {
    if (video.viewCount === 0) return 0
    return ((video.likeCount + video.commentCount) / video.viewCount) * 100
  }

  function getComparisonMetric(video1: VideoData, video2: VideoData, metric: keyof VideoData): { winner: string; difference: number; percentChange: number } {
    const val1 = video1[metric] as number
    const val2 = video2[metric] as number
    const winner = val1 > val2 ? 'Video 1' : 'Video 2'
    const difference = Math.abs(val1 - val2)
    const percentChange = val2 !== 0 ? (difference / val2) * 100 : 0
    return { winner, difference, percentChange }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => window.location.href = '/dashboard'}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Video Comparison</h1>
              <p className="text-gray-600 dark:text-gray-400">Compare video performance side by side</p>
            </div>
          </div>
          <ThemeToggle />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Video 1 Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Select Video 1
              </CardTitle>
            </CardHeader>
            <CardContent>
              <select
                className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white"
                value={selectedVideos.video1?.id || ''}
                onChange={(e) => {
                  const video = mockVideos.find(v => v.id === e.target.value)
                  setSelectedVideos(prev => ({ ...prev, video1: video || null }))
                }}
              >
                <option value="">Select a video...</option>
                {mockVideos.map(video => (
                  <option key={video.id} value={video.id} disabled={selectedVideos.video2?.id === video.id}>
                    {video.title}
                  </option>
                ))}
              </select>
              {selectedVideos.video1 && (
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Views:</span>
                    <span className="font-semibold">{formatNumber(selectedVideos.video1.viewCount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Likes:</span>
                    <span className="font-semibold">{formatNumber(selectedVideos.video1.likeCount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Comments:</span>
                    <span className="font-semibold">{formatNumber(selectedVideos.video1.commentCount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Engagement:</span>
                    <span className="font-semibold">{calculateEngagementRate(selectedVideos.video1).toFixed(2)}%</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Video 2 Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Select Video 2
              </CardTitle>
            </CardHeader>
            <CardContent>
              <select
                className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white"
                value={selectedVideos.video2?.id || ''}
                onChange={(e) => {
                  const video = mockVideos.find(v => v.id === e.target.value)
                  setSelectedVideos(prev => ({ ...prev, video2: video || null }))
                }}
              >
                <option value="">Select a video...</option>
                {mockVideos.map(video => (
                  <option key={video.id} value={video.id} disabled={selectedVideos.video1?.id === video.id}>
                    {video.title}
                  </option>
                ))}
              </select>
              {selectedVideos.video2 && (
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Views:</span>
                    <span className="font-semibold">{formatNumber(selectedVideos.video2.viewCount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Likes:</span>
                    <span className="font-semibold">{formatNumber(selectedVideos.video2.likeCount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Comments:</span>
                    <span className="font-semibold">{formatNumber(selectedVideos.video2.commentCount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Engagement:</span>
                    <span className="font-semibold">{calculateEngagementRate(selectedVideos.video2).toFixed(2)}%</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Comparison Results */}
        {selectedVideos.video1 && selectedVideos.video2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Comparison Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Views Comparison */}
                <div className="p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Views</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">
                      {formatNumber(selectedVideos.video1.viewCount)} vs {formatNumber(selectedVideos.video2.viewCount)}
                    </span>
                    <span className="font-bold text-blue-700 dark:text-blue-300">
                      {getComparisonMetric(selectedVideos.video1, selectedVideos.video2, 'viewCount').winner} wins by {getComparisonMetric(selectedVideos.video1, selectedVideos.video2, 'viewCount').percentChange.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Likes Comparison */}
                <div className="p-4 bg-green-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">Likes</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">
                      {formatNumber(selectedVideos.video1.likeCount)} vs {formatNumber(selectedVideos.video2.likeCount)}
                    </span>
                    <span className="font-bold text-green-700 dark:text-green-300">
                      {getComparisonMetric(selectedVideos.video1, selectedVideos.video2, 'likeCount').winner} wins by {getComparisonMetric(selectedVideos.video1, selectedVideos.video2, 'likeCount').percentChange.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Comments Comparison */}
                <div className="p-4 bg-purple-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Comments</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">
                      {formatNumber(selectedVideos.video1.commentCount)} vs {formatNumber(selectedVideos.video2.commentCount)}
                    </span>
                    <span className="font-bold text-purple-700 dark:text-purple-300">
                      {getComparisonMetric(selectedVideos.video1, selectedVideos.video2, 'commentCount').winner} wins by {getComparisonMetric(selectedVideos.video1, selectedVideos.video2, 'commentCount').percentChange.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Engagement Rate Comparison */}
                <div className="p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Engagement Rate</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">
                      {calculateEngagementRate(selectedVideos.video1).toFixed(2)}% vs {calculateEngagementRate(selectedVideos.video2).toFixed(2)}%
                    </span>
                    <span className="font-bold text-orange-700 dark:text-orange-300">
                      {calculateEngagementRate(selectedVideos.video1) > calculateEngagementRate(selectedVideos.video2) ? 'Video 1' : 'Video 2'} has higher engagement
                    </span>
                  </div>
                </div>

                {/* AI Insights */}
                <div className="p-4 bg-indigo-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-semibold text-indigo-900 dark:text-indigo-100 mb-2">AI-Powered Insights</h3>
                  <p className="text-sm text-indigo-800 dark:text-indigo-200">
                    {getComparisonMetric(selectedVideos.video1, selectedVideos.video2, 'viewCount').winner} performed better overall. 
                    Consider analyzing the thumbnail, title, and upload time of the winning video to understand what drove its success. 
                    The engagement rate suggests that {calculateEngagementRate(selectedVideos.video1) > calculateEngagementRate(selectedVideos.video2) ? 'Video 1' : 'Video 2'}'s content resonated better with the audience.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}
