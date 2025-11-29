// techDetector.js — Modular Technology Detection Library

// Technology signatures database (extensible)
const techSignatures = [
  // Example: Each entry is { name, matchers }
  {
    name: 'WordPress',
    matchers: [
      { type: 'meta', selector: 'meta[name="generator"][content*="WordPress"]' },
      { type: 'html', value: 'wp-content' },
      { type: 'html', value: 'wp-includes' }
    ]
  },
  {
    name: 'Wix',
    matchers: [
      { type: 'meta', selector: 'meta[name="generator"][content*="Wix.com"]' },
      { type: 'html', value: 'static.wixstatic.com' }
    ]
  },
  {
    name: 'Squarespace',
    matchers: [
      { type: 'meta', selector: 'meta[name="generator"][content*="Squarespace"]' },
      { type: 'html', value: 'sqs-cdn' }
    ]
  },
  {
    name: 'Drupal',
    matchers: [
      { type: 'meta', selector: 'meta[name="generator"][content*="Drupal"]' },
      { type: 'html', value: '/sites/default/files' }
    ]
  },
  {
    name: 'Joomla',
    matchers: [
      { type: 'meta', selector: 'meta[name="generator"][content*="Joomla"]' }
    ]
  },
  {
    name: 'Shopify',
    matchers: [
      { type: 'html', value: 'cdn.shopify.com' },
      { type: 'html', value: 'shopifycdn.com' },
      { type: 'html', value: 'shopify-section' }
    ]
  },
  {
    name: 'Webflow',
    matchers: [
      { type: 'html', value: 'webflow.js' },
      { type: 'html', value: 'w-mod-js' }
    ]
  },
  {
    name: 'PrestaShop',
    matchers: [
      { type: 'html', value: 'prestashop' },
      { type: 'html', value: 'themes/prs_' }
    ]
  },
  {
    name: 'Magento',
    matchers: [
      { type: 'html', value: 'magento.com/static/version' }
    ]
  },
  {
    name: 'BigCommerce',
    matchers: [
      { type: 'html', value: 'bigcommerce.com/cdn' }
    ]
  },
  {
    name: 'WooCommerce',
    matchers: [
      { type: 'html', value: 'woocommerce.com' },
      { type: 'html', value: 'wc-post-data' }
    ]
  },
  {
    name: 'TYPO3',
    matchers: [
      { type: 'meta', selector: 'meta[name="generator"][content*="TYPO3"]' }
    ]
  },
  {
    name: 'Ghost CMS',
    matchers: [
      { type: 'window', prop: 'Ghost' }
    ]
  },
  {
    name: 'Contentful',
    matchers: [
      { type: 'html', value: 'contentful.com' }
    ]
  },
  {
    name: 'Strapi',
    matchers: [
      { type: 'html', value: 'strapi.io/' }
    ]
  },
  {
    name: 'Sanity',
    matchers: [
      { type: 'html', value: 'sanity.io/' }
    ]
  },
  {
    name: 'GoHugo',
    matchers: [
      { type: 'html', value: 'gohugo.io' }
    ]
  },
  {
    name: 'Jekyll',
    matchers: [
      { type: 'html', value: '_jekyll_' }
    ]
  },
  {
    name: 'Kibo Commerce',
    matchers: [
      { type: 'html', value: 'kibo-commerce' }
    ]
  },
  {
    name: 'Spree Commerce',
    matchers: [
      { type: 'html', value: 'spree-commerce' }
    ]
  },
  {
    name: 'Shopware',
    matchers: [
      { type: 'html', value: 'shopware.css' }
    ]
  },
  {
    name: 'Odoo',
    matchers: [
      { type: 'html', value: 'odoo/static/src' }
    ]
  },
  {
    name: 'Hybris',
    matchers: [
      { type: 'html', value: 'hybris.js' }
    ]
  },
  {
    name: 'jQuery',
    matchers: [
      { type: 'window', prop: 'jQuery' }
    ]
  },
  {
    name: 'React',
    matchers: [
      { type: 'window', prop: 'React' }
    ]
  },
  {
    name: 'Vue.js',
    matchers: [
      { type: 'window', prop: 'Vue' }
    ]
  },
  {
    name: 'Angular',
    matchers: [
      { type: 'window', prop: 'angular' }
    ]
  },
  {
    name: 'Svelte',
    matchers: [
      { type: 'window', prop: 'Svelte' }
    ]
  },
  {
    name: 'Alpine.js',
    matchers: [
      { type: 'window', prop: 'Alpine' }
    ]
  },
  {
    name: 'Bootstrap',
    matchers: [
      { type: 'html', value: 'bootstrap.min.js' },
      { type: 'html', value: 'bootstrap.min.css' }
    ]
  },
  {
    name: 'Tailwind CSS',
    matchers: [
      { type: 'html', value: 'tailwindcss' },
      { type: 'html', value: 'tw-bg-' }
    ]
  },
  {
    name: 'D3.js',
    matchers: [
      { type: 'window', prop: 'd3' },
      { type: 'html', value: 'd3.v' }
    ]
  },
  {
    name: 'GSAP',
    matchers: [
      { type: 'window', prop: 'gsap' },
      { type: 'html', value: 'gsap.min.js' }
    ]
  },
  {
    name: 'Next.js',
    matchers: [
      { type: 'html', value: 'next/static/chunks/pages' },
      { type: 'html', value: '__NEXT_DATA__' }
    ]
  },
  {
    name: 'Nuxt.js',
    matchers: [
      { type: 'html', value: 'nuxt.js' },
      { type: 'html', value: '__NUXT__' }
    ]
  },
  {
    name: 'PWA',
    matchers: [
      { type: 'window', prop: 'serviceWorker' },
      { type: 'html', value: '<pwa-install>' }
    ]
  },
  {
    name: 'Leaflet.js',
    matchers: [
      { type: 'window', prop: 'L' }
    ]
  },
  {
    name: 'Babylon.js',
    matchers: [
      { type: 'window', prop: 'BABYLON' }
    ]
  },
  {
    name: 'Three.js',
    matchers: [
      { type: 'window', prop: 'THREE' }
    ]
  },
  {
    name: 'Node.js',
    matchers: [
      { type: 'window', prop: 'Node' }
    ]
  },
  {
    name: 'TypeScript',
    matchers: [
      { type: 'window', prop: 'TS' }
    ]
  },
  {
    name: 'Django',
    matchers: [
      { type: 'html', value: 'django/js' }
    ]
  },
  {
    name: 'Laravel',
    matchers: [
      { type: 'html', value: 'laravel-mix' }
    ]
  },
  {
    name: 'Ruby on Rails',
    matchers: [
      { type: 'html', value: 'ruby-on-rails' }
    ]
  },
  {
    name: 'ASP.NET',
    matchers: [
      { type: 'html', value: '.net/ajax/' }
    ]
  },
  {
    name: 'Prism.js',
    matchers: [
      { type: 'window', prop: 'Prism' }
    ]
  },
  {
    name: 'HLS.js',
    matchers: [
      { type: 'window', prop: 'hls' }
    ]
  },
  {
    name: 'Video.js',
    matchers: [
      { type: 'window', prop: 'videojs' }
    ]
  },
  {
    name: 'Chart.js',
    matchers: [
      { type: 'window', prop: 'Chart' }
    ]
  },
  {
    name: 'Moment.js',
    matchers: [
      { type: 'window', prop: 'moment' }
    ]
  },
  {
    name: 'Axios',
    matchers: [
      { type: 'window', prop: 'axios' }
    ]
  },
  {
    name: 'Socket.io',
    matchers: [
      { type: 'window', prop: 'io' }
    ]
  },
  {
    name: 'HeadJS',
    matchers: [
      { type: 'window', prop: 'HeadJS' }
    ]
  },
  {
    name: 'Modernizr',
    matchers: [
      { type: 'window', prop: 'Modernizr' }
    ]
  },
  {
    name: 'Redux',
    matchers: [
      { type: 'window', prop: 'Redux' }
    ]
  },
  {
    name: 'Mobx',
    matchers: [
      { type: 'window', prop: 'MobX' }
    ]
  },
  {
    name: 'RxJS',
    matchers: [
      { type: 'window', prop: 'RxJS' }
    ]
  },
  {
    name: 'Aurelia',
    matchers: [
      { type: 'html', value: 'aurelia-app' }
    ]
  },
  {
    name: 'Mithril',
    matchers: [
      { type: 'html', value: 'mithril.js' }
    ]
  },
  {
    name: 'Riot.js',
    matchers: [
      { type: 'html', value: 'riot.js' }
    ]
  },
  {
    name: 'Dojo Toolkit',
    matchers: [
      { type: 'html', value: 'dojo.js' }
    ]
  },
  {
    name: 'Kendo UI',
    matchers: [
      { type: 'html', value: 'kendo.all.min.js' }
    ]
  },
  {
    name: 'Ionic',
    matchers: [
      { type: 'html', value: 'ionic.bundle.js' }
    ]
  },
  {
    name: 'NativeScript',
    matchers: [
      { type: 'html', value: 'nativescript.js' }
    ]
  },
  {
    name: 'Mapbox GL JS',
    matchers: [
      { type: 'html', value: 'mapbox-gl.js' }
    ]
  },
  {
    name: 'Apollo Client',
    matchers: [
      { type: 'html', value: 'apollo-client' }
    ]
  },
  {
    name: 'Formik',
    matchers: [
      { type: 'html', value: 'formik' }
    ]
  },
  {
    name: 'React-Hook-Form',
    matchers: [
      { type: 'html', value: 'react-hook-form' }
    ]
  },
  {
    name: 'Handsontable',
    matchers: [
      { type: 'html', value: 'handsontable.full.min.js' }
    ]
  },
  {
    name: 'AG-Grid',
    matchers: [
      { type: 'html', value: 'ag-grid-community.min.js' }
    ]
  },
  {
    name: 'Lottie',
    matchers: [
      { type: 'html', value: 'lottie_html' }
    ]
  },
  {
    name: 'Framer Motion',
    matchers: [
      { type: 'html', value: 'framer-motion' }
    ]
  },
  {
    name: 'Turbolinks',
    matchers: [
      { type: 'html', value: 'turbolinks.js' }
    ]
  },
  {
    name: 'Stimulus',
    matchers: [
      { type: 'html', value: 'stimulus.js' }
    ]
  },
  {
    name: 'Htmx',
    matchers: [
      { type: 'html', value: 'htmx.min.js' }
    ]
  },
  {
    name: 'Google Analytics',
    matchers: [
      { type: 'html', value: 'google-analytics.com/analytics.js' },
      { type: 'html', value: 'googletagmanager.com/gtag/js' },
      { type: 'window', prop: 'ga' }
    ]
  },
  {
    name: 'Google Tag Manager',
    matchers: [
      { type: 'html', value: 'googletagmanager.com/gtm.js' },
      { type: 'window', prop: 'google_tag_manager' }
    ]
  },
  {
    name: 'Facebook Pixel',
    matchers: [
      { type: 'html', value: 'connect.facebook.net' },
      { type: 'html', value: 'fbq(' }
    ]
  },
  {
    name: 'Hotjar',
    matchers: [
      { type: 'html', value: 'hotjar.com' },
      { type: 'window', prop: 'hj' }
    ]
  },
  {
    name: 'Microsoft Clarity',
    matchers: [
      { type: 'html', value: 'clarity.ms' },
      { type: 'window', prop: 'clarity' }
    ]
  },
  {
    name: 'Intercom',
    matchers: [
      { type: 'html', value: 'intercom-app.js' },
      { type: 'window', prop: 'Intercom' }
    ]
  },
  {
    name: 'Drift',
    matchers: [
      { type: 'html', value: 'drift.com/inbox' },
      { type: 'window', prop: 'drift' }
    ]
  },
  {
    name: 'HubSpot',
    matchers: [
      { type: 'html', value: 'hubspot.com/analytics' },
      { type: 'window', prop: '_hsq' }
    ]
  },
  {
    name: 'Mixpanel',
    matchers: [
      { type: 'window', prop: 'mixpanel' }
    ]
  },
  {
    name: 'Amplitude',
    matchers: [
      { type: 'window', prop: 'amplitude' }
    ]
  },
  {
    name: 'Segment',
    matchers: [
      { type: 'window', prop: 'segment' }
    ]
  },
  {
    name: 'Sentry',
    matchers: [
      { type: 'window', prop: 'sentry' }
    ]
  },
  {
    name: 'FullStory',
    matchers: [
      { type: 'html', value: 'app.fullstory.com' }
    ]
  },
  {
    name: 'Matomo',
    matchers: [
      { type: 'html', value: 'matomo.js' }
    ]
  },
  {
    name: 'VWO',
    matchers: [
      { type: 'window', prop: 'VWO' }
    ]
  },
  {
    name: 'Optimizely',
    matchers: [
      { type: 'window', prop: 'optimizely' }
    ]
  },
  {
    name: 'Tawk.to',
    matchers: [
      { type: 'html', value: 'tawk.to/chat' }
    ]
  },
  {
    name: 'ActiveCampaign',
    matchers: [
      { type: 'html', value: 'activecampaign.com' }
    ]
  },
  {
    name: 'Klaviyo',
    matchers: [
      { type: 'html', value: 'klaviyo.com' }
    ]
  },
  {
    name: 'SendGrid',
    matchers: [
      { type: 'html', value: 'sendgrid.net' }
    ]
  },
  {
    name: 'Google AdSense',
    matchers: [
      { type: 'html', value: 'adsense' }
    ]
  },
  {
    name: 'Criteo',
    matchers: [
      { type: 'html', value: 'criteo.com' }
    ]
  },
  {
    name: 'Bugsnag',
    matchers: [
      { type: 'html', value: 'bugsnag.js' }
    ]
  },
  {
    name: 'New Relic',
    matchers: [
      { type: 'html', value: 'newrelic.com' }
    ]
  },
  {
    name: 'LogRocket',
    matchers: [
      { type: 'html', value: 'logrocket.com' }
    ]
  },
  {
    name: 'Rollbar',
    matchers: [
      { type: 'html', value: 'rollbar.js' }
    ]
  },
  {
    name: 'Pendo',
    matchers: [
      { type: 'html', value: 'pendo.io' }
    ]
  },
  {
    name: 'WalkMe',
    matchers: [
      { type: 'html', value: 'walkme.js' }
    ]
  },
  {
    name: 'Userflow',
    matchers: [
      { type: 'html', value: 'userflow.js' }
    ]
  },
  {
    name: 'Privy',
    matchers: [
      { type: 'html', value: 'privy.com' }
    ]
  },
  {
    name: 'Osano',
    matchers: [
      { type: 'html', value: 'osano.js' }
    ]
  },
  {
    name: 'OneTrust',
    matchers: [
      { type: 'html', value: 'onetrust.com' }
    ]
  },
  {
    name: 'Cloudflare',
    matchers: [
      { type: 'html', value: 'cdn-cgi/scripts/' },
      { type: 'html', value: 'cf-email' }
    ]
  },
  {
    name: 'Fastly',
    matchers: [
      { type: 'html', value: 'fastly.net/' },
      { type: 'html', value: 'x-served-by' }
    ]
  },
  {
    name: 'Akamai',
    matchers: [
      { type: 'html', value: 'a.akamaihd.net' }
    ]
  },
  {
    name: 'Netlify',
    matchers: [
      { type: 'html', value: 'netlify.app' },
      { type: 'html', value: 'data-netlify' }
    ]
  },
  {
    name: 'Vercel',
    matchers: [
      { type: 'html', value: 'vercel.app' },
      { type: 'html', value: 'x-vercel-cache' }
    ]
  },
  {
    name: 'Nginx',
    matchers: [
      { type: 'html', value: 'nginx/' }
    ]
  },
  {
    name: 'Varnish',
    matchers: [
      { type: 'html', value: 'varnish' }
    ]
  },
  {
    name: 'AWS',
    matchers: [
      { type: 'window', prop: 'AWS' }
    ]
  },
  {
    name: 'DigitalOcean',
    matchers: [
      { type: 'html', value: 'digitalocean.com/' }
    ]
  },
  {
    name: 'Heroku',
    matchers: [
      { type: 'html', value: 'heroku-app.com' }
    ]
  },
  {
    name: 'Render',
    matchers: [
      { type: 'html', value: 'render.com' }
    ]
  },
  {
    name: 'Litespeed',
    matchers: [
      { type: 'html', value: 'litespeed' }
    ]
  },
  {
    name: 'Apache HTTP Server',
    matchers: [
      { type: 'html', value: 'apache/' }
    ]
  },
  {
    name: 'Microsoft IIS',
    matchers: [
      { type: 'html', value: 'microsoft-iis' }
    ]
  },
  {
    name: 'Docker',
    matchers: [
      { type: 'html', value: 'docker-container' }
    ]
  },
  {
    name: 'Kubernetes',
    matchers: [
      { type: 'html', value: 'kubernetes' }
    ]
  },
  {
    name: 'Kinsta',
    matchers: [
      { type: 'html', value: 'kinsta.com' }
    ]
  },
  {
    name: 'WP Engine',
    matchers: [
      { type: 'html', value: 'wpe-cdn' }
    ]
  },
  {
    name: 'Pantheon',
    matchers: [
      { type: 'html', value: 'pantheon.io' }
    ]
  },
  {
    name: 'Linode',
    matchers: [
      { type: 'html', value: 'linode.com' }
    ]
  },
  {
    name: 'Stripe',
    matchers: [
      { type: 'html', value: 'js.stripe.com' },
      { type: 'html', value: 'data-stripe' }
    ]
  },
  {
    name: 'PayPal',
    matchers: [
      { type: 'html', value: 'paypal.com/sdk' },
      { type: 'html', value: 'paypal-button' }
    ]
  },
  {
    name: 'Square',
    matchers: [
      { type: 'html', value: 'sq.com/js' },
      { type: 'html', value: 'data-sq-app-id' }
    ]
  },
  {
    name: 'Braintree',
    matchers: [
      { type: 'html', value: 'braintree-web' }
    ]
  },
  {
    name: 'Adyen',
    matchers: [
      { type: 'html', value: 'assets.adyen.com' }
    ]
  },
  {
    name: 'Klarna',
    matchers: [
      { type: 'window', prop: 'Klarna' }
    ]
  },
  {
    name: 'Checkout.com',
    matchers: [
      { type: 'html', value: 'checkout.com/' }
    ]
  },
  {
    name: 'Razorpay',
    matchers: [
      { type: 'html', value: 'razorpay.com/checkout' }
    ]
  },
  {
    name: 'Authorize.net',
    matchers: [
      { type: 'html', value: 'authorize.net' }
    ]
  },
  {
    name: 'Worldpay',
    matchers: [
      { type: 'html', value: 'worldpay.com' }
    ]
  },
  {
    name: 'Apple Pay',
    matchers: [
      { type: 'html', value: 'apple-pay' }
    ]
  },
  {
    name: 'Google Pay',
    matchers: [
      { type: 'html', value: 'google-pay' }
    ]
  },
  {
    name: 'Affirm',
    matchers: [
      { type: 'html', value: 'affirm.com' }
    ]
  },
  {
    name: 'Afterpay',
    matchers: [
      { type: 'html', value: 'afterpay.com' }
    ]
  },
  {
    name: 'Chargebee',
    matchers: [
      { type: 'html', value: 'chargebee.js' }
    ]
  },
  {
    name: 'Paddle',
    matchers: [
      { type: 'html', value: 'paddle.js' }
    ]
  },
  {
    name: 'Firebase',
    matchers: [
      { type: 'window', prop: 'firebase' },
      { type: 'html', value: 'firebasejs.com' }
    ]
  },
  {
    name: 'GraphQL',
    matchers: [
      { type: 'window', prop: 'GraphQL' },
      { type: 'html', value: 'apollo.com/' }
    ]
  },
  {
    name: 'REST API',
    matchers: [
      { type: 'html', value: 'rest-api' }
    ]
  },
  {
    name: 'Prisma',
    matchers: [
      { type: 'window', prop: 'Prisma' }
    ]
  },
  {
    name: 'Supabase',
    matchers: [
      { type: 'html', value: 'supabase.js' }
    ]
  },
  {
    name: 'Hasura',
    matchers: [
      { type: 'html', value: 'hasura-graphql' }
    ]
  },
  {
    name: 'MongoDB',
    matchers: [
      { type: 'html', value: 'mongodb-stitch' }
    ]
  },
  {
    name: 'MySQL',
    matchers: [
      { type: 'html', value: 'mysql-connector' }
    ]
  },
  {
    name: 'PostgreSQL',
    matchers: [
      { type: 'html', value: 'postgresql' }
    ]
  },
  {
    name: 'Knex.js',
    matchers: [
      { type: 'html', value: 'knex.js' }
    ]
  },
  {
    name: 'Mongoose',
    matchers: [
      { type: 'html', value: 'mongoose.js' }
    ]
  },
  {
    name: 'Auth0',
    matchers: [
      { type: 'html', value: 'auth0.js' }
    ]
  },
  {
    name: 'Cognito',
    matchers: [
      { type: 'html', value: 'cognito-js' }
    ]
  },
  {
    name: 'Cookie Consent Banner',
    matchers: [
      { type: 'html', value: 'cookie-law-info' },
      { type: 'html', value: 'cookie-consent' },
      { type: 'html', value: 'cookie-notice' }
    ]
  },
  {
    name: 'Google reCAPTCHA',
    matchers: [
      { type: 'html', value: 'recaptcha' },
      { type: 'html', value: 'data-sitekey' }
    ]
  },
  {
    name: 'Yoast SEO Plugin',
    matchers: [
      { type: 'html', value: 'yoast' }
    ]
  },
  {
    name: 'Ninja Forms',
    matchers: [
      { type: 'html', value: 'ninja_forms_' }
    ]
  },
  {
    name: 'Gravity Forms',
    matchers: [
      { type: 'html', value: 'gform_' }
    ]
  },
  {
    name: 'Disqus Comments',
    matchers: [
      { type: 'html', value: 'disqus.com' }
    ]
  },
  {
    name: 'SumoMe',
    matchers: [
      { type: 'html', value: 'sumome.com' }
    ]
  },
  {
    name: 'Typekit Fonts',
    matchers: [
      { type: 'html', value: 'use.typekit.net' }
    ]
  },
  {
    name: 'Elementor',
    matchers: [
      { type: 'html', value: 'elementor-widget-container' },
      { type: 'html', value: 'elementor-location-header' }
    ]
  },
  {
    name: 'Divi Builder',
    matchers: [
      { type: 'html', value: 'divi-builder-css' },
      { type: 'html', value: 'et_pb_section' }
    ]
  },
  {
    name: 'Tidio Chat',
    matchers: [
      { type: 'html', value: 'tidio.co/chat' }
    ]
  },
  {
    name: 'JivoChat',
    matchers: [
      { type: 'html', value: 'jivochat.com/script' }
    ]
  },
  {
    name: 'MailPoet',
    matchers: [
      { type: 'html', value: 'mailpoet.com' }
    ]
  },
  {
    name: 'ACF Pro',
    matchers: [
      { type: 'html', value: 'acf-pro' }
    ]
  },
  {
    name: 'WPML',
    matchers: [
      { type: 'html', value: 'wpml_element' }
    ]
  },
  {
    name: 'Rank Math',
    matchers: [
      { type: 'html', value: 'rank-math-pro' }
    ]
  },
  {
    name: 'Jetpack',
    matchers: [
      { type: 'html', value: 'jetpack_css' }
    ]
  },
  {
    name: 'BBPress',
    matchers: [
      { type: 'html', value: 'bbpress.css' }
    ]
  },
  {
    name: 'BuddyPress',
    matchers: [
      { type: 'html', value: 'buddypress.css' }
    ]
  },
  {
    name: 'WP Rocket',
    matchers: [
      { type: 'html', value: 'wp-rocket' }
    ]
  },
  {
    name: 'Autoptimize',
    matchers: [
      { type: 'html', value: 'autoptimize' }
    ]
  },
  {
    name: 'Bulma',
    matchers: [
      { type: 'html', value: 'bulma.min.css' }
    ]
  },
  {
    name: 'Foundation',
    matchers: [
      { type: 'html', value: 'foundation.min.css' }
    ]
  },
  {
    name: 'Materialize',
    matchers: [
      { type: 'html', value: 'materialize.min.css' }
    ]
  },
  {
    name: 'Semantic UI',
    matchers: [
      { type: 'html', value: 'semantic.min.css' }
    ]
  },
  {
    name: 'Chakra UI',
    matchers: [
      { type: 'html', value: 'chakra-ui-core' }
    ]
  },
  {
    name: 'Ant Design',
    matchers: [
      { type: 'html', value: 'ant-design-pro' }
    ]
  },
  {
    name: 'Styled Components',
    matchers: [
      { type: 'html', value: 'styled-components' }
    ]
  },
  {
    name: 'Emotion',
    matchers: [
      { type: 'html', value: 'emotion.css' }
    ]
  },
  {
    name: 'Sass',
    matchers: [
      { type: 'html', value: '.sass' },
      { type: 'html', value: '.scss' }
    ]
  },
  {
    name: 'Less',
    matchers: [
      { type: 'html', value: '.less' }
    ]
  },
  {
    name: 'PostCSS',
    matchers: [
      { type: 'html', value: 'postcss.config' }
    ]
  },
  {
    name: 'Normalize.css',
    matchers: [
      { type: 'html', value: 'normalize.css' }
    ]
  },
  {
    name: 'Font Awesome',
    matchers: [
      { type: 'html', value: 'font-awesome' }
    ]
  },
  {
    name: 'Google Fonts',
    matchers: [
      { type: 'html', value: 'googleapis.com/css?family=' },
      { type: 'html', value: 'typekit.net' }
    ]
  },
  {
    name: 'SVG',
    matchers: [
      { type: 'html', value: '<svg' }
    ]
  },
  {
    name: 'Canvas',
    matchers: [
      { type: 'html', value: '<canvas' }
    ]
  },
  {
    name: 'AOS',
    matchers: [
      { type: 'html', value: 'aos.css' }
    ]
  },
  {
    name: 'DaisyUI',
    matchers: [
      { type: 'html', value: 'daisyui.full.css' }
    ]
  },
  {
    name: 'CDNJS',
    matchers: [
      { type: 'html', value: 'cdnjs.com' }
    ]
  },
  {
    name: 'JSDelivr',
    matchers: [
      { type: 'html', value: 'jsdelivr.net' }
    ]
  },
  {
    name: 'UNPKG',
    matchers: [
      { type: 'html', value: 'unpkg.com' }
    ]
  },
  {
    name: 'Underscore.js',
    matchers: [
      { type: 'window', prop: '_' }
    ]
  },
  {
    name: 'Lodash',
    matchers: [
      { type: 'window', prop: 'lodash' }
    ]
  },
  {
    name: 'Plyr',
    matchers: [
      { type: 'html', value: 'plyr.js' }
    ]
  },
  {
    name: 'Anime.js',
    matchers: [
      { type: 'html', value: 'anime.min.js' }
    ]
  },
  {
    name: 'Swiper.js',
    matchers: [
      { type: 'html', value: 'swiper-bundle.min.js' }
    ]
  },
  {
    name: 'FullCalendar',
    matchers: [
      { type: 'html', value: 'fullcalendar.min.js' }
    ]
  },
  {
    name: 'CKEditor',
    matchers: [
      { type: 'html', value: 'ckeditor.js' }
    ]
  },
  {
    name: 'TinyMCE',
    matchers: [
      { type: 'html', value: 'tinymce.min.js' }
    ]
  },
  {
    name: 'Quill.js',
    matchers: [
      { type: 'html', value: 'quill.min.js' }
    ]
  },
  {
    name: 'Monaco Editor',
    matchers: [
      { type: 'html', value: 'monaco-editor' }
    ]
  },
  {
    name: 'Puppeteer',
    matchers: [
      { type: 'html', value: 'puppeteer-browser.js' }
    ]
  },
  {
    name: 'Playwright',
    matchers: [
      { type: 'html', value: 'playwright.js' }
    ]
  },
  {
    name: 'WebRTC',
    matchers: [
      { type: 'html', value: 'adapter.js' }
    ]
  },
  {
    name: 'PouchDB',
    matchers: [
      { type: 'html', value: 'pouchdb.min.js' }
    ]
  },
  {
    name: 'LocalForage',
    matchers: [
      { type: 'html', value: 'localforage.min.js' }
    ]
  },
  {
    name: 'Draft.js',
    matchers: [
      { type: 'html', value: 'draft.js' }
    ]
  },
  {
    name: 'Slate.js',
    matchers: [
      { type: 'html', value: 'slate.js' }
    ]
  },
  {
    name: 'Motion-One',
    matchers: [
      { type: 'html', value: 'motion-one.min.js' }
    ]
  },
  {
    name: 'Popmotion',
    matchers: [
      { type: 'html', value: 'popmotion.esm.js' }
    ]
  },
  {
    name: 'Tippy.js',
    matchers: [
      { type: 'html', value: 'tippy.js' }
    ]
  },
  {
    name: 'Popper.js',
    matchers: [
      { type: 'html', value: 'popper.min.js' }
    ]
  },
  {
    name: 'Clipboard.js',
    matchers: [
      { type: 'html', value: 'clipboard.min.js' }
    ]
  },
  {
    name: 'Select2',
    matchers: [
      { type: 'html', value: 'select2.min.js' }
    ]
  },
  {
    name: 'Chosen.js',
    matchers: [
      { type: 'html', value: 'chosen.jquery.min.js' }
    ]
  },
  {
    name: 'Gatsby',
    matchers: [
      { type: 'html', value: '__gatsby' }
    ]
  },
  {
    name: 'Storybook',
    matchers: [
      { type: 'html', value: 'storybook' }
    ]
  },
  {
    name: 'Cypress',
    matchers: [
      { type: 'html', value: 'cypress' }
    ]
  },
  {
    name: 'Jest',
    matchers: [
      { type: 'html', value: 'jest' }
    ]
  },
  {
    name: 'Webpack',
    matchers: [
      { type: 'html', value: 'webpack' }
    ]
  },
  {
    name: 'Vite',
    matchers: [
      { type: 'html', value: 'vite' }
    ]
  },
  {
    name: 'Rollup',
    matchers: [
      { type: 'html', value: 'rollup' }
    ]
  },
  {
    name: 'Parcel',
    matchers: [
      { type: 'html', value: 'parcel' }
    ]
  },
  {
    name: 'Babel',
    matchers: [
      { type: 'html', value: 'babel' }
    ]
  },
  {
    name: 'TypeScript',
    matchers: [
      { type: 'html', value: 'typescript' }
    ]
  },
  {
    name: 'CoffeeScript',
    matchers: [
      { type: 'html', value: 'coffeescript' }
    ]
  },
  {
    name: 'Elm',
    matchers: [
      { type: 'html', value: 'elm' }
    ]
  },
  {
    name: 'ReScript',
    matchers: [
      { type: 'html', value: 'rescript' }
    ]
  },
  {
    name: 'PureScript',
    matchers: [
      { type: 'html', value: 'purescript' }
    ]
  },
  {
    name: 'Flow',
    matchers: [
      { type: 'html', value: 'flow' }
    ]
  },
  {
    name: 'Google Ads',
    matchers: [
      { type: 'html', value: 'googleadservices.com' }
    ]
  },
  {
    name: 'LinkedIn Insight Tag',
    matchers: [
      { type: 'html', value: 'ads.linkedin.com' }
    ]
  },
  {
    name: 'Twitter Pixel',
    matchers: [
      { type: 'html', value: 'analytics.twitter.com' }
    ]
  },
  {
    name: 'TikTok Pixel',
    matchers: [
      { type: 'html', value: 'analytics.tiktok.com' }
    ]
  },
  {
    name: 'Bing UET',
    matchers: [
      { type: 'html', value: 'bat.bing.com' }
    ]
  },
  {
    name: 'Heap Analytics',
    matchers: [
      { type: 'html', value: 'heapanalytics.com' }
    ]
  },
  {
    name: 'Zendesk Chat',
    matchers: [
      { type: 'html', value: 'zopim.com' }
    ]
  },
  {
    name: 'LiveChat',
    matchers: [
      { type: 'html', value: 'livechatinc.com' }
    ]
  },
  {
    name: 'Freshdesk',
    matchers: [
      { type: 'html', value: 'freshworks.com' }
    ]
  },
  {
    name: 'Salesforce',
    matchers: [
      { type: 'html', value: 'salesforce.com' }
    ]
  },
  {
    name: 'Marketo',
    matchers: [
      { type: 'html', value: 'marketo.net' }
    ]
  },
  {
    name: 'Pardot',
    matchers: [
      { type: 'html', value: 'pardot.com' }
    ]
  },
  {
    name: 'AB Tasty',
    matchers: [
      { type: 'html', value: 'abtasty.com' }
    ]
  },
  {
    name: 'Convert.com',
    matchers: [
      { type: 'html', value: 'convert.com' }
    ]
  },
  {
    name: 'Typeform',
    matchers: [
      { type: 'html', value: 'typeform.com' }
    ]
  },
  {
    name: 'Mailchimp',
    matchers: [
      { type: 'html', value: 'mailchimp.com' }
    ]
  },
  {
    name: 'Postmark',
    matchers: [
      { type: 'html', value: 'postmark.com' }
    ]
  },
  {
    name: 'AdRoll',
    matchers: [
      { type: 'html', value: 'adroll.com' }
    ]
  },
  {
    name: 'Doubleclick',
    matchers: [
      { type: 'html', value: 'doubleclick.net' }
    ]
  },
  {
    name: 'Google Optimize',
    matchers: [
      { type: 'html', value: 'googleoptimize.com' }
    ]
  },
  {
    name: 'Redis',
    matchers: [
      { type: 'html', value: 'redis.io' }
    ]
  },
  {
    name: 'CockroachDB',
    matchers: [
      { type: 'html', value: 'cockroachlabs.com' }
    ]
  },
  {
    name: 'Neo4j',
    matchers: [
      { type: 'html', value: 'neo4j.com' }
    ]
  },
  {
    name: 'Couchbase',
    matchers: [
      { type: 'html', value: 'couchbase.com' }
    ]
  },
  {
    name: 'DynamoDB',
    matchers: [
      { type: 'html', value: 'dynamodb' }
    ]
  },
  {
    name: 'Oracle Database',
    matchers: [
      { type: 'html', value: 'oracle.com' }
    ]
  },
  {
    name: 'Cloud Firestore',
    matchers: [
      { type: 'html', value: 'firestore' }
    ]
  },
  {
    name: 'PlanetScale',
    matchers: [
      { type: 'html', value: 'planetscale.com' }
    ]
  },
  {
    name: 'tRPC',
    matchers: [
      { type: 'html', value: 'trpc.io' }
    ]
  },
  {
    name: 'Apollo Server',
    matchers: [
      { type: 'html', value: 'apollo-server' }
    ]
  },
  {
    name: 'Express-GraphQL',
    matchers: [
      { type: 'html', value: 'express-graphql' }
    ]
  },
  {
    name: 'FastAPI',
    matchers: [
      { type: 'html', value: 'fastapi' }
    ]
  },
  {
    name: 'Flask',
    matchers: [
      { type: 'html', value: 'jinja2' }
    ]
  },
  {
    name: 'Symfony',
    matchers: [
      { type: 'html', value: 'symfony' }
    ]
  },
  {
    name: 'CodeIgniter',
    matchers: [
      { type: 'html', value: 'codeigniter' }
    ]
  },
  {
    name: 'Yii Framework',
    matchers: [
      { type: 'html', value: 'yii.js' }
    ]
  },
  {
    name: 'Spring',
    matchers: [
      { type: 'html', value: 'spring' }
    ]
  },
  {
    name: 'Sinatra',
    matchers: [
      { type: 'html', value: 'sinatra' }
    ]
  },
  {
    name: 'Express.js',
    matchers: [
      { type: 'html', value: 'expressjs' }
    ]
  },
  {
    name: 'Koa',
    matchers: [
      { type: 'html', value: 'koajs' }
    ]
  },
  {
    name: 'Hapi',
    matchers: [
      { type: 'html', value: 'hapijs' }
    ]
  },
  {
    name: 'Fastify',
    matchers: [
      { type: 'html', value: 'fastify' }
    ]
  },
  {
    name: 'Gin',
    matchers: [
      { type: 'html', value: 'gin-gonic' }
    ]
  },
  {
    name: 'Echo Framework',
    matchers: [
      { type: 'html', value: 'echo' }
    ]
  },
  {
    name: 'Beego',
    matchers: [
      { type: 'html', value: 'beego' }
    ]
  },
  {
    name: 'Gorilla',
    matchers: [
      { type: 'html', value: 'gorilla' }
    ]
  },
  {
    name: 'Actix',
    matchers: [
      { type: 'html', value: 'actix' }
    ]
  },
  {
    name: 'Rocket',
    matchers: [
      { type: 'html', value: 'rocket' }
    ]
  },
  {
    name: 'Warp',
    matchers: [
      { type: 'html', value: 'warp' }
    ]
  },
  {
    name: 'Tide',
    matchers: [
      { type: 'html', value: 'tide' }
    ]
  },
  {
    name: 'Iron',
    matchers: [
      { type: 'html', value: 'iron' }
    ]
  },
  {
    name: 'Nickel',
    matchers: [
      { type: 'html', value: 'nickel' }
    ]
  },
  {
    name: 'Handlebars',
    matchers: [
      { type: 'html', value: 'handlebars' }
    ]
  },
  {
    name: 'Pug',
    matchers: [
      { type: 'html', value: 'pug' }
    ]
  },
  {
    name: 'EJS',
    matchers: [
      { type: 'html', value: 'ejs' }
    ]
  },
  {
    name: 'Mustache',
    matchers: [
      { type: 'html', value: 'mustache' }
    ]
  },
  {
    name: 'Blade',
    matchers: [
      { type: 'html', value: 'blade' }
    ]
  },
  {
    name: 'Twig',
    matchers: [
      { type: 'html', value: 'twig' }
    ]
  },
  {
    name: 'Velocity',
    matchers: [
      { type: 'html', value: 'velocity' }
    ]
  },
  {
    name: 'FreeMarker',
    matchers: [
      { type: 'html', value: 'freemarker' }
    ]
  },
  {
    name: 'Haml',
    matchers: [
      { type: 'html', value: 'haml' }
    ]
  },
  {
    name: 'Slim',
    matchers: [
      { type: 'html', value: 'slim' }
    ]
  },
  {
    name: 'Erb',
    matchers: [
      { type: 'html', value: 'erb' }
    ]
  },
  {
    name: 'Smarty',
    matchers: [
      { type: 'html', value: 'smarty' }
    ]
  },
  {
    name: 'Broccoli',
    matchers: [
      { type: 'html', value: 'broccoli' }
    ]
  },
  {
    name: 'Gulp',
    matchers: [
      { type: 'html', value: 'gulpjs' }
    ]
  },
  {
    name: 'Grunt',
    matchers: [
      { type: 'html', value: 'gruntjs' }
    ]
  },
  {
    name: 'Make',
    matchers: [
      { type: 'html', value: 'makefile' }
    ]
  },
  {
    name: 'Rake',
    matchers: [
      { type: 'html', value: 'rakefile' }
    ]
  },
  {
    name: 'Gradle',
    matchers: [
      { type: 'html', value: 'gradle' }
    ]
  },
  {
    name: 'Maven',
    matchers: [
      { type: 'html', value: 'maven' }
    ]
  },
  {
    name: 'Ant',
    matchers: [
      { type: 'html', value: 'apache-ant' }
    ]
  },
  {
    name: 'NuGet',
    matchers: [
      { type: 'html', value: 'nuget' }
    ]
  },
  {
    name: 'Composer',
    matchers: [
      { type: 'html', value: 'composer' }
    ]
  },
  {
    name: 'Pip',
    matchers: [
      { type: 'html', value: 'pip' }
    ]
  },
  {
    name: 'NPM',
    matchers: [
      { type: 'html', value: 'npmjs' }
    ]
  },
  {
    name: 'Yarn',
    matchers: [
      { type: 'html', value: 'yarnpkg' }
    ]
  },
  {
    name: 'PNPM',
    matchers: [
      { type: 'html', value: 'pnpm' }
    ]
  },
  {
    name: 'Bun',
    matchers: [
      { type: 'html', value: 'bunjs' }
    ]
  },
  {
    name: 'Deno',
    matchers: [
      { type: 'html', value: 'deno' }
    ]
  },
  {
    name: 'Go',
    matchers: [
      { type: 'html', value: 'golang' }
    ]
  },
  {
    name: 'Rust',
    matchers: [
      { type: 'html', value: 'rust-lang' }
    ]
  },
  {
    name: 'Python',
    matchers: [
      { type: 'html', value: 'python.org' }
    ]
  },
  {
    name: 'Java',
    matchers: [
      { type: 'html', value: 'java.sun' }
    ]
  },
  {
    name: 'C#',
    matchers: [
      { type: 'html', value: 'csharp' }
    ]
  },
  {
    name: 'C++',
    matchers: [
      { type: 'html', value: 'cplusplus' }
    ]
  },
  {
    name: 'PHP',
    matchers: [
      { type: 'html', value: 'php.net' }
    ]
  },
  {
    name: 'Ruby',
    matchers: [
      { type: 'html', value: 'ruby-lang' }
    ]
  },
  {
    name: 'Swift',
    matchers: [
      { type: 'html', value: 'swift' }
    ]
  },
  {
    name: 'Kotlin',
    matchers: [
      { type: 'html', value: 'kotlinlang' }
    ]
  },
  {
    name: 'Scala',
    matchers: [
      { type: 'html', value: 'scala-lang' }
    ]
  },
  {
    name: 'Clojure',
    matchers: [
      { type: 'html', value: 'clojure' }
    ]
  },
  {
    name: 'Erlang',
    matchers: [
      { type: 'html', value: 'erlang' }
    ]
  },
  {
    name: 'Elixir',
    matchers: [
      { type: 'html', value: 'elixir-lang' }
    ]
  },
  {
    name: 'Haskell',
    matchers: [
      { type: 'html', value: 'haskell' }
    ]
  },
  {
    name: 'Lisp',
    matchers: [
      { type: 'html', value: 'lisp' }
    ]
  },
  {
    name: 'Scheme',
    matchers: [
      { type: 'html', value: 'scheme' }
    ]
  },
  {
    name: 'Perl',
    matchers: [
      { type: 'html', value: 'perl.org' }
    ]
  },
  {
    name: 'Lua',
    matchers: [
      { type: 'html', value: 'lua.org' }
    ]
  },
  {
    name: 'Groovy',
    matchers: [
      { type: 'html', value: 'groovy-lang' }
    ]
  },
  {
    name: 'Bash',
    matchers: [
      { type: 'html', value: 'gnu.org/software/bash' }
    ]
  },
  {
    name: 'PowerShell',
    matchers: [
      { type: 'html', value: 'powershell' }
    ]
  },
  {
    name: 'Matlab',
    matchers: [
      { type: 'html', value: 'mathworks' }
    ]
  },
  {
    name: 'R Language',
    matchers: [
      { type: 'html', value: 'r-project' }
    ]
  },
  {
    name: 'Julia',
    matchers: [
      { type: 'html', value: 'julialang' }
    ]
  },
  {
    name: 'Octave',
    matchers: [
      { type: 'html', value: 'gnu.org/software/octave' }
    ]
  },
  {
    name: 'SAS',
    matchers: [
      { type: 'html', value: 'sas.com' }
    ]
  },
  {
    name: 'SPSS',
    matchers: [
      { type: 'html', value: 'ibm.com/products/spss' }
    ]
  },
  {
    name: 'Stata',
    matchers: [
      { type: 'html', value: 'stata.com' }
    ]
  },
  {
    name: 'OpenGL',
    matchers: [
      { type: 'html', value: 'opengl.org' }
    ]
  },
  {
    name: 'WebGL',
    matchers: [
      { type: 'html', value: 'webgl' }
    ]
  },
  {
    name: 'DirectX',
    matchers: [
      { type: 'html', value: 'microsoft.com/directx' }
    ]
  },
  {
    name: 'Vulkan',
    matchers: [
      { type: 'html', value: 'vulkan.org' }
    ]
  },
  {
    name: 'Metal',
    matchers: [
      { type: 'html', value: 'apple.com/metal' }
    ]
  },
  {
    name: 'Unity',
    matchers: [
      { type: 'html', value: 'unity.com' }
    ]
  },
  {
    name: 'Unreal Engine',
    matchers: [
      { type: 'html', value: 'unrealengine.com' }
    ]
  },
  {
    name: 'Godot',
    matchers: [
      { type: 'html', value: 'godotengine.org' }
    ]
  },
  {
    name: 'Blender',
    matchers: [
      { type: 'html', value: 'blender.org' }
    ]
  },
  {
    name: 'Jinja',
    matchers: [
      { type: 'html', value: 'jinja.palletsprojects.com' }
    ]
  },
  {
    name: 'Mako',
    matchers: [
      { type: 'html', value: 'makotemplates.org' }
    ]
  },
  {
    name: 'Cheetah',
    matchers: [
      { type: 'html', value: 'cheetahtemplate.org' }
    ]
  },
  {
    name: 'Velocity Template',
    matchers: [
      { type: 'html', value: 'velocity.apache.org' }
    ]
  },
  {
    name: 'Liquid',
    matchers: [
      { type: 'html', value: 'shopify.github.io/liquid' }
    ]
  },
  {
    name: 'Nunjucks',
    matchers: [
      { type: 'html', value: 'mozilla.github.io/nunjucks' }
    ]
  },
  {
    name: 'ETA',
    matchers: [
      { type: 'html', value: 'eta.js' }
    ]
  },
  {
    name: 'Squirrelly',
    matchers: [
      { type: 'html', value: 'squirrelly.js' }
    ]
  },
  {
    name: 'DoT.js',
    matchers: [
      { type: 'html', value: 'dotjs' }
    ]
  },
  {
    name: 'HTMX',
    matchers: [
      { type: 'html', value: 'htmx.org' }
    ]
  },
  {
    name: 'Turbo',
    matchers: [
      { type: 'html', value: 'turbo.hotwired.dev' }
    ]
  },
  {
    name: 'PJAX',
    matchers: [
      { type: 'html', value: 'pjax' }
    ]
  },
  {
    name: 'Barba.js',
    matchers: [
      { type: 'html', value: 'barba.js' }
    ]
  },
  {
    name: 'Smoothstate.js',
    matchers: [
      { type: 'html', value: 'smoothstate.js' }
    ]
  },
  {
    name: 'Shopify Plus',
    matchers: [
      { type: 'html', value: 'shopify-plus' }
    ]
  },
  {
    name: 'Saleor',
    matchers: [
      { type: 'html', value: 'saleor.io' }
    ]
  },
  {
    name: 'Medusa',
    matchers: [
      { type: 'html', value: 'medusajs.com' }
    ]
  },
  {
    name: 'Commerce Layer',
    matchers: [
      { type: 'html', value: 'commercelayer.io' }
    ]
  },
  {
    name: 'Shopware Cloud',
    matchers: [
      { type: 'html', value: 'shopware.cloud' }
    ]
  }
];

function detectTechnologies() {
  const html = document.documentElement.outerHTML.toLowerCase();
  const detected = [];

  for (const tech of techSignatures) {
    for (const matcher of tech.matchers) {
      let found = false;
      switch (matcher.type) {
        case 'meta':
          if (document.querySelector(matcher.selector)) found = true;
          break;
        case 'html':
          if (html.includes(matcher.value.toLowerCase())) found = true;
          break;
        case 'window':
          if (window[matcher.prop] !== undefined) found = true;
          break;
        // Extend with more matcher types as needed
      }
      if (found) {
        detected.push(tech.name);
        break;
      }
    }
  }
  return [...new Set(detected)].sort();
}

// Export for use in content.js
window.detectTechnologies = detectTechnologies;
