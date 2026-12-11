import {VideoCard} from './VideoCard'
import type {PageSection, WebsiteVideo} from '@/lib/types'

export function VideoLibrary({section, videos}: {section: PageSection; videos: WebsiteVideo[]}) {
  if (!videos.length) return null
  return <section className="video-library section-pad">
    <div className="section-heading">
      <div><p className="eyebrow light">{section.eyebrow}</p><h2>{section.heading}</h2></div>
      {section.description && <p>{section.description}</p>}
    </div>
    <div className="video-grid">{videos.map((video) => <VideoCard key={video._id} video={video} />)}</div>
  </section>
}
