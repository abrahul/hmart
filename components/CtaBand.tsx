import Link from 'next/link'

export function CtaBand({title, copy}: {title: string; copy: string}) {
  return <section className="cta-band"><div><p className="eyebrow light">Project enquiry</p><h2>{title}</h2><p>{copy}</p></div><Link className="button pale" href="/contact-us#enquiry">Prepare an enquiry</Link></section>
}
