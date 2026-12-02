import type {Metadata} from 'next'
import {CtaBand} from '@/components/CtaBand'
import {PageHero} from '@/components/PageHero'
import {ProductFilter} from '@/components/ProductFilter'
import {VideoCard} from '@/components/VideoCard'
import {pageMetadata, section} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'
import {videos} from '@/lib/fallback-data'

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.roofing, '/roofing-materials')}

export default async function RoofingPage() {
  const {pages, roofing} = await getSiteData(); const page = pages.roofing; const catalogue = section(page, 'catalogue'); const video = section(page, 'videos')
  return <main id="main"><PageHero page={page} fallback="https://images.unsplash.com/photo-1654848232800-20fbc9cdbc10?auto=format&fit=crop&w=1800&q=84" className="roofing-hero" />
    {catalogue && <section className="catalogue section-pad" id="catalogue"><div className="section-heading compact"><div><p className="eyebrow">{catalogue.eyebrow}</p><h2>{catalogue.heading}</h2></div><p>{catalogue.description}</p></div><ProductFilter products={roofing} /></section>}
    {video && <section className="video-library section-pad"><div className="section-heading"><div><p className="eyebrow light">{video.eyebrow}</p><h2>{video.heading}</h2></div><p>{video.description}</p></div><div className="video-grid">{videos.filter(item => item.id !== 'Xhk8XPYO1So').map(item => <VideoCard key={item.id} {...item} />)}</div></section>}
    <CtaBand title="Need help choosing a roof or facade material?" copy="Share the building type, location and intended application with HMART." />
  </main>
}
