import Image from 'next/image'
import Link from 'next/link'
import type {SiteSettings} from '@/lib/types'

const navigation = [['Home', '/'], ['Roofing', '/roofing-materials'], ['Construction', '/construction-materials'], ['Services', '/services'], ['Gallery', '/gallery'], ['About', '/about-us'], ['Blog', '/blog'], ['Contact', '/contact-us']]

export function Footer({settings}: {settings: SiteSettings}) {
  const logo = settings.logo?.url || '/assets/hmart-logo-source.png'
  return <>
    <footer className="site-footer"><div className="footer-main">
      <div className="footer-brand"><Link className="footer-logo" href="/" aria-label={`${settings.businessName} home`}><Image src={logo} width={1818} height={421} alt={settings.logo?.alt || settings.businessName} /></Link><p>Roofing, cladding and building materials supported by site understanding, product guidance and project services.</p></div>
      <nav aria-label="Footer navigation"><p className="footer-label">Explore</p>{navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <address><p className="footer-label">Contact</p><a href={`tel:${settings.phoneHref}`}>{settings.phone}</a><a href={`mailto:${settings.email}`}>{settings.email}</a><span className="footer-location">Based in Kerala</span>{settings.socialLinks?.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}</a>)}</address>
      <div className="footer-action"><p className="footer-label">Have a project in mind?</p><h2>Start with the site, the material and the right questions.</h2><Link className="text-link light" href="/contact-us#enquiry">Prepare an enquiry <span aria-hidden="true">↗</span></Link></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} HMART Building Solutions</span><span>Based in Kerala</span></div></footer>
    <a className="floating-whatsapp" href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Open HMART on WhatsApp"><span aria-hidden="true">WA</span></a>
  </>
}
