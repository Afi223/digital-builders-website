import { Code2 } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-4 bg-card border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-card-foreground">Digital Builders</span>
          </div>

          <div className="text-center md:text-left">
            <p className="text-muted-foreground mb-2">
              Contact:{" "}
              <a href="mailto:hello@digitalbuilders.com" className="text-primary hover:underline">
                abdiqani.hassan13@gmail.com
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Digital Builders. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
