import { useEffect, useRef, useState } from 'react'
import plantPoster from '../assets/host-lelystad-heating-plant.jpg'
import { hostPlantVideoEmbedSrc, hostPlantVideoHref } from '../figures.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { SourceCite } from './SourceCite.tsx'

export function PlantVideo() {
  const { messages } = useLanguage()
  const copy = messages.generation.video
  const [playing, setPlaying] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (playing) {
      iframeRef.current?.focus()
    }
  }, [playing])

  return (
    <figure className="plant-video">
      <h3>{copy.heading}</h3>
      <div className="plant-video-stage">
        {playing ? (
          <iframe
            ref={iframeRef}
            className="plant-video-embed"
            src={hostPlantVideoEmbedSrc}
            title={copy.iframeTitle}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="plant-video-poster"
            onClick={() => setPlaying(true)}
            aria-label={copy.playAria}
          >
            <img
              src={plantPoster}
              alt=""
              width={1280}
              height={720}
              decoding="async"
            />
            <span className="plant-video-scrim" aria-hidden="true" />
            <span className="plant-video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" focusable="false">
                <path d="M8.2 5.4v13.2L19.4 12 8.2 5.4z" fill="currentColor" />
              </svg>
            </span>
            <span className="plant-video-invite">{copy.invite}</span>
            <span className="plant-video-duration">{copy.duration}</span>
          </button>
        )}
      </div>
      <figcaption className="plant-video-caption">
        <p>
          {copy.caption} <SourceCite href={hostPlantVideoHref} />
        </p>
        <p className="plant-video-external">
          <a
            className="ext"
            href={hostPlantVideoHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.watchOnYoutube}
            <span className="sr-only">{messages.opensNewTab}</span>
          </a>
        </p>
      </figcaption>
    </figure>
  )
}
