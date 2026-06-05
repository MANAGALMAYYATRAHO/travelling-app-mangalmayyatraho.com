import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
  logLevel: 'error', // Suppress warnings, only show errors
  resolve: {
    alias: [
      { find: /^@\/api\/(.*)$/, replacement: path.resolve(__dirname, './src/api/components/$1') },
      { find: /^@\/components\/ui\/(.*)$/, replacement: path.resolve(__dirname, './src/api/components/hooks/home/ui/$1') },
      { find: /^@\/components\/(.*)$/, replacement: path.resolve(__dirname, './src/api/components/hooks/$1') },
      { find: /^@\/hooks\/(.*)$/, replacement: path.resolve(__dirname, './src/api/components/hooks/$1') },
      { find: /^@\/lib\/(.*)$/, replacement: path.resolve(__dirname, './src/api/components/lib/$1') },
      { find: /^@\/(.*)$/, replacement: path.resolve(__dirname, './src/api/$1') }
    ]
  },
  plugins: [
    react(),
  ],
  server: env.VITE_BASE44_APP_BASE_URL
    ? {
        proxy: {
          '/api': {
            target: env.VITE_BASE44_APP_BASE_URL,
            changeOrigin: true,
          },
        },
      }
    : undefined,
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  }
});
