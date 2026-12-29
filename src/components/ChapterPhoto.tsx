import { chapterPhotos, chapterPhotoSrc, type ChapterPhotoId } from '../chapterPhotos.ts'
import { useLanguage } from '../i18n/languageContext.ts'

export function ChapterPhoto({ id }: { id: ChapterPhotoId }) {
  const { messages } = useLanguage()
  const photo = chapterPhotos[id]
  const copy = messages.photos.items[id]
  const webpSrcSet = `${chapterPhotoSrc(photo.file, 600, 'webp')} 600w, ${chapterPhotoSrc(photo.file, 1200, 'webp')} 1200w`

  return (
    <figure className="chapter-photo">
      <picture>
        <source
          type="image/webp"
          srcSet={webpSrcSet}
          sizes="(max-width: 799px) calc(100vw - 2rem), min(72rem, calc(100vw - 2rem))"
        />
        <img
          src={chapterPhotoSrc(photo.file, 1200, 'jpg')}
          alt={copy.alt}
          width={1200}
          height={525}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <figcaption>
        {copy.caption}{' '}
        <a href={photo.href} target="_blank" rel="noopener noreferrer">
          {messages.photos.photoBy(photo.author)}
          <span className="sr-only">{messages.opensNewTab}</span>
        </a>
        {' · '}
        {photo.licenseHref ? (
          <a href={photo.licenseHref} target="_blank" rel="noopener noreferrer">
            {photo.license}
            <span className="sr-only">{messages.opensNewTab}</span>
          </a>
        ) : (
          photo.license
        )}
        {' · '}
        {messages.photos.cropped}
      </figcaption>
    </figure>
  )
}
