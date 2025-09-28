"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, TrendingDown, Shield, AlertTriangle, Download } from "lucide-react"

// Mock data for charts
const threatData = [
  { time: "00:00", threats: 12, blocked: 8 },
  { time: "04:00", threats: 8, blocked: 6 },
  { time: "08:00", threats: 24, blocked: 18 },
  { time: "12:00", threats: 45, blocked: 32 },
  { time: "16:00", threats: 38, blocked: 29 },
  { time: "20:00", threats: 28, blocked: 22 },
]

const ipBlockingData = [
  { date: "Mon", blocked: 156, suspicious: 89 },
  { date: "Tue", blocked: 203, suspicious: 124 },
  { date: "Wed", blocked: 178, suspicious: 98 },
  { date: "Thu", blocked: 247, suspicious: 156 },
  { date: "Fri", blocked: 189, suspicious: 112 },
  { date: "Sat", blocked: 134, suspicious: 78 },
  { date: "Sun", blocked: 167, suspicious: 94 },
]

const aiModelData = [
  { week: "Week 1", accuracy: 94.2, falsePositives: 5.8 },
  { week: "Week 2", accuracy: 95.1, falsePositives: 4.9 },
  { week: "Week 3", accuracy: 96.8, falsePositives: 3.2 },
  { week: "Week 4", accuracy: 98.7, falsePositives: 1.3 },
]

const topThreats = [
  { type: "Brute Force", count: 89, percentage: 34 },
  { type: "Port Scanning", count: 67, percentage: 26 },
  { type: "DDoS Attempts", count: 45, percentage: 17 },
  { type: "Malware Traffic", count: 32, percentage: 12 },
  { type: "SQL Injection", count: 28, percentage: 11 },
]

export default function StatsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground text-balance">Security Analytics</h1>
            <p className="mt-2 text-muted-foreground text-pretty">
              Comprehensive insights into network security patterns and threat intelligence.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Select defaultValue="7d">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Report</span>
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Threats</CardTitle>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">1,247</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-success" />
                +8.2% from last week
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">IPs Blocked</CardTitle>
              <Shield className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">934</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-success" />
                +12.5% from last week
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Accuracy</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">98.7%</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-success" />
                +2.1% from last week
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">False Positives</CardTitle>
              <TrendingDown className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">1.3%</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingDown className="mr-1 h-3 w-3 text-success" />
                -0.8% from last week
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Threat Detection Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Threat Detection Timeline</CardTitle>
              <CardDescription>Real-time threat detection and blocking over the last 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  threats: {
                    label: "Threats Detected",
                    color: "hsl(var(--chart-2))",
                  },
                  blocked: {
                    label: "Threats Blocked",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={threatData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="threats"
                      stackId="1"
                      stroke="var(--color-chart-2)"
                      fill="var(--color-chart-2)"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="blocked"
                      stackId="2"
                      stroke="var(--color-chart-3)"
                      fill="var(--color-chart-3)"
                      fillOpacity={0.8}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* IP Blocking Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly IP Blocking</CardTitle>
              <CardDescription>Blocked and suspicious IPs tracked over the past week</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  blocked: {
                    label: "Blocked IPs",
                    color: "hsl(var(--chart-5))",
                  },
                  suspicious: {
                    label: "Suspicious IPs",
                    color: "hsl(var(--chart-4))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ipBlockingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="blocked" fill="var(--color-chart-4)" />
                    <Bar dataKey="suspicious" fill="var(--color-chart-1)" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* AI Model Performance */}
          <Card>
            <CardHeader>
              <CardTitle>AI Model Performance</CardTitle>
              <CardDescription>Classification accuracy and false positive rates over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  accuracy: {
                    label: "Accuracy %",
                    color: "hsl(var(--chart-3))",
                  },
                  falsePositives: {
                    label: "False Positives %",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={aiModelData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="var(--color-chart-3)"
                      strokeWidth={3}
                      dot={{ fill: "var(--color-chart-3)" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="falsePositives"
                      stroke="var(--color-chart-4)"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: "var(--color-chart-4)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Top Threat Types */}
          <Card>
            <CardHeader>
              <CardTitle>Top Threat Types</CardTitle>
              <CardDescription>Most common attack patterns detected this week</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {topThreats.map((threat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{threat.type}</p>
                      <p className="text-xs text-muted-foreground">{threat.count} incidents</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-16 rounded-full bg-muted">
                      <div className="h-2 rounded-full bg-primary" style={{ width: `${threat.percentage}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{threat.percentage}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* System Health */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>System Health Overview</CardTitle>
            <CardDescription>Current status of all IDPS components and integrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Suricata Engine</p>
                  <p className="text-xs text-muted-foreground">Network monitoring</p>
                </div>
                <Badge className="bg-success text-success-foreground">Active</Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">AbuseIPDB API</p>
                  <p className="text-xs text-muted-foreground">IP reputation</p>
                </div>
                <Badge className="bg-success text-success-foreground">Connected</Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">PyShark Analyzer</p>
                  <p className="text-xs text-muted-foreground">Packet analysis</p>
                </div>
                <Badge className="bg-success text-success-foreground">Running</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
