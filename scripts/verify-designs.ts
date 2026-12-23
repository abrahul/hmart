import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {resolve} from 'node:path'
import puppeteer from 'puppeteer-core'
import {defaultDesignId, getDesignStyle, getWebsiteDesign, websiteDesigns} from '../lib/designs'
import {getThemeStyle, websiteThemes} from '../lib/themes'

async function main() {
  assert.equal(websiteDesigns.length, 5)
  assert.equal(new Set(websiteDesigns.map(design => design.id)).size, 5)
  for (const value of [undefined, null, '', 'unknown', 'toString']) assert.equal(getWebsiteDesign(value).id, defaultDesignId)
  const output = resolve('.next/verification/designs')
  await mkdir(output, {recursive: true})
  const browser = await puppeteer.launch({headless: true, executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', userDataDir: resolve(tmpdir(), `hmart-designs-${process.pid}-${Date.now()}`), args: ['--no-sandbox', '--disable-gpu']})
  try {
    const page = await browser.newPage()
    await page.setCacheEnabled(false)
    await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}])
    const errors: string[] = []
    const layoutIssues: string[] = []
    page.on('pageerror', error => errors.push(String(error)))
    for (const [label, width, height] of [['desktop', 1440, 1000], ['tablet', 768, 1024], ['mobile', 390, 844]] as const) {
      await page.setViewport({width, height})
      for (const route of ['/', '/roofing-materials', '/construction-materials', '/services', '/gallery', '/about-us', '/blog', '/contact-us']) {
        const response = await page.goto(`${process.env.PREVIEW_URL || 'http://localhost:3000'}${route}`, {waitUntil: 'domcontentloaded', timeout: 45000})
        assert.ok(response?.ok(), `${route} must load`)
        await page.waitForSelector('.site-shell[data-site-design]')
        await page.addStyleTag({content: '*,*::before,*::after{transition:none!important;animation:none!important}.reveal{opacity:1!important;transform:none!important}'})
        const initial = await page.$eval('.site-shell', shell => shell.getAttribute('data-site-design'))
        assert.ok(websiteDesigns.some(design => design.id === initial), 'A valid design must be server rendered')
        for (const design of websiteDesigns) {
          const state = await page.evaluate(({id, styles}) => {
            const shell = document.querySelector<HTMLElement>('.site-shell')!
            shell.dataset.siteDesign = id
            shell.style.cssText = ''
            Object.entries(styles).forEach(([key, value]) => shell.style.setProperty(key, String(value)))
            const hero = document.querySelector('.home-hero')?.getBoundingClientRect()
            const copy = document.querySelector('.home-hero-copy')?.getBoundingClientRect()
            const image = document.querySelector('.home-hero-image')?.getBoundingClientRect()
            const heading = document.querySelector('h1')!.getBoundingClientRect()
            return {
              overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
              headingVisible: heading.width > 0 && heading.height > 0 && heading.left >= 0 && heading.right <= innerWidth + 2,
              heroContainsHeading: !hero || heading.bottom <= hero.bottom + 2,
              split: !!(copy && image && image.left >= copy.right + 10),
              reversed: !!(copy && image && image.right <= copy.left - 10),
              stacked: !!(copy && image && image.top >= copy.bottom + 10),
              fullbleed: !!(hero && image && Math.abs(hero.width - image.width) < 2),
              cardRadius: document.querySelector('.category-card') ? getComputedStyle(document.querySelector('.category-card')!).borderTopLeftRadius : null,
            }
          }, {id: design.id, styles: {...getThemeStyle(websiteThemes[0]), ...getDesignStyle(design)}})
          if (state.overflow) layoutIssues.push(`${label} ${route} ${design.id}: horizontal overflow`)
          if (!state.headingVisible || !state.heroContainsHeading) layoutIssues.push(`${label} ${route} ${design.id}: clipped heading`)
          if (route === '/') {
            if (design.id !== 'signature') assert.equal(state.cardRadius, design.radius, `${label} ${design.id}: card shape`)
            if (label === 'desktop' && design.id !== 'signature') {
              assert.ok(state[design.layout as 'split' | 'reversed' | 'stacked' | 'fullbleed'], `${design.id}: expected ${design.layout} hero`)
            }
            if (label === 'mobile') {
              await page.click('.menu-button')
              await page.waitForSelector('.main-nav.open')
              await page.keyboard.press('Escape')
              await page.waitForSelector('.main-nav:not(.open)')
            }
            // Every design must keep the chosen palette and layout when colors change.
            for (const theme of websiteThemes) {
              const match = await page.evaluate(({styles, id, accent}) => {
                const shell = document.querySelector<HTMLElement>('.site-shell')!
                Object.entries(styles).forEach(([key, value]) => shell.style.setProperty(key, String(value)))
                return shell.dataset.siteDesign === id && getComputedStyle(shell).getPropertyValue('--terra').trim() === accent && document.documentElement.scrollWidth <= innerWidth + 2
              }, {styles: getThemeStyle(theme), id: design.id, accent: theme.colors.accent})
              assert.ok(match, `${label}: ${design.id}/${theme.id} combination`)
            }
            await page.evaluate(styles => {
              const shell = document.querySelector<HTMLElement>('.site-shell')!
              Object.entries(styles).forEach(([key, value]) => shell.style.setProperty(key, String(value)))
              window.scrollTo(0, 0)
            }, getThemeStyle(websiteThemes[0]))
            if (label !== 'tablet') {
              await page.evaluate(async () => {
                const images = [...document.querySelectorAll<HTMLImageElement>('main img')]
                images.forEach(image => {image.loading = 'eager'})
                await Promise.race([Promise.all(images.map(image => image.decode().catch(() => {}))), new Promise(done => setTimeout(done, 5000))])
              })
              await page.screenshot({path: resolve(output, `${design.id}-${label}.png`), fullPage: true})
            }
          }
        }
        console.log(`PASS ${label} ${route}: all five designs`)
      }
    }
    assert.deepEqual(layoutIssues, [], 'All designs must fit the viewport and contain their headings')
    assert.deepEqual(errors, [], 'No browser runtime errors')
    console.log('PASS fallback handling, distinct desktop heroes, mobile menus and all 50 design/palette combinations')
  } finally {
    await browser.close()
  }
}

main().catch(error => {console.error(error); process.exitCode = 1})
