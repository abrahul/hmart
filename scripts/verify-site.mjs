import {mkdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {resolve} from 'node:path'
import puppeteer from 'puppeteer-core'

const base = process.env.PREVIEW_URL || 'http://localhost:3000'
const routes = ['/', '/roofing-materials', '/construction-materials', '/services', '/gallery', '/contact-us', '/about-us', '/blog']
const output = new URL('../.next/verification/', import.meta.url)
await mkdir(output, {recursive: true})
const userDataDir = resolve(tmpdir(), `hmart-puppeteer-${process.pid}-${Date.now()}`)
await mkdir(userDataDir, {recursive: true})
const browser = await puppeteer.launch({headless: true, userDataDir, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox', '--disable-gpu']})

async function audit(viewport, label) {
  const page = await browser.newPage()
  await page.setCacheEnabled(false)
  await page.setViewport(viewport)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  for (const route of routes) {
    const response = await page.goto(`${base}${route}`, {waitUntil: 'networkidle0', timeout: 45000})
    if (!response?.ok()) throw new Error(`${label} ${route}: HTTP ${response?.status()}`)
    const result = await page.evaluate(() => ({title: document.title, width: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, main: Boolean(document.querySelector('main#main'))}))
    if (!result.main) throw new Error(`${label} ${route}: missing main landmark`)
    if (result.scrollWidth > result.width + 2) throw new Error(`${label} ${route}: horizontal overflow ${result.scrollWidth}px > ${result.width}px`)
    console.log(`PASS ${label.padEnd(7)} ${route.padEnd(25)} ${result.title}`)
  }
  if (errors.length) throw new Error(`${label}: page errors: ${errors.join('; ')}`)
  await page.close()
}

try {
  await audit({width: 1440, height: 1000, deviceScaleFactor: 1}, 'desktop')
  await audit({width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true}, 'mobile')

  const mobile = await browser.newPage()
  await mobile.setViewport({width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true})
  await mobile.goto(`${base}/roofing-materials`, {waitUntil: 'networkidle0'})
  await mobile.click('.menu-button')
  if (!await mobile.$eval('.main-nav', element => element.classList.contains('open'))) throw new Error('Mobile navigation did not open')
  await mobile.keyboard.press('Escape')
  if (await mobile.$eval('.main-nav', element => element.classList.contains('open'))) throw new Error('Mobile navigation did not close with Escape')
  const claddingButton = await mobile.$$('.filter-bar button').then(async buttons => {for (const button of buttons) if ((await button.evaluate(node => node.textContent))?.toLowerCase().includes('cladding')) return button})
  if (!claddingButton) throw new Error('Cladding filter was not found')
  await claddingButton.click()
  const filtered = await mobile.$$eval('.product-card', cards => cards.map(card => ({group: card.getAttribute('data-category'), visible: getComputedStyle(card).display !== 'none' && getComputedStyle(card).opacity !== '0' && card.getBoundingClientRect().height > 0})))
  if (!filtered.length || filtered.some(card => card.group !== 'Cladding & Panels' || !card.visible)) throw new Error('Material category filter returned hidden or incorrect cards')
  await mobile.screenshot({path: new URL('roofing-mobile.png', output).pathname.slice(1), fullPage: true})

  await mobile.goto(`${base}/contact-us?product=AAC%20Bricks#enquiry`, {waitUntil: 'networkidle0'})
  const prefill = await mobile.$eval('textarea[name="details"]', element => element.value)
  if (!prefill.includes('AAC Bricks')) throw new Error('Product-to-enquiry prefill failed')
  await mobile.type('input[name="name"]', 'CMS Workflow Test')
  await mobile.type('input[name="location"]', 'Kerala')
  await mobile.type('textarea[name="details"]', 'Site inspection and supply enquiry.')
  await mobile.click('.enquiry-form button[type="submit"]')
  await mobile.waitForSelector('dialog[open]')
  const enquiry = await mobile.$eval('dialog', dialog => ({message: dialog.querySelector('textarea')?.value || '', href: dialog.querySelector('a')?.getAttribute('href') || ''}))
  for (const expected of ['CMS Workflow Test', 'Material supply', 'Kerala', 'AAC Bricks']) if (!enquiry.message.includes(expected)) throw new Error(`WhatsApp preview omitted ${expected}`)
  if (!enquiry.href.startsWith('https://wa.me/917994440164?text=')) throw new Error('WhatsApp review link is incorrect')
  await mobile.screenshot({path: new URL('enquiry-mobile.png', output).pathname.slice(1), fullPage: false})
  console.log('PASS mobile navigation, material filters, product prefill and WhatsApp review flow')
  await mobile.close()
} finally {
  try { await browser.close() } catch (error) { console.warn('Chrome cleanup warning:', error.message) }
}
