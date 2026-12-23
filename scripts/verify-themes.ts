import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {resolve} from 'node:path'
import puppeteer from 'puppeteer-core'
import {defaultThemeId, getThemeStyle, getWebsiteTheme, websiteThemes} from '../lib/themes'

function luminance(hex: string) {
  const [r, g, b] = hex.slice(1).match(/../g)!.map(channel => {
    const value = parseInt(channel, 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return r * 0.2126 + g * 0.7152 + b * 0.0722
}

function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (values[0] + 0.05) / (values[1] + 0.05)
}

async function main() {
  assert.equal(websiteThemes.length, 10)
  assert.equal(new Set(websiteThemes.map(theme => theme.id)).size, 10)
  for (const value of [undefined, null, '', 'unknown-theme', 'toString']) {
    assert.equal(getWebsiteTheme(value).id, defaultThemeId)
  }
  for (const theme of websiteThemes) {
    assert.equal(getWebsiteTheme(theme.id), theme)
    for (const [label, foreground, background] of [
      ['body text', theme.colors.ink, theme.colors.paper],
      ['muted text', theme.colors.muted, theme.colors.paper],
      ['accent text', theme.colors.accent, theme.colors.paper],
      ['button text', '#ffffff', theme.colors.accent],
      ['dark section text', '#ffffff', theme.colors.primaryDark],
      ['dark section label', theme.colors.accentLight, theme.colors.primaryDark],
    ]) {
      assert.ok(contrast(foreground, background) >= 4.5, `${theme.id}: ${label} contrast must be at least 4.5:1`)
    }
  }
  console.log('PASS 10 unique themes, default handling and key text contrast pairs')

  const output = resolve('.next/verification/themes')
  await mkdir(output, {recursive: true})
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    userDataDir: resolve(tmpdir(), `hmart-themes-${process.pid}-${Date.now()}`),
    args: ['--no-sandbox', '--disable-gpu'],
  })
  try {
    const page = await browser.newPage()
    await page.setCacheEnabled(false)
    const errors: string[] = []
    page.on('pageerror', error => errors.push(String(error)))
    await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}])
    for (const [label, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]] as const) {
      await page.setViewport({width, height})
      for (const route of ['/', '/contact-us']) {
        const response = await page.goto(`${process.env.PREVIEW_URL || 'http://localhost:3000'}${route}`, {waitUntil: 'domcontentloaded', timeout: 45000})
        assert.ok(response, `${route} must return a response`)
        assert.ok(response.ok(), `${route} must load (HTTP ${response.status()})`)
        await page.waitForFunction(() => getComputedStyle(document.querySelector('.site-shell')!).display === 'flow-root')
        await page.addStyleTag({content: '*,*::before,*::after{transition:none!important;animation:none!important}'})
        const source = await response.text()
        assert.match(source, /data-site-theme="[a-z]+"/, 'Theme must be present in server-rendered HTML')
        const initial = await page.$eval('.site-shell', node => ({id: node.getAttribute('data-site-theme'), accent: (node as HTMLElement).style.getPropertyValue('--terra')}))
        assert.equal(initial.accent, getWebsiteTheme(initial.id).colors.accent)
        for (const theme of websiteThemes) {
          const result = await page.evaluate(({id, styles, colors}) => {
            const shell = document.querySelector<HTMLElement>('.site-shell')!
            shell.dataset.siteTheme = id
            Object.entries(styles).forEach(([key, value]) => shell.style.setProperty(key, String(value)))
            const checks = [
              ['.site-shell', colors.paper],
              ['.button.primary', colors.accent],
              ['.site-footer', colors.inkDeep],
              ['.enquiry-form', colors.surface],
            ].map(([selector, color]) => {
              const element = document.querySelector(selector)
              if (!element) return selector === '.enquiry-form'
              const probe = document.createElement('span')
              probe.style.color = color
              shell.append(probe)
              const normalized = getComputedStyle(probe).color
              probe.remove()
              return getComputedStyle(element).backgroundColor === normalized
            })
            return {
              background: checks[0],
              button: checks[1],
              footer: checks[2],
              form: checks[3],
              overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
            }
          }, {id: theme.id, styles: getThemeStyle(theme), colors: theme.colors})
          assert.deepEqual(result, {background: true, button: true, footer: true, form: true, overflow: false}, `${label} ${route} ${theme.name}`)
          if (route === '/' && ((label === 'desktop' && theme.id === 'ocean') || (label === 'mobile' && theme.id === 'burgundy'))) {
            await page.screenshot({path: resolve(output, `${theme.id}-${label}.png`), fullPage: true})
          }
        }
        console.log(`PASS ${label} ${route}: all 10 palettes, inherited colors and no horizontal overflow`)
      }
    }
    assert.deepEqual(errors, [], 'No browser runtime errors')
  } finally {
    await browser.close()
  }
}

main().catch(error => {console.error(error); process.exitCode = 1})
