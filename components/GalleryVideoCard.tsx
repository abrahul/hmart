import type {CSSProperties} from 'react'
import type {WebsiteVideo} from '@/lib/types'
import {youtubeVideoId} from '@/lib/youtube'

export function GalleryVideoCard({video, index}: {video: WebsiteVideo; index: number}) {
  const id = youtubeVideoId(video.youtubeUrl)
  if (!id) return null

  return <figure className="gallery-card gallery-video-card reveal" style={{'--index': index} as CSSProperties}>
    <div className="gallery-video-frame">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={video.title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
    <figcaption>
      <span>{String(index + 1).padStart(2, '0')}</span>
      <div><strong>{video.title}</strong>{video.description && <p>{video.description}</p>}</div>
    </figcaption>
  </figure>
}
