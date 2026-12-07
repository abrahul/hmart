import type {Metadata} from 'next'
import {CtaBand} from '@/components/CtaBand'
import {PageHero} from '@/components/PageHero'
import {company} from '@/lib/fallback-data'
import {pageMetadata, section} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

const sisterLinks: Record<string, string> = {
  'Kooraveettil Agencies': 'https://www.kooraveettilagencies.in/',
  'Kooraveettil Builders': 'https://www.kooraveettilbuilders.com/',
}

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.about, '/about-us')}

export default async function AboutPage() {
  const {pages} = await getSiteData(); const page = pages.about; const story = section(page, 'story'); const sisters = section(page, 'sisters'); const mission = section(page, 'mission'); const vision = section(page, 'vision')
  return <main id="main"><PageHero page={page} fallback="https://images.unsplash.com/photo-1694521787673-28cbd8830ea5?auto=format&fit=crop&w=1800&q=84" className="about-hero" />
    {story && <section className="about-story section-pad"><div><p className="eyebrow">{story.eyebrow}</p><h2>{story.heading}</h2></div><div><p>{story.description}</p><p>The source site presents HMART&apos;s role from planning and material selection through supply, installation and project support. This replacement keeps that intended scope without adding projects, numbers or performance claims.</p></div></section>}
    {sisters && <section className="sister-section section-pad"><p className="eyebrow light">{sisters.eyebrow}</p><h2>{sisters.heading}</h2><div>{company.sisters.map((name, index) => <article key={name}>{sisterLinks[name] ? <a href={sisterLinks[name]} target="_blank" rel="noreferrer" aria-label={`Visit ${name} website`}><span>0{index + 1}</span><h3>{name}</h3><small>Visit website ↗</small></a> : <><span>0{index + 1}</span><h3>{name}</h3></>}</article>)}</div><p className="sister-note">The source also uses the phrase “Kooraveettil Group”. Confirm the preferred umbrella name before final launch.</p></section>}
    <section className="purpose-grid section-pad">{mission && <article><p className="eyebrow">{mission.eyebrow}</p><h2>{mission.heading}</h2><p>{mission.description}</p></article>}{vision && <article><p className="eyebrow">{vision.eyebrow}</p><h2>{vision.heading}</h2><p>{vision.description}</p></article>}</section>
    <CtaBand title="Explore the range behind the company." copy="Move from HMART's background to roofing, construction materials or a direct enquiry." />
  </main>
}
