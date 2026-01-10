"use client"

import { Card } from "@/components/ui/card"
import { useState } from "react"
import { X } from "lucide-react"

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const images = [
    {
      caption: "",
      src: "/DSC01132.Jpg",
    },
    {
      caption: "",
      src: "/IMG_3010.jpg",
    },
    {
      caption: "",
      src: "/IMG_3014.jpg.png",
    },
    {
      caption: "",
      src: "/IMG_3018.jpg",
    },
    {
      caption: "",
      src: "/IMG_3022.jpg",
    },
    {
      caption: "",
      src: "/IMG_4692.jpg",
    },
  ]

  return (
    <>
      <section id="gallery" className="py-24 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Past <span className="text-primary">Cohort</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Take a look at our previous cohort and the amazing projects they built together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <Card
                key={index}
                className="overflow-hidden group cursor-pointer bg-card border-border hover:border-primary/50 transition-all"
                onClick={() => setSelectedImage(index)}
              >
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium text-card-foreground">
                    {image.caption}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-card/10 hover:bg-card/20 text-foreground transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-6 w-6" />
          </button>

          <div className="max-w-5xl w-full">
            <img
              src={images[selectedImage].src}
              alt={images[selectedImage].caption}
              className="w-full h-auto rounded-lg"
            />
            <p className="text-center text-foreground mt-4 text-lg">
              {images[selectedImage].caption}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
