// src/components/shopping-view/ProductImageSlider.jsx
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ProductImageSlider({
  images,
  currentImage,
  setCurrentImage,
}) {
  const sliderRef = useRef(null)
  const startX = useRef(0)
  const isDragging = useRef(false)

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length)
  const prevImage = () =>
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)

  const handleTouchStart = (e) => {
    startX.current = e.touches ? e.touches[0].clientX : e.clientX
    isDragging.current = true
  }

  const handleTouchMove = (e) => {
    if (!isDragging.current) return
    const currentX = e.touches ? e.touches[0].clientX : e.clientX
    const diff = startX.current - currentX
    if (diff > 50) {
      nextImage()
      isDragging.current = false
    } else if (diff < -50) {
      prevImage()
      isDragging.current = false
    }
  }

  const handleTouchEnd = () => {
    isDragging.current = false
  }

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden cursor-grab md:cursor-auto"
      onMouseDown={handleTouchStart}
      onMouseMove={handleTouchMove}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}>
      {/* Slider container */}
      <div
        ref={sliderRef}
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentImage * 100}%)` }}>
        {images.map((img, idx) => (
          <div
            key={idx}
            className="min-w-full h-full flex justify-center items-center">
            <div className="w-full h-full px-4 md:px-4 lg:px-2 md:max-w-[80%] lg:max-w-[70%] mx-auto flex justify-center items-center">
              <img
                src={img}
                alt={`product ${idx}`}
                className="w-full h-full object-contain"
                //ou  object-contain
              />
            </div>
          </div>
        ))}
      </div>

      <Button
        size="icon"
        variant="outline"
        onClick={prevImage}
        className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-10 border-none bg-white/0 hover:bg-white/0">
        <ChevronLeft />
      </Button>
      <Button
        size="icon"
        variant="outline"
        onClick={nextImage}
        className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-10 border-none bg-white/0 hover:bg-white/0">
        <ChevronRight />
      </Button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImage(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentImage
                ? 'bg-primary scale-110'
                : 'bg-gray-400 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
