"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export function SignUpForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    ageGrade: "",
    reason: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Connect to backend or email service
    console.log("Form submitted:", formData)
    alert("Thank you for your interest! We will contact you soon.")
    setFormData({ fullName: "", email: "", ageGrade: "", reason: "" })
  }

  return (
    <section id="signup" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Join the Summer <span className="text-primary">Cohort</span>
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            Ready to start your coding journey? Fill out the form below to apply for our upcoming summer program.
          </p>
        </div>

        <Card className="p-8 bg-card border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-card-foreground">
                Full Name
              </Label>
              <Input
                id="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-card-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ageGrade" className="text-card-foreground">
                Age / Grade (Optional)
              </Label>
              <Input
                id="ageGrade"
                placeholder="e.g., 16 / 10th grade"
                value={formData.ageGrade}
                onChange={(e) => setFormData({ ...formData, ageGrade: e.target.value })}
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason" className="text-card-foreground">
                Why do you want to join?
              </Label>
              <Textarea
                id="reason"
                placeholder="Tell us what interests you about Digital Builders..."
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                required
                rows={5}
                className="bg-background border-border text-foreground resize-none"
              />
            </div>

            <Button type="submit" size="lg" className="w-full">
              Join Digital Builders
            </Button>
          </form>
        </Card>
      </div>
    </section>
  )
}
