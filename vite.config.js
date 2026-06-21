import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', '*.jpg', '*.png'],
      manifest: {
        name: 'Agenda de Eventos IFMS',
        short_name: 'Eventos IFMS',
        description: 'Gerenciador de eventos do campus offline-first',
        theme_color: '#1a7541',
        background_color: '#f8fafc',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/3652/3652191.png', 
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
});