import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import type { HeroSlide } from '../../../shared/types/content'

interface HeroSliderProps {
  slides?: HeroSlide[]
}

export function HeroSlider({ slides }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const slideCount = slides?.length || 0

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slideCount)
  }, [slideCount])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount)
  }, [slideCount])

  // Auto-advance every 5s
  useEffect(() => {
    if (slideCount <= 1) return
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide, slideCount])

  if (!slides || slides.length === 0) return null

  return (
    <div className="relative overflow-hidden">
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0">
            {slide.linkUrl ? (
              <Link to={slide.linkUrl} className="block">
                <img
                  src={slide.imageUrl}
                  alt={slide.title || ''}
                  className="w-full object-cover"
                />
              </Link>
            ) : (
              <img
                src={slide.imageUrl}
                alt={slide.title || ''}
                className="w-full object-cover"
              />
            )}
          </div>
        ))}
      </div>

      {/* Navigation arrows — matching v1 style */}
      {slideCount > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 px-2 py-1 text-white hover:bg-black/50"
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 px-2 py-1 text-white hover:bg-black/50"
            aria-label="Next"
          >
            ›
          </button>
          {/* Counter — matching v1 "1 of 4" display */}
          <div className="absolute bottom-2 right-2 bg-black/40 px-2 py-0.5 text-[11px] text-white">
            {currentIndex + 1} of {slideCount}
          </div>
        </>
      )}
    </div>
  )
}

