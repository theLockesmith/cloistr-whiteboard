import { copyFileSync, cpSync, existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Excalidraw loads its fonts at runtime from window.EXCALIDRAW_ASSET_PATH and,
 * failing that or unset, from esm.sh. We serve them ourselves: no third-party
 * host at runtime, and a self-hosted copy works offline. This copies the
 * package's own font files into dist/excalidraw-assets/fonts at build time,
 * from the installed version, so they cannot drift from the code using them.
 * index.html points EXCALIDRAW_ASSET_PATH here.
 */
export const EXCALIDRAW_ASSET_DIR = 'excalidraw-assets'

function vendorExcalidrawAssets(): Plugin {
  let root = process.cwd()
  let outDir = 'dist'
  return {
    name: 'vendor-excalidraw-assets',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      // The package's exports map hides package.json, so locate it by path.
      const fonts = join(root, 'node_modules', '@excalidraw', 'excalidraw', 'dist', 'prod', 'fonts')
      if (!existsSync(fonts)) throw new Error(`[vendor-excalidraw-assets] no fonts at ${fonts}`)
      const target = join(outDir, EXCALIDRAW_ASSET_DIR, 'fonts')
      cpSync(fonts, target, { recursive: true, dereference: true })
      if (!existsSync(join(target, 'Excalifont'))) {
        throw new Error(`[vendor-excalidraw-assets] copy to ${target} is incomplete`)
      }
      // The package ships the fonts without their licence texts (OFL requires
      // them to travel with the fonts). Put each next to its family.
      const licences = join(root, 'licenses', 'excalidraw-fonts')
      for (const family of readdirSync(fonts)) {
        const licence = join(licences, `${family}.txt`)
        if (!existsSync(licence)) {
          throw new Error(`[vendor-excalidraw-assets] no licence for font family ${family} at ${licence}`)
        }
        copyFileSync(licence, join(target, family, 'LICENSE.txt'))
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), vendorExcalidrawAssets()],
  resolve: {
    dedupe: ['react', 'react-dom', '@cloistr/auth'],
  },
  optimizeDeps: {
    include: ['@excalidraw/excalidraw'],
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'excalidraw': ['@excalidraw/excalidraw'],
          'yjs': ['yjs'],
          'nostr': ['nostr-tools'],
        },
      },
    },
  },
})