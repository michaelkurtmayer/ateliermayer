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
  // The four projects folded into Recherche on 11 Dec (his words: "just 4 projects, the 3
  // buildings, and then like a research project"): their old addresses forward to it.
  redirects: {
    '/fr/work/amenagement-de-routhierville/': '/fr/work/recherche/',
    '/fr/work/infrastructure-touristique-au-quebec/': '/fr/work/recherche/',
    '/fr/work/infrastructure-energetique-au-quebec/': '/fr/work/recherche/',
    '/fr/work/vallee-de-la-matapedia/': '/fr/work/recherche/',
    '/en/work/amenagement-de-routhierville/': '/en/work/recherche/',
    '/en/work/infrastructure-touristique-au-quebec/': '/en/work/recherche/',
    '/en/work/infrastructure-energetique-au-quebec/': '/en/work/recherche/',
    '/en/work/vallee-de-la-matapedia/': '/en/work/recherche/',
    '/de/work/amenagement-de-routhierville/': '/de/work/recherche/',
    '/de/work/infrastructure-touristique-au-quebec/': '/de/work/recherche/',
    '/de/work/infrastructure-energetique-au-quebec/': '/de/work/recherche/',
    '/de/work/vallee-de-la-matapedia/': '/de/work/recherche/',
  },
});
