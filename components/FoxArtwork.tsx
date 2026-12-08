type FoxArtworkProps = {
  priority?: boolean
}

const foxPoster = '/brand/fox-poster.webp'
const mobileFoxPoster = '/brand/fox-poster-mobile.webp'
const mobileScreen = '(max-width: 47.99rem)'

export default function FoxArtwork({ priority = true }: FoxArtworkProps) {
  return (
    <div className="hero-fox">
      {priority && (
        <>
          <link rel="preload" as="image" href={mobileFoxPoster} media={mobileScreen} fetchPriority="high" />
          <link rel="preload" as="image" href={foxPoster} media="(min-width: 48rem)" fetchPriority="high" />
        </>
      )}
      <picture>
        <source media={mobileScreen} srcSet={mobileFoxPoster} />
        <img
          src={foxPoster}
          alt=""
          width={384}
          height={384}
          fetchPriority={priority ? 'high' : 'auto'}
          className="h-auto w-full"
        />
      </picture>
      <img
        src="/brand/fox-eyes.webp"
        alt=""
        width={180}
        height={66}
        fetchPriority="low"
        decoding="async"
        className="fox-eyes"
      />
    </div>
  )
}
