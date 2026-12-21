import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

/** All projects, in the order set by `order:` in each project file. */
export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Projects with a cover or at least one image, and so a page of their own. */
export async function getPublishedProjects() {
  return (await getProjects()).filter((p) => slidesOf(p, 'en').length > 0);
}

/** A project's images in slideshow order: the cover (if any), then the images.
 *  Each has its caption (a simple name) and scale, shown beside it on the project page. */
export function slidesOf(p: CollectionEntry<'projects'>, lang: Lang) {
  const d = p.data;
  const alt = (caption?: string, scale?: string) => (caption ? (scale ? `${caption}, ${scale}` : caption) : d.title);
  return [
    ...(d.cover ? [{ src: d.cover, caption: d.coverCaption?.[lang], alt: alt(d.coverCaption?.[lang]) }] : []),
    ...d.images.map((img) => {
      const scale = typeof img.scale === 'string' ? img.scale : img.scale?.[lang];
      return {
        src: img.src,
        src2x: img.src2x,
        size: img.size,
        pairCaption: img.pairCaption?.[lang],
        text: typeof img.textSlide === 'string' ? img.textSlide : img.textSlide?.[lang],
        // the language the text slide is written in: the page's, or English for a single string
        textLang: typeof img.textSlide === 'string' ? 'en' : lang,
        caption: img.caption?.[lang],
        scale,
        credit: img.credit?.[lang],
        alt: alt(img.caption?.[lang], scale),
      };
    }),
  ];
}

/** The Work page's slides, in order: one image each (slides of text left out), except two upright
 *  drawings marked `size: half` one after the other, which share one slide side by side and so fill
 *  the same box as a landscape image (his ask, 21 Dec: "put the two tower sections side by side so
 *  they fill up the same sort of space as the landscape images"). A pair's caption is the first
 *  one's pairCaption; each image keeps its own caption as its alt text. */
export function reelSlidesOf(p: CollectionEntry<'projects'>, lang: Lang) {
  const all = slidesOf(p, lang).filter((s) => !s.text);
  const slides: { imgs: typeof all; caption?: string; scale?: string; credit?: string }[] = [];
  for (let i = 0; i < all.length; i++) {
    const s = all[i];
    const next = all[i + 1];
    if ('size' in s && s.size === 'half' && next && 'size' in next && next.size === 'half') {
      slides.push({ imgs: [s, next], caption: s.pairCaption ?? s.caption, scale: s.scale, credit: s.credit });
      i++;
    } else {
      slides.push({ imgs: [s], caption: s.caption, scale: 'scale' in s ? s.scale : undefined, credit: 'credit' in s ? s.credit : undefined });
    }
  }
  return slides;
}
