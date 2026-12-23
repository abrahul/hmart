import {Footer} from '@/components/Footer'
import {Header} from '@/components/Header'
import {Reveal} from '@/components/Reveal'
import {getSiteData} from '@/lib/sanity'
import {getThemeStyle, getWebsiteTheme} from '@/lib/themes'
import {getDesignStyle, getWebsiteDesign} from '@/lib/designs'
import './designs.css'

export default async function SiteLayout({children}: {children: React.ReactNode}) {
  const {settings} = await getSiteData()
  const theme = getWebsiteTheme(settings.theme)
  const design = getWebsiteDesign(settings.design)
  const structuredData = {'@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: settings.businessName, url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hmartbs.com', telephone: settings.phone, email: settings.email, description: 'HMART Building Solutions is based in Kerala.'}
  return <div className="site-shell" data-site-theme={theme.id} data-site-design={design.id} style={{...getThemeStyle(theme), ...getDesignStyle(design)}}><Header settings={settings} />{children}<Footer settings={settings} /><Reveal /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData)}} /></div>
}
