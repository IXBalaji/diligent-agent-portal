import type { BannerImage } from '../../types/content'

interface PageBannerProps {
  image?: BannerImage
  fallbackSrc?: string
}

export function PageBanner({ image, fallbackSrc }: PageBannerProps) {
  const src = image?.url || fallbackSrc

  if (!src) return null

  return (
    <div className="w-full">
      <img
        src={src}
        alt={image?.alt || 'Page banner'}
        className="w-full"
        loading="eager"
      />
    </div>
  )
}
