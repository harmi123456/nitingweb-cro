import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function inlineStyles() {
  return {
    name: 'inline-styles',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html']
      page.source = page.source.replace(
        /<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g,
        (tag, file) => {
          const styles = bundle[file]
          if (!styles) return tag
          delete bundle[file]
          return `<style>${styles.source}</style>`
        },
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), inlineStyles()],
})
