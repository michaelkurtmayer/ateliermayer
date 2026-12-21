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
  // The research project Infrastructure au Québec (11-18 Dec; it took in Aménagement de Routhierville,
  // Infrastructure touristique au Québec, Infrastructure énergétique au Québec and Vallée de la
  // Matapédia on 11 Dec) was taken off on 18 Dec, his words: "remove the research project and just keep
  // the three buildings". Its page and images are in git up to 05590d1. Its address and the four older
  // ones forward to the list of projects.
  // The project pages were taken off on 21 Dec (his "Remove them": the Work page shows each
  // project whole); their addresses open the Work page at the project.
  redirects: {
    '/fr/work/gare-de-routhierville/': '/fr/work/#gare-de-routhierville',
    '/fr/work/auberge-de-la-matapedia/': '/fr/work/#auberge-de-la-matapedia',
    '/fr/work/musee-de-la-foresterie/': '/fr/work/#musee-de-la-foresterie',
    '/en/work/gare-de-routhierville/': '/en/work/#gare-de-routhierville',
    '/en/work/auberge-de-la-matapedia/': '/en/work/#auberge-de-la-matapedia',
    '/en/work/musee-de-la-foresterie/': '/en/work/#musee-de-la-foresterie',
    '/de/work/gare-de-routhierville/': '/de/work/#gare-de-routhierville',
    '/de/work/auberge-de-la-matapedia/': '/de/work/#auberge-de-la-matapedia',
    '/de/work/musee-de-la-foresterie/': '/de/work/#musee-de-la-foresterie',
    '/fr/work/amenagement-de-routhierville/': '/fr/work/',
    '/fr/work/infrastructure-touristique-au-quebec/': '/fr/work/',
    '/fr/work/infrastructure-energetique-au-quebec/': '/fr/work/',
    '/fr/work/vallee-de-la-matapedia/': '/fr/work/',
    '/fr/work/infrastructure-au-quebec/': '/fr/work/',
    '/en/work/amenagement-de-routhierville/': '/en/work/',
    '/en/work/infrastructure-touristique-au-quebec/': '/en/work/',
    '/en/work/infrastructure-energetique-au-quebec/': '/en/work/',
    '/en/work/vallee-de-la-matapedia/': '/en/work/',
    '/en/work/infrastructure-au-quebec/': '/en/work/',
    '/de/work/amenagement-de-routhierville/': '/de/work/',
    '/de/work/infrastructure-touristique-au-quebec/': '/de/work/',
    '/de/work/infrastructure-energetique-au-quebec/': '/de/work/',
    '/de/work/vallee-de-la-matapedia/': '/de/work/',
    '/de/work/infrastructure-au-quebec/': '/de/work/',
  },
});
