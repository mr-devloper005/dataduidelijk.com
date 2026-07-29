'use client'

/*
  Simplified hero image component. Renders a single featured image with a
  gradient overlay suitable for the ArticlePole-style featured grid hero.
  Keeps the same export name and props for backward compatibility.
*/
export function EditableHeroCollage({ images }: { images: string[] }) {
  const src = images.length ? images[0] : '/placeholder.svg?height=900&width=1400'
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <img
        src={src}
        alt=""
        className="h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
    </div>
  )
}
