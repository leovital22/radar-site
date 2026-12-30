import { cache } from 'react';
import { supabase } from './supabaseClient';

export const CATEGORIAS = ['Mercado', 'Estratégia', 'Casos', 'Ferramentas'];

// Endereço oficial do site. Quando o domínio próprio entrar no ar,
// basta definir NEXT_PUBLIC_SITE_URL na Vercel.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://radar-site-blue.vercel.app').replace(/\/$/, '');

export const LINK_ANUNCIAR = `https://wa.me/5599984980343?text=${encodeURIComponent('Olá! Quero anunciar no Radar.')}`;

// Página de vendas da Vortex. A origem mostra de qual ponto do blog veio o clique.
export const linkVortex = (origem) =>
  `https://vortex-ads.netlify.app/?utm_source=radar&utm_medium=blog&utm_campaign=${origem}`;

const CAMPOS_LISTA =
  'id, titulo, categoria, resumo, link_video, imagem_url, created_at';

export async function listarArtigos({ categoria, limite } = {}) {
  let query = supabase
    .from('artigos')
    .select(CAMPOS_LISTA)
    .eq('status', 'Publicado')
    .order('created_at', { ascending: false });
  if (categoria) query = query.eq('categoria', categoria);
  if (limite) query = query.limit(limite);
  const { data, error } = await query;
  if (error) console.error('Radar: falha ao listar artigos:', error.message);
  return { artigos: data || [], falhou: Boolean(error) };
}

// cache(): a página e os metadados pedem o mesmo artigo, mas só uma busca é feita.
export const buscarArtigo = cache(async (id) => {
  if (!/^\d+$/.test(String(id))) return null;
  const { data, error } = await supabase
    .from('artigos')
    .select('*')
    .eq('id', id)
    .eq('status', 'Publicado')
    .maybeSingle();
  // Falha do banco não é "matéria inexistente": deixa a página de erro aparecer.
  if (error) throw new Error(`Falha ao buscar o artigo: ${error.message}`);
  return data;
});

export function dataCurta(valor) {
  if (!valor) return '';
  return new Date(valor)
    .toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', timeZone: 'America/Fortaleza' })
    .replace('.', '');
}

export function dataLonga(valor) {
  if (!valor) return '';
  return new Date(valor).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Fortaleza',
  });
}

export function minutosDeLeitura(texto) {
  const palavras = String(texto || '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}

// As fotos vêm do Unsplash, que entrega o tamanho pedido no parâmetro "w".
export function foto(url, larguras) {
  if (!url) return null;
  if (!/^https:\/\/images\.unsplash\.com\//.test(url)) return { src: url };
  const comLargura = (w) => {
    const u = new URL(url);
    u.searchParams.set('w', String(w));
    return u.toString();
  };
  return {
    src: comLargura(larguras[larguras.length - 1]),
    srcSet: larguras.map((w) => `${comLargura(w)} ${w}w`).join(', '),
  };
}
