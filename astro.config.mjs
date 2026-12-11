import { defineConfig } from 'astro/config';

// On GitHub, the publishing workflow sets SITE_URL and BASE_PATH from the
// Pages settings: a temporary address (https://<user>.github.io/<repo>/)
// until the custom domain is connected, then https://ateliermayer.ca/.
export default defineConfig({
  site: process.env.SITE_URL || 'https://ateliermayer.ca',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  // The four projects folded into Infrastructure au Québec on 11 Dec (his words: "just 4 projects,
  // the 3 buildings, and then like a research project"; set up as Recherche, renamed the same day):
  // their old addresses forward to it.
  redirects: {
    '/fr/work/amenagement-de-routhierville/': '/fr/work/infrastructure-au-quebec/',
    '/fr/work/infrastructure-touristique-au-quebec/': '/fr/work/infrastructure-au-quebec/',
    '/fr/work/infrastructure-energetique-au-quebec/': '/fr/work/infrastructure-au-quebec/',
    '/fr/work/vallee-de-la-matapedia/': '/fr/work/infrastructure-au-quebec/',
    '/en/work/amenagement-de-routhierville/': '/en/work/infrastructure-au-quebec/',
    '/en/work/infrastructure-touristique-au-quebec/': '/en/work/infrastructure-au-quebec/',
    '/en/work/infrastructure-energetique-au-quebec/': '/en/work/infrastructure-au-quebec/',
    '/en/work/vallee-de-la-matapedia/': '/en/work/infrastructure-au-quebec/',
    '/de/work/amenagement-de-routhierville/': '/de/work/infrastructure-au-quebec/',
    '/de/work/infrastructure-touristique-au-quebec/': '/de/work/infrastructure-au-quebec/',
    '/de/work/infrastructure-energetique-au-quebec/': '/de/work/infrastructure-au-quebec/',
    '/de/work/vallee-de-la-matapedia/': '/de/work/infrastructure-au-quebec/',
  },
});
