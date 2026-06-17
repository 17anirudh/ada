"use client";

import Autoplay from "embla-carousel-autoplay"
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel"
import Image from "next/image"

const map: Record<string, string> = {
    "https://www.ada.gov.in/images/mk1-2.jpg": "LCA AirForce Mark 1",
    "https://www.ada.gov.in/images/mark1a.jpg": "LCA AirForce Mark 1A",
    "https://www.ada.gov.in/images/navy.jpg": "LCA Navy Mark 1A",
    "https://www.ada.gov.in/images/mk2.gif": "LCA AirForce Mark 2",
    "https://www.ada.gov.in/images/amca1.jpg": "AMCA"
}

const externalLinks: Record<string, string> = {
    "https://www.mygov.in/": "My Gov Website",
    "https://www.india.gov.in/": "India Gov Website",
    "https://www.drdo.gov.in/": "DRDO Website",
    "https://www.rac.gov.in/": "RAC Website"
};

export function Slideshow() {
    return (
        <Carousel
            opts={{ align: 'start' }}
            plugins={[Autoplay({ delay: 2000 })]}
        >
            <CarouselContent className="w-full">
                {Object.keys(map).map((url, index) => (
                <CarouselItem key={index} className="flex flex-col gap-5 md:basis-1/2">
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg p-4">
                        <Image 
                            src={url}
                            alt={map[url]}
                            fill
                            loading="eager"
                            sizes="(max-width: 768px) 100vw, 70vw"
                            className="object-cover scale-110 transition-transform duration-100 ease-out"
                        />
                    </div>
                    <h3 className="text-center text-lg font-semibold">{map[url]}</h3>
                </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    )
}

export function ExternalSites() {  
  return (
    <section id="external" className="container">
      <h2>External Sites</h2>
      <div className="flex flex-wrap gap-2">
        {Object.entries(externalLinks).map(([url, name]) => (
            <a 
              href={url} 
              key={url}
              target="_blank" 
              onClick={(e) => {
                e.preventDefault();
                if (confirm(`You are about to leave this site and visit:\n${name}\n\nDo you wish to continue?`)) {
                  window.open(url, '_blank');
                }
              }}
              className="p-2 border rounded-4xl"
            >
              {name}
            </a>
        ))}
      </div>
    </section>
  )
}

export function Middle() {
  return (
    <section id="middle" className="w-full flex flex-col sm:flex-row gap-8 rounded-xl border">
      <div className="flex-1 p-10">
        <h2 className="text-center underline text-lg font-semibold mb-4">Latest News</h2>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-4 rounded bg-muted animate-pulse" />
          ))}
        </div>
      </div>

      <div className="flex-1 p-10">
        <h2 className="text-center underline text-lg font-semibold mb-4">Moments</h2>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src="https://www.ada.gov.in/data1/moments/adahq.jpg"
            alt="ADA Building"
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

    </section>
  )
}