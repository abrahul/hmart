import {Footer} from '@/components/Footer'
import {Header} from '@/components/Header'
import {Reveal} from '@/components/Reveal'
import {getSiteData} from '@/lib/sanity'

export default async function SiteLayout({children}: {children: React.ReactNode}) {
  const {settings} = await getSiteData()
  const structuredData = {'@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: settings.businessName, url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hmartbs.com', telephone: settings.phone, email: settings.email, address: {'@type': 'PostalAddress', streetAddress: 'Mangalapuram, Thonnakkal', addressLocality: 'Thiruvananthapuram', addressRegion: 'Kerala', postalCode: '695317', addressCountry: 'IN'}}
  return <><Header settings={settings} />{children}<Footer settings={settings} /><Reveal /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData)}} /></>
}
