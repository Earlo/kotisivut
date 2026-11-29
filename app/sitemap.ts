import { contentDates } from '@/lib/contentDates';
import { proMarkkinatalous } from '@/lib/proMarkkinatalous';
import type { MetadataRoute } from 'next';

const baseUrl = 'https://visapollari.fi';

type RouteEntry = {
  path: string;
  lastModified: string;
};

const routes: RouteEntry[] = [
  { path: '', lastModified: contentDates.home.modified },
  { path: '/blogi', lastModified: contentDates.blog.modified },
  { path: '/blogi/hallitus', lastModified: contentDates.hallitus.modified },
  { path: '/blogi/puolueet', lastModified: contentDates.puolueet.modified },
  { path: '/blogi/stv', lastModified: contentDates.stv.modified },
  { path: '/blogi/vaalirahoitus', lastModified: contentDates.vaalirahoitus.modified },
  { path: '/budjettipeli', lastModified: contentDates.budjettipeli.modified },
  { path: '/vaalikonevastaukset', lastModified: contentDates.vaalikonevastaukset.modified },
  { path: proMarkkinatalous.path, lastModified: contentDates.proMarkkinatalous.modified },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, lastModified }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
  }));
}
