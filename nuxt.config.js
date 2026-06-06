export default {
    mode: 'spa',
    /*
     ** Headers of the page
     */
    generate: {
        dir: '../wwwroot', // gh_pages/ instead of dist/
        // subFolders: false // HTML files are generated according to the route path
    },
    head: {
        title: 'Conic ISV | Enterprise Point of Sale Solutions',
        meta: [
            { name: 'google-site-verification', content: 'iKDG_9ZUxjwmRXd7VtKq8GuK-zHKjnXO5-rWuatNrcw' },
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { hid: 'description', name: 'description', content: 'Conic ISV delivers enterprise-grade Point of Sale solutions — customized POS systems for businesses in Jordan and the Middle East.' },
            { hid: 'og:title', property: 'og:title', content: 'Conic ISV | Enterprise Point of Sale Solutions' },
            { hid: 'og:description', property: 'og:description', content: 'Conic ISV delivers enterprise-grade Point of Sale solutions — customized POS systems for businesses in Jordan and the Middle East.' },
            { hid: 'og:type', property: 'og:type', content: 'website' },
            { hid: 'og:url', property: 'og:url', content: 'https://conic-isv.com/conic-isv' },
        { hid: 'og:image', property: 'og:image', content: 'https://conic-isv.com/icon.png' },
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: 'Conic ISV | Enterprise Point of Sale Solutions' },
        { hid: 'twitter:description', name: 'twitter:description', content: 'Conic ISV delivers enterprise-grade Point of Sale solutions — customized POS systems for businesses in Jordan and the Middle East.' },
        { hid: 'twitter:image', name: 'twitter:image', content: 'https://conic-isv.com/icon.png' }
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    },
    /*
     ** Customize the progress-bar color
     */
    loading: { color: '#fff' },
    /*
     ** Global CSS
     */
    css: [
        { src: 'bootstrap/dist/css/bootstrap.min.css', lang: 'css' },
        { src: '@fortawesome/fontawesome-free/css/all.min.css', lang: 'css' },
        { src: 'animate.css/animate.min.css', lang: 'css' },
        { src: '~assets/app/app.css', lang: 'css' },
        { src: '~assets/css/owl.carousel.min.css', lang: 'css' },
        { src: 'owl.carousel/dist/assets/owl.theme.default.css', lang: 'css' }
    ],
    /*
     ** Plugins to load before mounting the App
     */
    plugins: ['~plugins/sofbox.js', '~/components/i18n/i18n.js'],

    router: {
        base: '/'
    },

    /*
     ** Nuxt.js dev-modules
     */
    buildModules: [
        // Doc: https://github.com/nuxt-community/eslint-module
        // '@nuxtjs/eslint-module'
        //'@nuxtjs/tailwindcss'

    ],
    /*
     ** Nuxt.js modules
     */
    modules: [
        // Doc: https://bootstrap-vue.js.org/docs/
        'bootstrap-vue/nuxt',
        '@nuxtjs/axios',
        '@nuxtjs/pwa',
        'nuxt-i18n',
        '@nuxtjs/google-analytics'
    ],
    axios: {
        browserBaseURL: '/'
    },
    /*
     ** Build configuration
     */
    i18n: {
        locales: [{ code: 'en', iso: 'en-US', file: 'en.js', dir: 'ltr', name: 'English' },
        { code: 'ar', iso: 'ar-EG', file: 'ar.js', dir: 'rtl', name: 'عربي' },],
        defaultLocale: 'en',
        defaultDirection: 'ltr',
        langDir: '~/lang/',
        seo: true,
        detectBrowserLanguage: false
    },
    googleAnalytics: {
        id: 'UA-202576394-2',
        dev: true,
        checkDuplicatedScript: true,

    },

    build: {
        /*
         ** You can extend webpack config here
         */   
        postcss: {
            plugins: {
                'postcss-custom-properties': false
            }
        },
        extractCSS: {
            allChunks: true
        },
        splitChunks: {
            layouts: true
        },
        vendor: ['jquery', 'bootstrap'],
        extend(config, ctx) { },
        babel: {
            compact: true,
            plugins: [
                ['@babel/plugin-proposal-private-methods', { loose: true }]
            ]
        },

    },
    serverMiddleware: [
        { path: '/api/contact', handler: '~/server/api/contact.js' }
    ],
    server: {
        port: process.env.PORT || 5700
    },
    vue: {
        config: {
            ignoredElements: [
                'rs-module-wrap', 'rs-module', 'rs-bgvideo', 'rs-slides', 'rs-layer', 'rs-static-layers', 'rs-progress', 'rs-slide', 'rs-3'
            ]
        }
    }

}