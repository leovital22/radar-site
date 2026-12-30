import Link from 'next/link';
import { dataCurta, foto } from '@/lib/artigos';

// Uma matéria em lista: foto, editoria, título, resumo e data.
export default function Materia({ artigo, grande = false, nivel: Titulo = 'h3' }) {
  const img = foto(artigo.imagem_url, [400, 800, 1200]);
  return (
    <article className={`materia${grande ? ' materia-grande' : ''}${img ? '' : ' materia-sem-foto'}`}>
      {img && (
        <img
          className="materia-foto"
          {...img}
          sizes={grande ? '(max-width: 760px) 92vw, 780px' : '(max-width: 760px) 34vw, 260px'}
          alt=""
          loading="lazy"
        />
      )}
      <div className="materia-texto">
        <Titulo className="materia-titulo">
          <Link href={`/artigo/${artigo.id}`}>{artigo.titulo}</Link>
        </Titulo>
        {artigo.resumo && <p className="materia-resumo">{artigo.resumo}</p>}
        <p className="meta">
          <span className="editoria">{artigo.categoria}</span>
          <time dateTime={artigo.created_at}>{dataCurta(artigo.created_at)}</time>
          {artigo.link_video && <span>Também em vídeo</span>}
        </p>
      </div>
    </article>
  );
}
