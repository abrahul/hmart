import type {WebsiteVideo} from '@/lib/types'
import {youtubeVideoId} from '@/lib/youtube'

export function VideoCard({video}: {video: WebsiteVideo}) {
  const id = youtubeVideoId(video.youtubeUrl)
  if (!id) return null
  return <article className="video-card"><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={video.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><div><h3>{video.title}</h3>{video.description && <p>{video.description}</p>}</div></article>
}
