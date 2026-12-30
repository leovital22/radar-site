import Link from 'next/link';
import { notFound } from 'next/navigation';
import Anuncio, { Patrocinio } from '../../Anuncio';
import ChamadaVortex from '../../ChamadaVortex';
import Materia from '../../Materia';
import { SITE_URL, buscarArtigo, dataLonga, foto, listarArtigos, minutosDeLeitura } from '@/lib/artigos';
import { extrairSecoes, renderMarkdown } from '@/lib/markdown';

// Coloca o anúncio "Meio do artigo" depois do 2º parágrafo (ou no fim, se o texto for curto).
function comAnuncioNoMeio(blocos) {
  const lista = Array.isArray(blocos) ? [...blocos] : [];
  let paragrafos = 0;
  let pos = lista.length;
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] && lista[i].type === 'p') {
      paragrafos++;
      if (paragrafos === 2) { pos = i + 1; break; }
    }
  }
  lista.splice(pos, 0, <Anuncio key="anuncio-meio" posicao="artigo-meio" />);
  return lista;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const artigo = await buscarArtigo(id);
  if (!artigo) return { title: 'Matéria não encontrada' };
  const url = `/artigo/${artigo.id}`;
  const imagens = artigo.imagem_url ? [foto(artigo.imagem_url, [1200]).src] : undefined;
  return {
    title: artigo.titulo,
    description: artigo.resumo || undefined,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      siteName: 'Radar',
      locale: 'pt_BR',
      url,
      title: artigo.titulo,
      description: artigo.resumo || undefined,
      publishedTime: artigo.created_at,
      section: artigo.categoria || undefined,
      images: imagens,
    },
    twitter: { card: 'summary_large_image', title: artigo.titulo, description: artigo.resumo || undefined, images: imagens },
  };
}

export default async function ArtigoPage({ params }) {
  const { id } = await params;
  const artigo = await buscarArtigo(id);
  if (!artigo) notFound();

  const { artigos } = await listarArtigos({ limite: 4 });
  const outras = artigos.filter((a) => a.id !== artigo.id).slice(0, 3);
  const secoes = extrairSecoes(artigo.conteudo);
  const url = `${SITE_URL}/artigo/${artigo.id}`;
  const img = foto(artigo.imagem_url, [640, 1200, 1600]);

  const dados = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: artigo.titulo,
    description: artigo.resumo || undefined,
    image: artigo.imagem_url ? [artigo.imagem_url] : undefined,
    datePublished: artigo.created_at,
    articleSection: artigo.categoria || undefined,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'Radar', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Vortex Ads' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, '\\u003c') }}
      />
      <article className="largura artigo">
        <header className="artigo-cabeca">
          <h1>{artigo.titulo}</h1>
          {artigo.resumo && <p className="artigo-resumo">{artigo.resumo}</p>}
          <Patrocinio categoria={artigo.categoria} />
          <div className="artigo-dados">
            <p className="meta">
              {artigo.categoria && (
                <Link className="editoria" href={`/artigos?categoria=${encodeURIComponent(artigo.categoria)}`}>
                  {artigo.categoria}
                </Link>
              )}
              <time dateTime={artigo.created_at}>{dataLonga(artigo.created_at)}</time>
              <span>{minutosDeLeitura(artigo.conteudo)} min de leitura</span>
            </p>
            <a
              className="botao botao-linha"
              href={`https://wa.me/?text=${encodeURIComponent(`${artigo.titulo} ${url}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enviar no WhatsApp
            </a>
          </div>
        </header>

        {img && (
          <figure className="artigo-capa">
            <img {...img} sizes="(max-width: 1240px) 92vw, 1200px" alt="" fetchPriority="high" />
            {artigo.imagem_autor && (
              <figcaption>
                Foto:{' '}
                {artigo.imagem_autor_link ? (
                  <a href={artigo.imagem_autor_link} target="_blank" rel="noopener noreferrer">{artigo.imagem_autor}</a>
                ) : (
                  artigo.imagem_autor
                )}{' '}
                /{' '}
                <a href="https://unsplash.com/?utm_source=radar_blog&utm_medium=referral" target="_blank" rel="noopener noreferrer">
                  Unsplash
                </a>
              </figcaption>
            )}
          </figure>
        )}

        <div className="artigo-grade">
          <div className="artigo-lado"><div className="artigo-lado-fixo">
            {secoes.length > 1 && (
              <nav className="indice" aria-labelledby="indice-titulo">
                <h2 id="indice-titulo">Nesta matéria</h2>
                <ul>
                  {secoes.map((s) => (
                    <li key={s.id}><a href={`#${s.id}`}>{s.titulo}</a></li>
                  ))}
                </ul>
              </nav>
            )}
            <Anuncio posicao="artigo-lateral" soVendido />
          </div></div>
          <div className="artigo-corpo">
            {comAnuncioNoMeio(renderMarkdown(artigo.conteudo))}
            {artigo.link_video && (
              <a className="botao" href={artigo.link_video} target="_blank" rel="noopener noreferrer">
                Assistir no O Briefing
              </a>
            )}
            <Anuncio posicao="artigo-fim" />
          </div>
        </div>
      </article>

      <ChamadaVortex origem="materia" />

      {outras.length > 0 && (
        <section className="largura bloco">
          <div className="cabeca-bloco">
            <h2 className="titulo-bloco">Leia também</h2>
            <Link className="ver-todas" href="/artigos">Ver todas</Link>
          </div>
          <div className="lista">
            {outras.map((a) => <Materia key={a.id} artigo={a} />)}
          </div>
        </section>
      )}
    </>
  );
}
