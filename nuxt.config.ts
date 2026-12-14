// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  telemetry: false,

  /**
   * https://nuxt.com/docs/getting-started/seo-meta
   */
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      meta: [
        { name: "robots", content: "noindex,nofollow,noarchive" },
        { "http-equiv": "cache-control", content: "no-store" },
        { name: "twitter:widgets:csp", content: "on" },
      ],
      link: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
      noscript: [{ textContent: "JavaScriptを有効にしてください。" }],
      htmlAttrs: { lang: "ja" },
    },
  },

  /**
   * https://nuxt.com/docs/getting-started/styling#the-css-property
   */
  css: [
    "assets/css/globals.css",
    "assets/css/style.scss",
    "assets/css/craft.scss",
  ],

  /**
   * https://nuxt.com/docs/api/nuxt-config#modules-1
   */
  modules: [
    "@vueuse/nuxt",
    "dayjs-nuxt",
    "nuxt-typed-router",
    "@nuxt/ui",
    "nuxt-swiper",
    "nuxt-security",
    "@nuxt/test-utils/module",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "@nuxt/image",
  ],

  /**
   * https://devtools.nuxt.com/guide/getting-started#auto-install
   */
  devtools: {
    enabled: false,
    timeline: {
      enabled: true,
    },
  },

  /**
   * 最終チェック用
   */
  /*
  typescript: {
    typeCheck: true,
    strict: true,
  },
  */

  typescript: {
    tsConfig: {
      compilerOptions: {
        jsx: "preserve",
        types: ["vite/client"],
      },
    },
  },

  /**
   * https://nuxt.com/docs/api/nuxt-config#runtimeconfig-1
   */
  runtimeConfig: {
    public: {
      appEnv: "local",
      apiBase: process.env.NUXT_PUBLIC_API_BASE,
    },
  },

  future: {
    /**
     * https://nuxt.com/docs/api/nuxt-config#compatibilityversion
     */
    compatibilityVersion: 4,
  },

  /**
   * https://nuxt.com/docs/guide/going-further/experimental-features#typedpages
   */
  experimental: {
    typedPages: true,
  },

  /**
   * 本番ビルドで console.* と debugger を削除する
   * Vite 8 は Oxc で minify するため、nuxt-security の removeLoggers（esbuild.drop）は効かない
   */
  vite: {
    $client: {
      build: {
        rolldownOptions: {
          output: {
            minify: {
              compress: { dropConsole: true, dropDebugger: true },
              mangle: true,
              codegen: true,
            },
          },
        },
      },
    },
  },

  /**
   * https://nuxt-security.vercel.app/getting-started/installation
   */
  security: {
    // vite.$client の minify 設定で削除するため無効化
    removeLoggers: false,
    headers: {
      contentSecurityPolicy: {
        "default-src": ["'self'"],
        "frame-src": [
          "'self'",
          "https://platform.twitter.com",
          "https://syndication.twitter.com",
        ],
        "img-src": ["'self'", "data:"],
        "script-src": ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        "script-src-elem": [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          "https://platform.twitter.com/widgets.js",
          "https://platform.x.com/widgets.js",
          "https://platform.twitter.com/js/timeline.e108540dddc96e4b707f5cf259a582d7.js",
        ],
        "script-src-attr": ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        "style-src": ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        "style-src-elem": [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          "https://fonts.googleapis.com",
        ],
        "style-src-attr": ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        "connect-src": ["'self'", "http://localhost:*", "ws://localhost:*"],
        "object-src": ["'none'"],
        "base-uri": ["'none'"],
        "form-action": ["'none'"],
        "frame-ancestors": ["'none'"],
      },
      permissionsPolicy: {
        microphone: ["self"],
        "browsing-topics": [],
      },

      // nuxt-securityをdevtoolsで使うための設定
      crossOriginEmbedderPolicy:
        process.env.NODE_ENV === "development" ? "unsafe-none" : "require-corp",
    },
  },

  compatibilityDate: "2025-04-01",

  colorMode: {
    preference: "light",
  },

  /*
  image: {
    dir: "app/assets/images",
  },
  */
});
