"use client"

import * as React from "react"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

interface ImageCarouselProps {
  images: string[]
  title: string
}

export default function ImageCarousel({ images, title }: ImageCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  )
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!api) return

    setCount(images.length)

    const onSelect = () => {
      const selectedIndex = api.selectedScrollSnap()
      setCurrent(Math.max(0, Math.min(selectedIndex, images.length - 1)))
    }

    onSelect()
    api.on("select", onSelect)

    return () => {
      api.off("select", onSelect)
    }
  }, [api, images.length])

  const scrollToIndex = (index: number) => {
    plugin.current.stop()
    api?.scrollTo(index)
  }

  return (
    <div className="flex flex-col gap-4">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full rounded-lg overflow-hidden bg-muted"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="relative">
          {images.map((img, index) => (
            <CarouselItem key={index} className="relative w-full h-125">
              <Image
                src={img}
                alt={`${title} image ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 396px"
                className="object-cover"
                priority={index === 0}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-4 bg-black/60 hover:bg-black/80 text-white border-0" aria-label="Previous image" />
            <CarouselNext className="right-4 bg-black/60 hover:bg-black/80 text-white border-0" aria-label="Next image" />
          </>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium z-10" aria-live="polite">
            {current + 1} / {count}
          </div>
        )}
      </Carousel>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label="Image thumbnails">
          {images.map((img, index) => (
            <button
              key={index}
              role="tab"
              aria-selected={index === current}
              aria-label={`View image ${index + 1}`}
              onClick={() => scrollToIndex(index)}
              className={`relative w-20 h-20 bg-muted rounded-lg shrink-0 overflow-hidden border-2 transition-all duration-fast ${
                index === current
                  ? "border-foreground ring-2 ring-foreground"
                  : "border-border hover:border-muted-foreground"
              }`}
            >
              <Image
                src={img}
                alt={`${title} thumbnail ${index + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
