import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import rehypePrismPlus from 'rehype-prism-plus'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    // Blog posts (src/content/blog/*.mdx). Code highlighting happens at build time.
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypePrismPlus, { ignoreMissing: true }]],
      }),
    },
    react(),
  ],
  server: {
    host: '0.0.0.0',
    port: 5174,
  },
})
