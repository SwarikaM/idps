import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Zap, Brain, Lock, Users, Target } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Advanced Threat Detection",
    description:
      "Real-time monitoring using Suricata engine combined with AbuseIPDB reputation data to identify and block malicious traffic before it reaches your infrastructure.",
  },
  {
    icon: Brain,
    title: "AI-Powered Classification",
    description:
      "Machine learning models continuously analyze network patterns to distinguish between legitimate and suspicious activities with xx.x% accuracy.",
  },
  {
    icon: Zap,
    title: "Automated Response",
    description:
      "Instant IP blocking across all servers in your cloud infrastructure with automatic firewall rule updates and iptables configuration.",
  },
  {
    icon: Lock,
    title: "Multi-Layer Security",
    description:
      "Integration with PyShark for deep packet analysis, providing comprehensive visibility into network traffic and potential threats.",
  },
]

const technologies = [
  { name: "Suricata", description: "Network threat detection engine", category: "Detection" },
  { name: "AbuseIPDB", description: "IP reputation and blacklist service", category: "Intelligence" },
  { name: "PyShark", description: "Python packet analysis library", category: "Analysis" },
  { name: "Machine Learning", description: "AI-powered threat classification", category: "Intelligence" },
  { name: "iptables", description: "Linux firewall management", category: "Prevention" },
  { name: "VPS Infrastructure", description: "Cloud-based deployment", category: "Platform" },
]

const stats = [
  { label: "Organizations Protected", value: "x+" },
  { label: "Threats Blocked Daily", value: "xx,xxx+" },
  { label: "AI Model Accuracy", value: "xx.x%" },
  { label: "Response Time", value: "<1s" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-16 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="mb-4 text-4xl font-bold text-foreground text-balance">
            Advanced Intrusion Detection & Prevention System
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground text-pretty">
            IDPS is a comprehensive network security solution designed for cloud organizations. We combine cutting-edge
            AI technology with proven security tools to provide real-time threat detection and automated response
            capabilities.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <Card className="mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mx-auto max-w-4xl text-lg text-muted-foreground text-pretty">
              To provide organizations with intelligent, automated network security that adapts and evolves with
              emerging threats. We believe that security should be proactive, not reactive, and our AI-driven approach
              ensures that your infrastructure stays protected against both known and unknown threats.
            </p>
          </CardContent>
        </Card>

        {/* Key Features */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-foreground text-balance">How IDPS Works</h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              Our multi-layered approach to network security combines industry-leading tools with advanced AI
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-pretty">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-foreground text-balance">Technology Stack</h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              Built on proven open-source technologies and industry-standard security tools
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {technologies.map((tech, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{tech.name}</h3>
                      <p className="text-sm text-muted-foreground text-pretty">{tech.description}</p>
                    </div>
                    <Badge variant="secondary">{tech.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Process Flow */}
        <Card className="mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Security Process Flow</CardTitle>
            <CardDescription>How IDPS protects your infrastructure in real-time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">1. Detection</h3>
                <p className="text-sm text-muted-foreground text-pretty">
                  Suricata and PyShark continuously monitor network traffic, while AbuseIPDB provides real-time IP
                  reputation data.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">2. Analysis</h3>
                <p className="text-sm text-muted-foreground text-pretty">
                  Our AI model processes the combined data to classify threats with high accuracy, learning from each
                  interaction.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">3. Response</h3>
                <p className="text-sm text-muted-foreground text-pretty">
                  Suspicious IPs are automatically blocked across all servers, with firewall rules updated in real-time.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Section */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Built for Cloud Organizations</CardTitle>
            <CardDescription>Designed by security professionals for modern infrastructure</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <p className="mx-auto max-w-3xl text-muted-foreground text-pretty">
              Our team combines decades of experience in cybersecurity, machine learning, and cloud infrastructure. We
              understand the unique challenges faced by organizations operating in cloud environments and have built
              IDPS to address these specific needs with enterprise-grade reliability and performance.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
