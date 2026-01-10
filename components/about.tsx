import { Card } from "@/components/ui/card"
import { Users, Lightbulb, Rocket } from "lucide-react"

export function About() {
  const features = [
    {
      icon: Lightbulb,
      title: "Beginner Friendly",
      description: "No prior experience needed. We start from the basics and build up your skills step by step.",
    },
    {
      icon: Rocket,
      title: "Project-Based Learning",
      description:
        "Learn by building real applications. Every lesson translates into tangible projects you can showcase.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work with peers on group projects. Develop teamwork skills essential for modern development.",
    },
  ]

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            About the <span className="text-primary">Program</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
            Digital Builders is a hands-on coding class where students learn programming fundamentals and build real
            projects. We focus on problem-solving, creativity, and collaboration to prepare the next generation of
            builders.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-8 bg-card border-border hover:border-primary/50 transition-colors group">
                <div className="mb-4 p-3 rounded-lg bg-primary/10 w-fit">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
