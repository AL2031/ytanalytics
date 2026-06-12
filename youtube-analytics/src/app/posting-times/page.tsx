"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Clock, TrendingUp, ArrowLeft, Calendar } from "lucide-react"

interface TimeSlot {
  hour: number
  day: string
  avgViews: number
  avgEngagement: number
  videoCount: number
}

export default function PostingTimesPage() {
  const [selectedDay, setSelectedDay] = useState<string>("all")

  // Mock data - in real app, this would come from API analysis
  const timeSlots: TimeSlot[] = [
    { hour: 9, day: "Monday", avgViews: 45000, avgEngagement: 8.5, videoCount: 5 },
    { hour: 12, day: "Monday", avgViews: 62000, avgEngagement: 9.2, videoCount: 8 },
    { hour: 15, day: "Monday", avgViews: 58000, avgEngagement: 8.8, videoCount: 6 },
    { hour: 18, day: "Monday", avgViews: 75000, avgEngagement: 10.1, videoCount: 7 },
    { hour: 21, day: "Monday", avgViews: 68000, avgEngagement: 9.5, videoCount: 5 },
    { hour: 9, day: "Tuesday", avgViews: 48000, avgEngagement: 8.7, videoCount: 4 },
    { hour: 12, day: "Tuesday", avgViews: 59000, avgEngagement: 9.0, videoCount: 6 },
    { hour: 15, day: "Tuesday", avgViews: 61000, avgEngagement: 9.1, videoCount: 5 },
    { hour: 18, day: "Tuesday", avgViews: 78000, avgEngagement: 10.3, videoCount: 8 },
    { hour: 21, day: "Tuesday", avgViews: 72000, avgEngagement: 9.8, videoCount: 6 },
    { hour: 9, day: "Wednesday", avgViews: 52000, avgEngagement: 8.9, videoCount: 5 },
    { hour: 12, day: "Wednesday", avgViews: 65000, avgEngagement: 9.4, videoCount: 7 },
    { hour: 15, day: "Wednesday", avgViews: 63000, avgEngagement: 9.2, videoCount: 6 },
    { hour: 18, day: "Wednesday", avgViews: 82000, avgEngagement: 10.5, videoCount: 9 },
    { hour: 21, day: "Wednesday", avgViews: 76000, avgEngagement: 10.0, videoCount: 7 },
    { hour: 9, day: "Thursday", avgViews: 47000, avgEngagement: 8.6, videoCount: 4 },
    { hour: 12, day: "Thursday", avgViews: 57000, avgEngagement: 8.9, videoCount: 5 },
    { hour: 15, day: "Thursday", avgViews: 60000, avgEngagement: 9.0, videoCount: 6 },
    { hour: 18, day: "Thursday", avgViews: 74000, avgEngagement: 10.2, videoCount: 8 },
    { hour: 21, day: "Thursday", avgViews: 69000, avgEngagement: 9.6, videoCount: 6 },
    { hour: 9, day: "Friday", avgViews: 43000, avgEngagement: 8.4, videoCount: 3 },
    { hour: 12, day: "Friday", avgViews: 55000, avgEngagement: 8.8, videoCount: 5 },
    { hour: 15, day: "Friday", avgViews: 57000, avgEngagement: 8.9, videoCount: 5 },
    { hour: 18, day: "Friday", avgViews: 71000, avgEngagement: 10.0, videoCount: 7 },
    { hour: 21, day: "Friday", avgViews: 66000, avgEngagement: 9.4, videoCount: 6 },
    { hour: 9, day: "Saturday", avgViews: 38000, avgEngagement: 8.2, videoCount: 4 },
    { hour: 12, day: "Saturday", avgViews: 51000, avgEngagement: 8.7, videoCount: 6 },
    { hour: 15, day: "Saturday", avgViews: 54000, avgEngagement: 8.8, videoCount: 5 },
    { hour: 18, day: "Saturday", avgViews: 67000, avgEngagement: 9.8, videoCount: 7 },
    { hour: 21, day: "Saturday", avgViews: 62000, avgEngagement: 9.3, videoCount: 6 },
    { hour: 9, day: "Sunday", avgViews: 40000, avgEngagement: 8.3, videoCount: 4 },
    { hour: 12, day: "Sunday", avgViews: 53000, avgEngagement: 8.8, videoCount: 5 },
    { hour: 15, day: "Sunday", avgViews: 56000, avgEngagement: 8.9, videoCount: 5 },
    { hour: 18, day: "Sunday", avgViews: 69000, avgEngagement: 9.9, videoCount: 6 },
    { hour: 21, day: "Sunday", avgViews: 64000, avgEngagement: 9.5, videoCount: 5 },
  ]

  const days = ["all", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  const filteredSlots = selectedDay === "all" 
    ? timeSlots 
    : timeSlots.filter(slot => slot.day === selectedDay)

  const bestSlots = [...filteredSlots].sort((a, b) => b.avgEngagement - a.avgEngagement).slice(0, 5)

  function formatHour(hour: number): string {
    if (hour === 0) return "12 AM"
    if (hour === 12) return "12 PM"
    if (hour < 12) return `${hour} AM`
    return `${hour - 12} PM`
  }

  function getEngagementColor(engagement: number): string {
    if (engagement >= 10) return "bg-green-500"
    if (engagement >= 9) return "bg-blue-500"
    if (engagement >= 8) return "bg-yellow-500"
    return "bg-gray-500"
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Best Posting Times</h1>
              <p className="text-gray-600 dark:text-gray-400">Optimal upload times based on performance data</p>
            </div>
          </div>
          <ThemeToggle />
        </header>

        {/* Day Filter */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Filter by Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {days.map(day => (
                <Button
                  key={day}
                  variant={selectedDay === day ? "default" : "outline"}
                  onClick={() => setSelectedDay(day)}
                  size="sm"
                >
                  {day === "all" ? "All Days" : day}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Best Time Slots */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Top Performing Time Slots
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bestSlots.map((slot, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${getEngagementColor(slot.avgEngagement)} flex items-center justify-center text-white font-bold`}>
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {slot.day} at {formatHour(slot.hour)}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Based on {slot.videoCount} videos
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {slot.avgEngagement.toFixed(1)}%
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Avg Engagement</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Heatmap */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Performance Heatmap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="p-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Time</th>
                    {days.slice(1).map(day => (
                      <th key={day} className="p-2 text-center text-sm font-medium text-gray-700 dark:text-gray-300">
                        {day.slice(0, 3)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[9, 12, 15, 18, 21].map(hour => (
                    <tr key={hour}>
                      <td className="p-2 text-sm text-gray-700 dark:text-gray-300">{formatHour(hour)}</td>
                      {days.slice(1).map(day => {
                        const slot = timeSlots.find(s => s.day === day && s.hour === hour)
                        const engagement = slot?.avgEngagement || 0
                        const bgColor = engagement >= 10 
                          ? "bg-green-500" 
                          : engagement >= 9 
                          ? "bg-blue-500" 
                          : engagement >= 8 
                          ? "bg-yellow-500" 
                          : "bg-gray-300 dark:bg-gray-600"
                        return (
                          <td key={day} className="p-2 text-center">
                            <div 
                              className={`w-full h-8 ${bgColor} rounded flex items-center justify-center text-xs font-medium text-white`}
                              title={`${day} ${formatHour(hour)}: ${engagement.toFixed(1)}%`}
                            >
                              {engagement > 0 ? engagement.toFixed(1) : "-"}
                            </div>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-center gap-4 mt-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Excellent (10%+)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>Good (9-10%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span>Average (8-9%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <span>Below Average</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              AI-Powered Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Optimal Posting Window</h3>
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Based on your channel's performance data, the best time to upload is <strong>Wednesday at 6 PM</strong> with an average engagement rate of 10.5%. This time slot consistently outperforms others across multiple metrics.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-gray-700 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">Day Selection</h3>
                <p className="text-sm text-green-800 dark:text-green-200">
                  Wednesday and Tuesday show the highest engagement rates. Consider scheduling your most important content for these days to maximize reach and interaction.
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-gray-700 rounded-lg">
                <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Time Strategy</h3>
                <p className="text-sm text-purple-800 dark:text-purple-200">
                  Evening uploads (6 PM - 9 PM) perform significantly better than morning uploads. This aligns with your audience's peak viewing hours. Avoid posting before 12 PM for optimal results.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
