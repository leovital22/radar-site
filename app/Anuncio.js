import { supabase } from '@/lib/supabaseClient';
import { LINK_ANUNCIAR } from '@/lib/artigos';

// Espaços de anúncio do Radar.
// posicao: 'home-topo' | 'home-lateral' | 'artigo-meio' | 'artigo-fim'
//          'artigo-lateral' | 'lista-meio' (só aparecem depois de vendidos)
//          'editoria-mercado' | 'editoria-estrategia' | 'editoria-casos' | 'editoria-ferramentas' (Patrocinio)
// A tabela "anuncios" no Supabase só deixa o site ver anúncios ativos e dentro do período.

const formatos = {
  'home-topo': 'banner',
  'home-lateral': 'vertical',
  'artigo-meio': 'banner',
  'artigo-fim': 'quadrado',
  'artigo-lateral': 'vertical',
  'lista-meio': 'banner',
};

async function buscarAnuncio(posicao) {
  const { data, error } = await supabase
    .from('anuncios')
    .select('anunciante, imagem_url, link')
    .eq('posicao', posicao)
    .order('created_at', { ascending: false })
    .limit(1);
  if (error) console.error('Radar: falha ao buscar anúncio:', error.message);
  return data?.[0] || null;
}

// "Com apoio de [marca]": uma marca por editoria.
export async function Patrocinio({ categoria }) {
  if (!categoria) return null;
  const nome = categoria.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const marca = await buscarAnuncio(`editoria-${nome}`);
  if (!marca) return null;
  const conteudo = (
    <>
      {marca.imagem_url && <img src={marca.imagem_url} alt="" />}
      <strong>{marca.anunciante}</strong>
    </>
  );
  return (
    <aside className="apoio" aria-label="Publicidade">
      <span>Publicidade: {categoria} tem apoio de</span>
      {marca.link ? (
        <a href={marca.link} target="_blank" rel="noopener noreferrer sponsored">{conteudo}</a>
      ) : (
        <span className="apoio-marca">{conteudo}</span>
      )}
    </aside>
  );
}

export default async function Anuncio({ posicao, soVendido = false }) {
  const formato = formatos[posicao] || 'banner';
  const anuncio = await buscarAnuncio(posicao);

  if (anuncio) {
    const imagem = (
      <img src={anuncio.imagem_url} alt={`Anúncio: ${anuncio.anunciante}`} loading="lazy" />
    );
    return (
      <aside className={`ad-slot ad-${formato}`} aria-label="Publicidade">
        <span className="ad-label">Publicidade</span>
        {anuncio.link ? (
          <a href={anuncio.link} target="_blank" rel="noopener noreferrer sponsored">{imagem}</a>
        ) : (
          imagem
        )}
      </aside>
    );
  }

  if (soVendido) return null;

  return (
    <aside className={`ad-slot ad-${formato}`} aria-label="Publicidade">
      <span className="ad-label">Publicidade</span>
      <a
        className="ad-vazio"
        href={LINK_ANUNCIAR}
        target="_blank"
        rel="noopener noreferrer"
      >
        <strong>Anuncie aqui</strong>
        <span className="ad-cta">Quero anunciar</span>
      </a>
    </aside>
  );
}
