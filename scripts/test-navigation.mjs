import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--no-sandbox'],
})

const page = await browser.newPage()
page.setDefaultTimeout(8000)
await page.setRequestInterception(true)
page.on('request', request => {
  const url = new URL(request.url())
  if (url.hostname === 'localhost') request.continue()
  else request.abort()
})
await page.goto('http://localhost:3478', {waitUntil: 'domcontentloaded'})
await page.waitForSelector('a[href="/services"]')

for (const path of ['/services', '/gallery', '/construction-materials']) {
  console.log(`Navigating to ${path}`)
  await page.click(`a[href="${path}"]`)
  await page.waitForFunction(expected => location.pathname === expected, {}, path)
  await new Promise(resolve => setTimeout(resolve, 500))
  console.log(await page.evaluate(() => ({
    path: location.pathname,
    textLength: document.querySelector('main')?.innerText.length || 0,
    revealCount: document.querySelectorAll('main .reveal').length,
    visibleRevealCount: document.querySelectorAll('main .reveal.visible').length,
  })))
}

await browser.close()
