import type {Metadata} from 'next'
import Link from 'next/link'
import {CtaBand} from '@/components/CtaBand'
import {PageHero} from '@/components/PageHero'
import {ProductCard} from '@/components/ProductCard'
import {VideoLibrary} from '@/components/VideoLibrary'
import {additionalHomeCategories, fallbackData} from '@/lib/fallback-data'
import {pageMetadata, section} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.construction, '/construction-materials')}

export default async function ConstructionPage() {
  const {pages, construction, videos} = await getSiteData(); const page = pages.construction; const catalogue = section(page, 'catalogue'); const additional = section(page, 'additional')
  const configuredVideoSection = page.sections?.find((item) => item.key === 'videos')
  const defaultVideoSection = fallbackData.pages.construction.sections?.find((item) => item.key === 'videos')!
  const videoSection = configuredVideoSection?.hidden ? undefined : configuredVideoSection || defaultVideoSection
  const constructionVideos = videos.filter((item) => item.placement === 'construction')
  return <main id="main"><PageHero page={page} fallback="https://images.unsplash.com/photo-1609867271967-a82f85c48531?auto=format&fit=crop&w=1800&q=84" className="construction-hero" />
    {catalogue && <section className="catalogue section-pad"><div className="section-heading compact"><div><p className="eyebrow">{catalogue.eyebrow}</p><h2>{catalogue.heading}</h2></div><p>{catalogue.description}</p></div><div className="product-grid construction-grid">{construction.map((product, index) => <ProductCard key={product._id} product={product} index={index} />)}</div></section>}
    {additional && <section className="additional-range section-pad"><div><p className="eyebrow">{additional.eyebrow}</p><h2>{additional.heading}</h2><p>{additional.description}</p></div><div className="additional-list">{additionalHomeCategories.map((item, index) => <Link key={item} href={`/contact-us?product=${encodeURIComponent(item)}#enquiry`}><span>0{index + 1}</span><strong>{item}</strong><em>Confirm range ↗</em></Link>)}</div></section>}
    {videoSection && <VideoLibrary section={videoSection} videos={constructionVideos} />}
    <CtaBand title="Planning a material requirement?" copy="Send the location, building type and materials you need for a focused conversation." />
  </main>
}
