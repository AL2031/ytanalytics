import Papa from 'papaparse'
import jsPDF from 'jspdf'

export interface ExportData {
  channel: {
    title: string
    subscriberCount: number
    videoCount: number
    viewCount: number
  }
  videos: Array<{
    id: string
    title: string
    viewCount: number
    likeCount: number
    commentCount: number
  }>
  insights: string
}

export function exportToCSV(data: ExportData): void {
  // Prepare channel data
  const channelData = {
    'Channel Name': data.channel.title,
    'Subscribers': data.channel.subscriberCount,
    'Total Videos': data.channel.videoCount,
    'Total Views': data.channel.viewCount,
    'AI Insights': data.insights,
  }

  // Prepare video data
  const videoData = data.videos.map(video => ({
    'Video ID': video.id,
    'Video Title': video.title,
    'Views': video.viewCount,
    'Likes': video.likeCount,
    'Comments': video.commentCount,
  }))

  // Combine data
  const csvData = [
    channelData,
    {}, // Empty row separator
    ...videoData,
  ]

  // Convert to CSV
  const csv = Papa.unparse(csvData)

  // Download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', `youtube-analytics-${new Date().toISOString().split('T')[0]}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function exportToPDF(data: ExportData): void {
  const doc = new jsPDF()
  
  // Title
  doc.setFontSize(20)
  doc.text('YouTube Analytics Report', 20, 20)
  
  // Date
  doc.setFontSize(10)
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 30)
  
  // Channel Information
  doc.setFontSize(14)
  doc.text('Channel Information', 20, 45)
  
  doc.setFontSize(10)
  doc.text(`Channel Name: ${data.channel.title}`, 20, 55)
  doc.text(`Subscribers: ${data.channel.subscriberCount.toLocaleString()}`, 20, 62)
  doc.text(`Total Videos: ${data.channel.videoCount}`, 20, 69)
  doc.text(`Total Views: ${data.channel.viewCount.toLocaleString()}`, 20, 76)
  
  // AI Insights
  doc.setFontSize(14)
  doc.text('AI-Powered Insights', 20, 91)
  
  doc.setFontSize(10)
  const splitInsights = doc.splitTextToSize(data.insights, 170)
  doc.text(splitInsights, 20, 101)
  
  // Top Videos
  doc.setFontSize(14)
  doc.text('Top Performing Videos', 20, 130)
  
  doc.setFontSize(10)
  let yPos = 140
  data.videos.slice(0, 10).forEach((video, index) => {
    if (yPos > 270) {
      doc.addPage()
      yPos = 20
    }
    
    doc.text(`${index + 1}. ${video.title}`, 20, yPos)
    doc.text(`   Views: ${video.viewCount.toLocaleString()} | Likes: ${video.likeCount.toLocaleString()} | Comments: ${video.commentCount.toLocaleString()}`, 20, yPos + 6)
    yPos += 15
  })
  
  // Download
  doc.save(`youtube-analytics-${new Date().toISOString().split('T')[0]}.pdf`)
}
