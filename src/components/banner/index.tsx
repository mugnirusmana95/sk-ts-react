import { useEffect, useState } from 'react'

export type BannerItem = {
  id: string
  actionRoute?: string
  fileId: string
}

type BannerProps = {
  banners: BannerItem[]
  autoPlayInterval?: number
  className?: string
  onBannerClick?: (item: BannerItem) => void
}

const PLACEHOLDER_IMAGE =
  'https://www.shutterstock.com/image-photo/food-drinks-assortment-dishes-different-260nw-2659975895.jpg'

const Banner = ({
  banners = [],
  autoPlayInterval = 4000,
  className = '',
  onBannerClick
}: BannerProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const total = banners.length

  useEffect(() => {
    if (total <= 1 || autoPlayInterval <= 0 || isPaused) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, autoPlayInterval)

    return () => clearInterval(timer)
  }, [total, autoPlayInterval, isPaused])

  if (total === 0) return null

  const handleMouseEnter = () => {
    // Hanya pause jika perangkat benar-benar mendukung hover (desktop)
    if (window.matchMedia('(hover: hover)').matches) {
      setIsPaused(true)
    }
  }

  const handleMouseLeave = () => {
    setIsPaused(false)
  }

  const handleClick = (item: BannerItem) => {
    if (onBannerClick) {
      onBannerClick(item)
      return
    }
    if (item.actionRoute) {
      window.location.href = item.actionRoute
    }
  }

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full shrink-0 h-40 md:h-56 overflow-hidden rounded-2xl border border-theme-border bg-theme-surface shadow-sm ${className}`}
    >
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {banners.map((item) => (
          <div
            key={item.id}
            onClick={() => handleClick(item)}
            className={`h-full w-full shrink-0 bg-theme-secondary ${item.actionRoute || onBannerClick ? 'cursor-pointer' : ''
              }`}
          >
            <img
              src={PLACEHOLDER_IMAGE}
              alt={`Banner ${item.id}`}
              loading="lazy"
              className="block h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1.5 backdrop-blur-sm">
          {banners.map((item, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={`dot-${item.id}`}
                type="button"
                aria-label={`Lihat banner ${index + 1}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveIndex(index)
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${isActive
                  ? 'w-5 bg-theme-accent'
                  : 'w-2 bg-white/60 hover:bg-white'
                  }`}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Banner