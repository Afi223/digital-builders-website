import { Card } from "@/components/ui/card"
import { Code, Globe, Brain, FolderKanban } from "lucide-react"

export function WhatStudentsLearn() {
  const topics = [
    {
      icon: Code,
      title: "Programming Basics",
      description: "Master fundamental concepts including variables, functions, loops, and data structures.",
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Build interactive websites using HTML, CSS, JavaScript, and modern frameworks.",
    },
    {
      icon: Brain,
      title: "Problem Solving",
      description: "Develop critical thinking skills and learn to break down complex problems.",
    },
    {
      icon: FolderKanban,
      title: "Team Projects",
      description: "Collaborate on real-world projects using version control and agile methodologies.",
    },
  ]

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            What Students <span className="text-primary">Learn</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Our comprehensive curriculum covers everything from the fundamentals to advanced concepts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {topics.map((topic, index) => {
            const Icon = topic.icon
            return (
              <Card key={index} className="p-8 bg-card border-border hover:border-primary/50 transition-all group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-card-foreground">{topic.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{topic.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
