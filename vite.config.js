import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/nabo/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        books: resolve(__dirname, 'books.html'),
        events: resolve(__dirname, 'events.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
