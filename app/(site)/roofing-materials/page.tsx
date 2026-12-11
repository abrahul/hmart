import type {Metadata} from 'next'
import {CtaBand} from '@/components/CtaBand'
import {PageHero} from '@/components/PageHero'
import {ProductFilter} from '@/components/ProductFilter'
import {VideoLibrary} from '@/components/VideoLibrary'
import {fallbackData} from '@/lib/fallback-data'
import {pageMetadata, section} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.roofing, '/roofing-materials')}

export default async function RoofingPage() {
  const {pages, roofing, videos} = await getSiteData(); const page = pages.roofing; const catalogue = section(page, 'catalogue')
  const configuredVideoSection = page.sections?.find((item) => item.key === 'videos')
  const defaultVideoSection = fallbackData.pages.roofing.sections?.find((item) => item.key === 'videos')!
  const videoSection = configuredVideoSection?.hidden ? undefined : configuredVideoSection || defaultVideoSection
  const roofingVideos = videos.filter((item) => item.placement === 'roofing')
  return <main id="main"><PageHero page={page} fallback="https://images.unsplash.com/photo-1654848232800-20fbc9cdbc10?auto=format&fit=crop&w=1800&q=84" className="roofing-hero" />
    {catalogue && <section className="catalogue section-pad" id="catalogue"><div className="section-heading compact"><div><p className="eyebrow">{catalogue.eyebrow}</p><h2>{catalogue.heading}</h2></div><p>{catalogue.description}</p></div><ProductFilter products={roofing} /></section>}
    {videoSection && <VideoLibrary section={videoSection} videos={roofingVideos} />}
    <CtaBand title="Need help choosing a roof or facade material?" copy="Share the building type, location and intended application with HMART." />
  </main>
}
