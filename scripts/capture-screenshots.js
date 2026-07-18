/**
 * High-res screenshot capture for portfolio clients.
 * Desktop: 1920x1080 @2x (3840x2160 effective)
 * Mobile:  414x896  @3x (1242x2688 effective)
 *
 * Run: node scripts/capture-screenshots.js
 * Output: public/screenshots/{key}-desktop.webp and {key}-mobile.webp
 */

import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { mkdirSync, statSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..')
const outDir = resolve(rootDir, 'public/screenshots')
mkdirSync(outDir, { recursive: true })

// ─── Client sites ─────────────────────────────────────────────────────────
const SITES = [
  { key: 'terrassemtl',      url: 'https://terrassemtl.ca' },
  { key: 'ducknseek',        url: 'https://ducknseek.com' },
  { key: 'EntretienPro MTL', url: 'https://entretienpromtl.ca' },
  { key: 'Vertical Garden',  url: 'https://verticalgarden.ca' },
  { key: 'neodrinks',        url: 'https://www.neodrinks.ca' },
]
// ──────────────────────────────────────────────────────────────────────────

// Match exact CSS aspect ratios of the mockup devices:
// MacBook: aspect-ratio 16/10.4 → 1920 × 1248
// iPhone:  aspect-ratio 9/19    →  430 × 906
const DESKTOP = { width: 1920, height: 1248 }
const MOBILE  = { width: 430,  height: 906 }

async function settle(page) {
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() =>
    Promise.race([
      Promise.all(
        document.getAnimations()
          .filter(a => {
            const t = a.effect?.getTiming()
            return t && t.iterations !== Infinity
          })
          .map(a => a.finished.catch(() => null))
      ),
      new Promise(r => setTimeout(r, 5000)),
    ])
  )
  await page.waitForTimeout(2000)
}

function fileSize(bytes) {
  return bytes.toLocaleString() + 'B'
}

async function navigate(page, url, timeout = 30000) {
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout })
  } catch (e) {
    if (e.message.includes('Timeout')) {
      console.log(`    (networkidle timed out, trying domcontentloaded...)`)
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 })
      await page.waitForTimeout(3000)
    } else {
      throw e
    }
  }
}

async function capturePngToWebp(page, clip, dest) {
  const pngBuf = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, ...clip } })
  await sharp(pngBuf).webp({ quality: 95, effort: 6 }).toFile(dest)
  const size = statSync(dest).size
  return size
}

async function capture() {
  console.log('Starting screenshot capture...\n')
  console.log(`Desktop: ${DESKTOP.width}x${DESKTOP.height} @2x`)
  console.log(`Mobile:  ${MOBILE.width}x${MOBILE.height} @3x\n`)

  let browser
  try {
    browser = await chromium.launch({ headless: true })
  } catch (e) {
    if (e.message.includes("Executable doesn't exist")) {
      console.error('Chromium not installed. Run: npx playwright install chromium')
      process.exit(1)
    }
    throw e
  }

  for (const site of SITES) {
    console.log(`${site.key}  (${site.url})`)

    // ── Desktop @2x ────────────────────────────────────────────────────────
    {
      const ctx = await browser.newContext({
        viewport: DESKTOP,
        deviceScaleFactor: 2,
        javaScriptEnabled: true,
      })
      const page = await ctx.newPage()
      try {
        await navigate(page, site.url)
        await settle(page)
        const dest = resolve(outDir, `${site.key}-desktop.webp`)
        const size = await capturePngToWebp(page, DESKTOP, dest)
        console.log(`  desktop  ${fileSize(size)}  public/screenshots/${site.key}-desktop.webp`)
      } catch (e) {
        console.error(`  desktop failed: ${e.message}`)
      }
      await ctx.close()
    }

    // ── Mobile @3x ─────────────────────────────────────────────────────────
    {
      const ctx = await browser.newContext({
        viewport: MOBILE,
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        javaScriptEnabled: true,
        userAgent:
          'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      })
      const page = await ctx.newPage()
      try {
        await navigate(page, site.url)
        await settle(page)
        const dest = resolve(outDir, `${site.key}-mobile.webp`)
        const size = await capturePngToWebp(page, MOBILE, dest)
        console.log(`  mobile   ${fileSize(size)}  public/screenshots/${site.key}-mobile.webp`)
      } catch (e) {
        console.error(`  mobile failed: ${e.message}`)
      }
      await ctx.close()
    }
    console.log()
  }

  await browser.close()
  console.log('Done! Screenshots saved to public/screenshots/')
}

capture().catch(e => {
  console.error(e)
  process.exit(1)
})
