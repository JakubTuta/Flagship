/* eslint-disable node/prefer-global/process */
import { fileURLToPath } from 'node:url'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

const appName = 'Jakub Tutka | Developer Portfolio'
const baseUrl = 'https://jakubtutka.com'

export default defineNuxtConfig({
  app: {
    baseURL: '/',
    head: {
      title: appName,
      titleTemplate: '%s | Jakub Tutka Portfolio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'keywords', content: 'developer, portfolio, projects, blog, resume, CV, contact, Jakub Tutka, full-stack developer, Python, Vue.js, Nuxt.js' },
        { name: 'author', content: 'Jakub Tutka' },
        { name: 'color-scheme', content: 'dark light' },
        { name: 'theme-color', content: '#f3f1f8', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#26233a', media: '(prefers-color-scheme: dark)' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { name: 'apple-mobile-web-app-title', content: 'Jakub Tutka' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/images/profile.jpg' },
        { rel: 'manifest', href: '/manifest.json' },
        { rel: 'preconnect', href: 'https://files.jtuta.cloud', crossorigin: 'anonymous' },
      ],
    },
  },

  runtimeConfig: {
    fileStorage: {
      username: process.env.FILE_STORAGE_USERNAME,
      password: process.env.FILE_STORAGE_PASSWORD,
    },
    public: {
      siteUrl: baseUrl,
      fileStorageBaseUrl: 'https://files.jtuta.cloud',
    },
  },

  build: {
    transpile: ['vuetify'],
  },

  modules: [
    '@vueuse/nuxt',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@unocss/nuxt',
    '@nuxt/fonts',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        config.plugins?.push(vuetify({ autoImport: true }))
      })
    },
  ],

  css: [
    '@unocss/reset/tailwind.css',
    'assets/css/design-system.css',
  ],

  fonts: {
    defaults: {
      subsets: ['latin', 'latin-ext'],
      styles: ['normal'],
    },
    families: [
      { name: 'Newsreader', provider: 'google', weights: [400, 500, 600], global: true, preload: true },
      { name: 'Onest', provider: 'google', weights: [400, 500, 600, 700], global: true, preload: true },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500], global: true },
      { name: 'Roboto', provider: 'none' },
    ],
  },

  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },

  imports: {
    autoImport: true,
    dirs: [
      'stores/**',
      'constants/**',
      'components/**',
      'composables/**',
      'helpers/**',
      'utils/**',
    ],
  },

  ssr: true,

  sourcemap: {
    server: false,
    client: false,
  },

  nitro: {
    preset: 'node-server',
    compressPublicAssets: {
      gzip: true,
      brotli: true,
    },
    externals: {
      inline: ['@mdi/js'],
    },
    serverAssets: [
      {
        baseName: 'content',
        dir: fileURLToPath(new URL('server/content', import.meta.url)),
      },
    ],
    storage: {
      views: {
        driver: 'fs',
        base: './.data/views',
      },
    },
    devStorage: {
      'assets:content': {
        driver: 'fs',
        base: './server/content',
      },
    },
    prerender: {
      crawlLinks: true,
      routes: ['/blogs'],
    },
  },

  routeRules: {
    '/api/projects': { cache: { maxAge: 3600, swr: true } },
    '/api/blogs/published': { cache: { maxAge: 300, swr: true } },
    '/api/blogs/sitemap': { cache: { maxAge: 3600, swr: true } },
    '/files/**': { headers: { 'cache-control': 'public, max-age=604800' } },
    '/images/**': { headers: { 'cache-control': 'public, max-age=2592000, immutable' } },
    '/favicon.ico': { headers: { 'cache-control': 'public, max-age=2592000' } },
    '/manifest.json': { headers: { 'cache-control': 'public, max-age=86400' } },
  },

  experimental: {
    renderJsonPayloads: true,
  },

  typescript: {
    strict: true,
  },

  vue: {
    propsDestructure: true,
  },

  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'en',
    vueI18n: './i18n.config.ts',
    locales: [
      {
        code: 'en',
        iso: 'en-US',
        name: 'English',
      },
      {
        code: 'pl',
        iso: 'pl-PL',
        name: 'Polski',
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      alwaysRedirect: false,
      fallbackLocale: 'en',
      redirectOn: 'no prefix',
    },
    baseUrl,
  },

  // Sitemap configuration for SEO (cast to any — v7 types differ from installed config format)
  sitemap: {
    gzip: true,
    defaults: {
      changefreq: 'weekly',
      priority: 0.8,
    },
    urls: [
      {
        loc: '/',
        changefreq: 'daily',
        priority: 1.0,
      },
      {
        loc: '/blogs',
        changefreq: 'daily',
        priority: 0.9,
      },
      {
        loc: '/projects',
        changefreq: 'weekly',
        priority: 0.9,
      },
      {
        loc: '/resume',
        changefreq: 'monthly',
        priority: 0.8,
      },
    ],
    sources: [
      '/api/blogs/sitemap',
    ],
  } as any,

  // Robots.txt configuration (v4 format kept; cast to bypass v5 type mismatch)
  robots: {
    UserAgent: '*',
    Allow: '/',
    Sitemap: `${baseUrl}/sitemap.xml`,
  } as any,

  compatibilityDate: '2024-07-18',
})
