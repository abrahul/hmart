'use client'

import {FormEvent, useEffect, useRef, useState} from 'react'
import {useSearchParams} from 'next/navigation'
import type {Service, SiteSettings} from '@/lib/types'

export function EnquiryForm({settings, services}: {settings: SiteSettings; services: Service[]}) {
  const params = useSearchParams()
  const dialog = useRef<HTMLDialogElement>(null)
  const [service, setService] = useState('')
  const [details, setDetails] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  useEffect(() => {
    const product = params.get('product'); const requestedService = params.get('service')
    if (product) {setService('Material supply'); setDetails(`Material of interest: ${product}\n\n`)}
    if (requestedService) setService(requestedService)
  }, [params])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget)
    const prepared = ['Hello HMART Building Solutions,', '', `Name: ${String(data.get('name')).trim()}`, `Required service: ${String(data.get('service')).trim()}`, `Project location: ${String(data.get('location')).trim()}`, `Project details: ${String(data.get('details')).trim()}`].join('\n')
    setMessage(prepared); setStatus('WhatsApp message prepared for review.'); dialog.current?.showModal()
  }
  async function copy() {try {await navigator.clipboard.writeText(message); setStatus('Message copied to clipboard.')} catch {setStatus('Select and copy the message above.')}}
  const options = ['Site inspection & consultation', 'Product guidance', 'Material supply', ...services.map(item => item.name), 'Roof renovation or replacement']
  return <>
    <form className="enquiry-form" onSubmit={submit}>
      <div className="field-row"><label>Full name<input name="name" autoComplete="name" required /></label><label>Project location<input name="location" autoComplete="address-level2" required /></label></div>
      <label>Required service<select name="service" required value={service} onChange={event => setService(event.target.value)}><option value="">Choose a service</option>{Array.from(new Set(options)).map(option => <option key={option}>{option}</option>)}</select></label>
      <label>Project details<textarea name="details" rows={6} value={details} onChange={event => setDetails(event.target.value)} placeholder="Building type, material or service required, approximate stage and any useful context" required /></label>
      <button className="button primary full" type="submit">Review WhatsApp message</button><p className="form-note">This prepares the message only. It is not sent automatically.</p><p className="sr-status" role="status">{status}</p>
    </form>
    <dialog className="message-dialog" ref={dialog} aria-labelledby="message-title"><button className="dialog-close" type="button" onClick={() => dialog.current?.close()} aria-label="Close message preview">Close</button><p className="eyebrow">Ready for review</p><h2 id="message-title">Your WhatsApp message</h2><textarea value={message} onChange={event => setMessage(event.target.value)} aria-label="Prepared WhatsApp message" /><div className="dialog-actions"><a className="button primary" href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Open in WhatsApp</a><button className="button secondary" type="button" onClick={copy}>Copy message</button></div><p className="form-note">{status || 'Review or edit the text above before continuing.'}</p></dialog>
  </>
}
