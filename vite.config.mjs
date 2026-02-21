import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import jsconfigPaths from 'vite-jsconfig-paths';

export default defineConfig(({ mode }) => {
  // depending on your application, base can also be "/"
  const env = loadEnv(mode, process.cwd(), '');
  const API_URL = `${env.VITE_APP_BASE_NAME}`;
  const PORT = 3001;
  const isProduction = mode === 'production';

  return {
    server: {
      // this ensures that the browser opens upon server start
      open: true,
      // this sets a default port to 3000
      port: PORT,
      host: true,
      proxy: {
        '/service': {
          target: 'https://kvptex.pixelabtech.com/',
          changeOrigin: true,
          secure: true
        }
      }
    },
    build: {
      outDir: 'dist',
      // Optimize chunk sizes
      chunkSizeWarningLimit: 1000,
      // Enable minification
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true, // Remove console.log in production
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.warn']
        }
      },
      // Optimize chunk splitting
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router', 'react-router-dom'],
            'vendor-mui': ['@mui/material', '@mui/icons-material', '@mui/x-data-grid', '@mui/x-date-pickers'],
            'vendor-utils': ['axios', 'dayjs', 'lodash-es', 'yup'],
            'vendor-query': ['@tanstack/react-query', '@tanstack/react-table']
          }
        }
      },
      // Source maps for production debugging (set to false to reduce size further)
      sourcemap: false,
      commonjsOptions: {
        transformMixedEsModules: true,
      },
    },
    preview: {
      open: true,
      host: true,
        allowedHosts: [
        'localhost',
        '127.0.0.1',
        'kvptex.pixelabtech.com'
      ]
    },
    define: {
      _global: {},
    },
    optimizeDeps: {
      // Force Vite to pre-bundle dependencies
      include: ['quill', 'react-perfect-scrollbar', 'swr'],
      exclude: []
    },
    resolve: {
      alias: {
        '@tabler/icons-react': '@tabler/icons-react/dist/esm/icons/index.mjs'
      }
    },
    base: isProduction ? API_URL : '/',
    plugins: [
      react({
        // Enable React optimization
        babel: {
          plugins: isProduction ? [
            ['babel-plugin-transform-remove-console', { exclude: ['error'] }]
          ] : []
        }
      }), 
      jsconfigPaths()
    ],
    // Performance optimizations
    esbuild: {
      logOverride: { 'this-is-undefined-in-esm': 'silent' },
      drop: isProduction ? ['console', 'debugger'] : []
    }
  };
});
