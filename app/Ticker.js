import Link from 'next/link';
import { listarArtigos } from '@/lib/artigos';

// Faixa "No radar": manchetes mais recentes. Só aparece com 3 matérias ou mais,
// para não ficar repetindo a mesma manchete.
export default async function Ticker() {
  const { artigos } = await listarArtigos({ limite: 6 });
  if (artigos.length < 3) return null;

  const grupo = (oculto) => (
    <div className="faixa-grupo" aria-hidden={oculto || undefined}>
      {artigos.map((a) => (
        <Link key={a.id} href={`/artigo/${a.id}`} tabIndex={oculto ? -1 : undefined}>
          <b>{a.categoria || 'Radar'}</b> {a.titulo}
        </Link>
      ))}
    </div>
  );

  return (
    <div className="faixa">
      <span className="faixa-rotulo">No radar</span>
      <div className="faixa-janela">
        <div className="faixa-trilha">
          {grupo(false)}
          {grupo(true)}
        </div>
      </div>
    </div>
  );
}
