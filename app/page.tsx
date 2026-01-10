import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Gallery } from "@/components/gallery"
import { WhatStudentsLearn } from "@/components/what-students-learn"
import { SignUpForm } from "@/components/signup-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Gallery />
      <WhatStudentsLearn />
      <SignUpForm />
      <Footer />
    </main>
  )
}
