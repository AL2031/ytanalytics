"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { DollarSign, TrendingUp, ArrowLeft, Calendar, BarChart3 } from "lucide-react"

interface RevenueData {
  month: string
  views: number
  cpm: number
  revenue: number
  adRevenue: number
  membershipRevenue: number
  superChatRevenue: number
}

export default function RevenuePage() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("6months")

  // Mock revenue data - in real app, this would come from API
  const revenueData: RevenueData[] = [
    { month: "Jan 2024", views: 1500000, cpm: 2.50, revenue: 3750, adRevenue: 3750, membershipRevenue: 0, superChatRevenue: 0 },
    { month: "Feb 2024", views: 1800000, cpm: 2.80, revenue: 5040, adRevenue: 5040, membershipRevenue: 0, superChatRevenue: 0 },
    { month: "Mar 2024", views: 2200000, cpm: 3.00, revenue: 6600, adRevenue: 6600, membershipRevenue: 0, superChatRevenue: 0 },
    { month: "Apr 2024", views: 2000000, cpm: 2.90, revenue: 5800, adRevenue: 5800, membershipRevenue: 0, superChatRevenue: 0 },
    { month: "May 2024", views: 2500000, cpm: 3.20, revenue: 8000, adRevenue: 8000, membershipRevenue: 0, superChatRevenue: 0 },
    { month: "Jun 2024", views: 2800000, cpm: 3.50, revenue: 9800, adRevenue: 9800, membershipRevenue: 0, superChatRevenue: 0 },
  ]

  const totalRevenue = revenueData.reduce((sum, data) => sum + data.revenue, 0)
  const totalViews = revenueData.reduce((sum, data) => sum + data.views, 0)
  const avgCPM = revenueData.reduce((sum, data) => sum + data.cpm, 0) / revenueData.length
  const monthlyGrowth = ((revenueData[revenueData.length - 1].revenue - revenueData[revenueData.length - 2].revenue) / revenueData[revenueData.length - 2].revenue) * 100

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  }

  function formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Revenue Estimation</h1>
              <p className="text-gray-600 dark:text-gray-400">Track and estimate your channel earnings</p>
            </div>
          </div>
          <div className="flex gap-2">
            <ThemeToggle />
          </div>
        </header>

        {/* Period Selector */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Select Period
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {["1month", "3months", "6months", "1year"].map(period => (
                <Button
                  key={period}
                  variant={selectedPeriod === period ? "default" : "outline"}
                  onClick={() => setSelectedPeriod(period)}
                  size="sm"
                >
                  {period === "1month" ? "1 Month" : period === "3months" ? "3 Months" : period === "6months" ? "6 Months" : "1 Year"}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                <span className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalRevenue)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-500" />
                <span className="text-2xl font-bold text-gray-900 dark:text-white">{formatNumber(totalViews)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Average CPM</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-purple-500" />
                <span className="text-2xl font-bold text-gray-900 dark:text-white">${avgCPM.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <TrendingUp className={`h-5 w-5 ${monthlyGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className={`text-2xl font-bold ${monthlyGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {monthlyGrowth >= 0 ? '+' : ''}{monthlyGrowth.toFixed(1)}%
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Breakdown Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Revenue Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueData.map((data, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{data.month}</span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(data.revenue)}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                    <div
                      className="bg-blue-500 h-4 rounded-full transition-all"
                      style={{ width: `${(data.revenue / Math.max(...revenueData.map(d => d.revenue))) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                    <span>{formatNumber(data.views)} views</span>
                    <span>CPM: ${data.cpm.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Sources */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Revenue Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100">Ad Revenue</h3>
                  <span className="text-xl font-bold text-blue-700 dark:text-blue-300">
                    {formatCurrency(totalRevenue)}
                  </span>
                </div>
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Revenue from ads displayed on your videos
                </p>
                <div className="mt-2 w-full bg-blue-200 dark:bg-blue-900 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "100%" }} />
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-green-900 dark:text-green-100">Channel Memberships</h3>
                  <span className="text-xl font-bold text-green-700 dark:text-green-300">
                    {formatCurrency(0)}
                  </span>
                </div>
                <p className="text-sm text-green-800 dark:text-green-200">
                  Revenue from channel memberships (not enabled)
                </p>
                <div className="mt-2 w-full bg-green-200 dark:bg-green-900 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "0%" }} />
                </div>
              </div>

              <div className="p-4 bg-purple-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100">Super Chat & Super Thanks</h3>
                  <span className="text-xl font-bold text-purple-700 dark:text-purple-300">
                    {formatCurrency(0)}
                  </span>
                </div>
                <p className="text-sm text-purple-800 dark:text-purple-200">
                  Revenue from live stream Super Chats and Super Thanks
                </p>
                <div className="mt-2 w-full bg-purple-200 dark:bg-purple-900 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: "0%" }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI-Powered Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              AI-Powered Revenue Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 dark:bg-gray-700 rounded-lg">
                <h3 className="font-semibold text-indigo-900 dark:text-indigo-100 mb-2">Revenue Trend</h3>
                <p className="text-sm text-indigo-800 dark:text-indigo-200">
                  Your revenue has been steadily increasing over the past 6 months with a {monthlyGrowth.toFixed(1)}% growth rate. 
                  Based on current trends, you can expect to reach ${formatCurrency(totalRevenue * 1.2)} in the next period if you maintain your current upload schedule and engagement levels.
                </p>
              </div>
              <div className="p-4 bg-yellow-50 dark:bg-gray-700 rounded-lg">
                <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">CPM Optimization</h3>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  Your average CPM of ${avgCPM.toFixed(2)} is above the industry average. To further optimize, consider creating content in high-value niches and targeting audiences in regions with higher ad rates.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-gray-700 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">Revenue Diversification</h3>
                <p className="text-sm text-green-800 dark:text-green-200">
                  Currently, 100% of your revenue comes from ad revenue. Consider enabling channel memberships and Super Chat during live streams to diversify your income sources and increase overall revenue potential.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
