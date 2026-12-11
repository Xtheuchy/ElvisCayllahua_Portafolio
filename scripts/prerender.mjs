import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const ssrOutDir = path.join(rootDir, '.ssr-temp')

async function prerender() {
  try {
    await build({
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: 'src/entry-server.jsx',
        outDir: ssrOutDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            entryFileNames: 'entry-server.mjs',
          },
        },
      },
    })

    const serverEntry = pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href
    const { render } = await import(serverEntry)
    const appHtml = render()

    const htmlPath = path.join(distDir, 'index.html')
    let html = fs.readFileSync(htmlPath, 'utf-8')

    // Inject static prerendered HTML into root container
    html = html.replace('<!--ssr-outlet-->', appHtml)

    // Inject high-priority responsive preload hint for the LCP hero image
    const assetsDir = path.join(distDir, 'assets')
    if (fs.existsSync(assetsDir)) {
      const files = fs.readdirSync(assetsDir)
      const heroLg = files.find(f => /^new_logo-[^-].*\.webp$/.test(f))
      const heroSm = files.find(f => /^new_logo_sm-.*\.webp$/.test(f))
      if (heroLg && heroSm) {
        const preloadTag = `    <link rel="preload" as="image" href="/assets/${heroLg}" imagesrcset="/assets/${heroSm} 400w, /assets/${heroLg} 640w" imagesizes="(max-width: 480px) 200px, (max-width: 900px) 240px, 320px" type="image/webp" fetchpriority="high" />\n`
        html = html.replace('  </head>', `${preloadTag}  </head>`)
      } else if (heroLg) {
        const preloadTag = `    <link rel="preload" as="image" href="/assets/${heroLg}" type="image/webp" fetchpriority="high" />\n`
        html = html.replace('  </head>', `${preloadTag}  </head>`)
      }
    }

    fs.writeFileSync(htmlPath, html, 'utf-8')
    console.log('✓ Prerendered static HTML into dist/index.html')
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true })
  }
}

prerender().catch(err => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
