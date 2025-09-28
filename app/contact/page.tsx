"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Clock, Send, Shield, AlertCircle, HelpCircle } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help with technical issues and general inquiries",
    contact: "support@idps-security.com",
    availability: "24/7 Response",
  },
  {
    icon: Phone,
    title: "Emergency Hotline",
    description: "Critical security incidents and urgent support",
    contact: "+xx xxxxxxxxxx",
    availability: "24/7 Available",
  },
  {
    icon: MapPin,
    title: "Headquarters",
    description: "Visit our main office for in-person consultations",
    contact: "Abc bldg, efg city, hijk-000000",
    availability: "Mon-Fri 9AM-6PM",
  },
]

const supportCategories = [
  { value: "technical", label: "Technical Support", icon: AlertCircle },
  { value: "sales", label: "Sales Inquiry", icon: Phone },
  { value: "general", label: "General Question", icon: HelpCircle },
  { value: "security", label: "Security Incident", icon: Shield },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    category: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    // Reset form
    setFormData({
      name: "",
      email: "",
      organization: "",
      category: "",
      subject: "",
      message: "",
    })
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground text-balance">Get in Touch</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Have questions about IDPS or need support? Our security experts are here to help you protect your
            infrastructure.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <Card key={index}>
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{method.title}</CardTitle>
                  <CardDescription className="text-pretty">{method.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="mb-2 font-medium text-foreground">{method.contact}</p>
                  <Badge variant="secondary">{method.availability}</Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Send className="h-5 w-5 text-primary" />
                  <span>Send us a Message</span>
                </CardTitle>
                <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization</Label>
                    <Input
                      id="organization"
                      value={formData.organization}
                      onChange={(e) => handleInputChange("organization", e.target.value)}
                      placeholder="Your Company Name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {supportCategories.map((category) => {
                          const Icon = category.icon
                          return (
                            <SelectItem key={category.value} value={category.value}>
                              <div className="flex items-center space-x-2">
                                <Icon className="h-4 w-4" />
                                <span>{category.label}</span>
                              </div>
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      placeholder="Brief description of your inquiry"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Please provide details about your inquiry or issue..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </div>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Additional Information */}
          <div className="space-y-6">
            {/* Business Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Business Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Monday - Friday</span>
                  <span className="text-sm font-medium text-foreground">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Saturday</span>
                  <span className="text-sm font-medium text-foreground">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Sunday</span>
                  <span className="text-sm font-medium text-foreground">Closed</span>
                </div>
                <div className="mt-4 rounded-lg bg-primary/10 p-3">
                  <p className="text-xs text-primary">
                    Emergency security incidents are handled 24/7. Call our emergency hotline for immediate assistance.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked</CardTitle>
                <CardDescription>Common questions about IDPS</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-foreground">How quickly can IDPS be deployed?</h4>
                  {/* <p className="text-xs text-muted-foreground text-pretty">
                    Most deployments are completed within 24-48 hours, depending on your infrastructure complexity.
                  </p> */}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground">What cloud platforms are supported?</h4>
                  {/* <p className="text-xs text-muted-foreground text-pretty">
                    IDPS works with all major cloud providers including AWS, Azure, Google Cloud, and private VPS
                    environments.
                  </p> */}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground">Is there a trial period available?</h4>
                  <p className="text-xs text-muted-foreground text-pretty">
                    Yes, we offer a 30-day free trial with full access to all features and dedicated support.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Security Notice */}
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Shield className="h-5 w-5" />
                  <span>Security Notice</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-pretty">
                  For security incidents or vulnerabilities, please use our encrypted communication channels or call our
                  emergency hotline directly. Do not include sensitive information in regular contact forms.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
