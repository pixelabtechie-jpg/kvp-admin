import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import jsconfigPaths from 'vite-jsconfig-paths';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const API_URL = `${env.VITE_APP_BASE_NAME}`;
  const PORT = 3001;

  return {
    base: mode === 'production' ? '/kvp-admin' : '/', // <--- add it here

    server: {
      port: PORT,
      host: true,
      open: false,
      allowedHosts: [
        'kvptex.pixelabtech.com',
        'localhost',
        '127.0.0.1'
      ],
      proxy: {
        '/service': {
          target: 'https://kvptex.pixelabtech.com/',
          changeOrigin: true,
          secure: true
        }
      }
    },

    build: {
      chunkSizeWarningLimit: 1600
    },

    preview: {
      host: true,
      open: false,
	    port: 3001,
      allowedHosts: [
        'kvptex.pixelabtech.com',
        'localhost',
        '127.0.0.1'
      ]
    },

    define: {
      global: 'window'
    },

    resolve: {
      alias: {
        '@tabler/icons-react': '@tabler/icons-react/dist/esm/icons/index.mjs'
      }
    },

    plugins: [react(), jsconfigPaths()]
  };
});
