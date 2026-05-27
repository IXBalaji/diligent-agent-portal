import type { BannerImage } from '../../types/content'

interface PageBannerProps {
  image?: BannerImage
  fallbackSrc?: string
}

export function PageBanner({ image, fallbackSrc }: PageBannerProps) {
  const src = image?.url || fallbackSrc

  if (!src) return null

  return (
    <div className="w-full overflow-hidden">
      <img
        src={src}
        alt={image?.alt || 'Page banner'}
        className="h-48 w-full object-cover md:h-64 lg:h-72"
        loading="eager"
      />
    </div>
  )
}
