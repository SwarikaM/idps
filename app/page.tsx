import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, CheckCircle, Clock, Download, Activity } from "lucide-react"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground text-balance">Network Security Dashboard</h1>
          <p className="mt-2 text-muted-foreground text-pretty">
            Monitor threats, manage IP blocking, and maintain network security across your cloud infrastructure.
          </p>
        </div>

        {/* Status Overview */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Status</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">Active</div>
              <p className="text-xs text-muted-foreground">All systems operational</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Blocked IPs Today</CardTitle>
              <Shield className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">247</div>
              <p className="text-xs text-muted-foreground">+12% from yesterday</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Threats Detected</CardTitle>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">89</div>
              <p className="text-xs text-muted-foreground">Last 24 hours</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Model Status</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">98.7%</div>
              <p className="text-xs text-muted-foreground">Accuracy rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <span>Recent Threats</span>
              </CardTitle>
              <CardDescription>Latest suspicious activities detected by our AI model</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { ip: "192.168.1.45", threat: "Brute Force Attack", time: "2 minutes ago", severity: "high" },
                { ip: "10.0.0.123", threat: "Port Scanning", time: "15 minutes ago", severity: "medium" },
                { ip: "172.16.0.89", threat: "Suspicious Traffic", time: "1 hour ago", severity: "low" },
              ].map((threat, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{threat.ip}</p>
                    <p className="text-xs text-muted-foreground">{threat.threat}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        threat.severity === "high"
                          ? "destructive"
                          : threat.severity === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {threat.severity}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{threat.time}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-success" />
                <span>System Actions</span>
              </CardTitle>
              <CardDescription>Recent automated responses and manual interventions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { action: "IP Blocked", target: "203.0.113.45", time: "5 minutes ago", status: "success" },
                { action: "Firewall Updated", target: "All Servers", time: "30 minutes ago", status: "success" },
                {
                  action: "AI Model Retrained",
                  target: "Classification Engine",
                  time: "2 hours ago",
                  status: "success",
                },
              ].map((action, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{action.action}</p>
                    <p className="text-xs text-muted-foreground">{action.target}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-xs text-muted-foreground">{action.time}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Generate reports and manage system settings</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Button className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download Security Report</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Clock className="h-4 w-4" />
              <span>Schedule Report</span>
            </Button>
            {/* <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Activity className="h-4 w-4" />
              <span>Retrain AI Model</span>
            </Button> */}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
