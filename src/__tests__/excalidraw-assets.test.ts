// @vitest-environment node
import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

/**
 * Excalidraw's fonts must come from this app, never esm.sh. Measured before
 * this change (vite preview, signed in, one text element): Excalifont-Regular
 * was fetched from https://esm.sh/@excalidraw/excalidraw@0.18.1/dist/prod/fonts.
 */
const read = (name: string) => readFileSync(new URL(`../../${name}`, import.meta.url), 'utf8')

describe('Excalidraw assets are self-hosted', () => {
  it('points EXCALIDRAW_ASSET_PATH at our copy before the app loads', () => {
    const html = read('index.html')
    const set = html.indexOf("window.EXCALIDRAW_ASSET_PATH = '/excalidraw-assets/'")
    expect(set).toBeGreaterThan(-1)
    expect(set).toBeLessThan(html.indexOf('/src/main.tsx'))
  })

  it('copies the installed package fonts into the build', () => {
    const vite = read('vite.config.ts')
    expect(vite).toMatch(/vendorExcalidrawAssets\(\)/)
    expect(vite).toMatch(/EXCALIDRAW_ASSET_DIR = 'excalidraw-assets'/)
  })

  it('lets the page load fonts from this host only', () => {
    expect(read('nginx.conf.template')).toMatch(
      /location \/ \{[^}]*Content-Security-Policy "font-src 'self' data:"/,
    )
  })
})

describe('Excalidraw font licences travel with the fonts', () => {
  it('has a licence text for every font family the package ships', async () => {
    const { readdirSync, existsSync } = await import('node:fs')
    const fonts = new URL('../../node_modules/@excalidraw/excalidraw/dist/prod/fonts/', import.meta.url)
    const families = readdirSync(fonts)
    expect(families.length).toBeGreaterThan(0)
    for (const family of families) {
      const licence = new URL(`../../licenses/excalidraw-fonts/${family}.txt`, import.meta.url)
      expect(existsSync(licence), `no licence for ${family}`).toBe(true)
      expect(readFileSync(licence, 'utf8')).toMatch(/SIL Open Font License|MIT License/)
    }
  })

  it('copies each licence next to its fonts in the build', () => {
    expect(read('vite.config.ts')).toMatch(/copyFileSync\(licence, join\(target, family, 'LICENSE\.txt'\)\)/)
  })
})
