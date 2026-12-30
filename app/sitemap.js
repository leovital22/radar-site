import { CATEGORIAS, SITE_URL, listarArtigos } from '@/lib/artigos';

export const revalidate = 3600;

export default async function sitemap() {
  const { artigos } = await listarArtigos();
  return [
    { url: SITE_URL, lastModified: artigos[0]?.created_at, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/artigos`, lastModified: artigos[0]?.created_at, changeFrequency: 'daily', priority: 0.7 },
    ...CATEGORIAS.filter((c) => artigos.some((a) => a.categoria === c)).map((c) => ({
      url: `${SITE_URL}/artigos?categoria=${encodeURIComponent(c)}`,
      changeFrequency: 'weekly',
      priority: 0.5,
    })),
    { url: `${SITE_URL}/anuncie`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/sobre`, changeFrequency: 'yearly', priority: 0.3 },
    ...artigos.map((a) => ({ url: `${SITE_URL}/artigo/${a.id}`, lastModified: a.created_at, priority: 0.9 })),
  ];
}
