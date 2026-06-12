"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Calendar, ArrowLeft, Plus, Video as VideoIcon, Clock } from "lucide-react"

interface ScheduledVideo {
  id: string
  title: string
  scheduledDate: string
  scheduledTime: string
  status: "scheduled" | "published" | "draft"
  thumbnail?: string
}

export default function CalendarPage() {
  const [selectedMonth, setSelectedMonth] = useState(new Date())
  const [showAddModal, setShowAddModal] = useState(false)

  // Mock scheduled videos - in real app, this would come from API/database
  const scheduledVideos: ScheduledVideo[] = [
    { id: "1", title: "Tutorial: Getting Started", scheduledDate: "2024-06-15", scheduledTime: "18:00", status: "published" },
    { id: "2", title: "Advanced Tips Part 1", scheduledDate: "2024-06-18", scheduledTime: "15:00", status: "published" },
    { id: "3", title: "Q&A Session", scheduledDate: "2024-06-22", scheduledTime: "12:00", status: "scheduled" },
    { id: "4", title: "Product Review", scheduledDate: "2024-06-25", scheduledTime: "18:00", status: "scheduled" },
    { id: "5", title: "Behind the Scenes", scheduledDate: "2024-06-28", scheduledTime: "21:00", status: "draft" },
  ]

  function getDaysInMonth(date: Date): number {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  function getFirstDayOfMonth(date: Date): number {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  function getVideosForDate(date: Date): ScheduledVideo[] {
    const dateStr = date.toISOString().split('T')[0]
    return scheduledVideos.filter(video => video.scheduledDate === dateStr)
  }

  function getStatusColor(status: string): string {
    switch (status) {
      case "published": return "bg-green-500"
      case "scheduled": return "bg-blue-500"
      case "draft": return "bg-yellow-500"
      default: return "bg-gray-500"
    }
  }

  function previousMonth() {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))
  }

  function nextMonth() {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))
  }

  const daysInMonth = getDaysInMonth(selectedMonth)
  const firstDay = getFirstDayOfMonth(selectedMonth)
  const monthName = selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => window.location.href = '/dashboard'}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Content Calendar</h1>
              <p className="text-gray-600 dark:text-gray-400">Plan and schedule your content</p>
            </div>
          </div>
          <div className="flex gap-2">
            <ThemeToggle />
            <Button variant="outline" onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Video
            </Button>
          </div>
        </header>

        {/* Calendar */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {monthName}
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={previousMonth}>
                  Previous
                </Button>
                <Button variant="outline" size="sm" onClick={nextMonth}>
                  Next
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <div key={day} className="text-center font-semibold text-gray-700 dark:text-gray-300 text-sm">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for days before the first day of the month */}
              {Array.from({ length: firstDay }).map((_, index) => (
                <div key={`empty-${index}`} className="h-24" />
              ))}
              
              {/* Days of the month */}
              {Array.from({ length: daysInMonth }).map((_, index) => {
                const date = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), index + 1)
                const dayVideos = getVideosForDate(date)
                const isToday = new Date().toDateString() === date.toDateString()
                
                return (
                  <div
                    key={index}
                    className={`h-24 p-2 rounded-lg border ${
                      isToday ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'
                    } hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer`}
                  >
                    <div className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      {index + 1}
                    </div>
                    {dayVideos.length > 0 && (
                      <div className="space-y-1">
                        {dayVideos.slice(0, 2).map(video => (
                          <div
                            key={video.id}
                            className={`text-xs p-1 rounded ${getStatusColor(video.status)} text-white truncate`}
                            title={video.title}
                          >
                            {video.title}
                          </div>
                        ))}
                        {dayVideos.length > 2 && (
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            +{dayVideos.length - 2} more
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Videos */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Upcoming Videos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledVideos
                .filter(video => video.status === "scheduled")
                .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
                .map(video => (
                  <div key={video.id} className="flex items-center justify-between p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                        <VideoIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{video.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(video.scheduledDate).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} at {video.scheduledTime}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Publish Now</Button>
                    </div>
                  </div>
                ))}
              {scheduledVideos.filter(video => video.status === "scheduled").length === 0 && (
                <p className="text-center text-gray-600 dark:text-gray-400 py-8">
                  No scheduled videos. Click "Add Video" to schedule content.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Draft Videos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <VideoIcon className="h-5 w-5" />
              Draft Videos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledVideos
                .filter(video => video.status === "draft")
                .map(video => (
                  <div key={video.id} className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                        <VideoIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{video.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Scheduled: {new Date(video.scheduledDate).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Schedule</Button>
                    </div>
                  </div>
                ))}
              {scheduledVideos.filter(video => video.status === "draft").length === 0 && (
                <p className="text-center text-gray-600 dark:text-gray-400 py-8">
                  No draft videos.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Add Video Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>Schedule New Video</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Video Title
                    </label>
                    <input
                      type="text"
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white"
                      placeholder="Enter video title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Scheduled Date
                    </label>
                    <input
                      type="date"
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Scheduled Time
                    </label>
                    <input
                      type="time"
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white"
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" onClick={() => setShowAddModal(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setShowAddModal(false)}>
                      Schedule
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </main>
  )
}
