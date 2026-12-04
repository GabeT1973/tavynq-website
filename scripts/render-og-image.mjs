// Renders scripts/og-image.html to public/og-image.png (1200x630) with puppeteer-core and the
// locally installed Edge/Chrome. Usage: node scripts/render-og-image.mjs
import { existsSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import puppeteer from "puppeteer-core"

const candidates = [
  process.env.EDGE_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean)
const executablePath = candidates.find((p) => existsSync(p))
if (!executablePath) throw new Error("No Chromium-based browser found. Set EDGE_PATH.")

const root = path.resolve(import.meta.dirname, "..")
const browser = await puppeteer.launch({ executablePath, headless: true })
const page = await browser.newPage()
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(path.join(root, "scripts/og-image.html")).href, { waitUntil: "load" })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: path.join(root, "public/og-image.png") })
await browser.close()
console.log("Wrote public/og-image.png")
