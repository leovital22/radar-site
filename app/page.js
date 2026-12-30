import Link from 'next/link';
import Anuncio from './Anuncio';
import ChamadaVortex from './ChamadaVortex';
import Materia from './Materia';
import { buscarArtigo, dataCurta, foto, listarArtigos } from '@/lib/artigos';
import { extrairSecoes } from '@/lib/markdown';

export const revalidate = 60; // re-busca artigos novos a cada 60s

export default async function HomePage() {
  const { artigos, falhou } = await listarArtigos({ limite: 13 });

  if (artigos.length === 0) {
    return (
      <div className="largura aviso">
        <h1>{falhou ? 'Não conseguimos carregar as matérias' : 'A primeira matéria está a caminho'}</h1>
        <p>{falhou ? 'Tente de novo em alguns minutos.' : 'Volte em breve para ler o Radar.'}</p>
      </div>
    );
  }

  const [manchete, ...outras] = artigos;
  const img = foto(manchete.imagem_url, [640, 1000, 1600]);

  // Enquanto há poucas matérias, a home abre a manchete por dentro em vez de repeti-la.
  let secoes = [];
  if (outras.length < 3) {
    const completo = await buscarArtigo(manchete.id);
    secoes = extrairSecoes(completo?.conteudo).slice(0, 4);
  }

  return (
    <>
      <section className={`abertura${img ? '' : ' abertura-sem-foto'}`}>
        <div className="largura abertura-grade">
          <div className="abertura-texto">
            <h1 className={manchete.titulo.length > 70 ? 'titulo-longo' : undefined}>
              <Link href={`/artigo/${manchete.id}`}>{manchete.titulo}</Link>
            </h1>
            {manchete.resumo && <p className="abertura-resumo">{manchete.resumo}</p>}
            <div className="abertura-acao">
              <Link className="botao" href={`/artigo/${manchete.id}`}>Ler a matéria</Link>
              <p className="meta">
                <span className="editoria">{manchete.categoria}</span>
                <time dateTime={manchete.created_at}>{dataCurta(manchete.created_at)}</time>
              </p>
            </div>
          </div>
          <div className="escopo" aria-hidden="true">
            {img && (
              <img {...img} sizes="(max-width: 900px) 90vw, 620px" alt="" fetchPriority="high" />
            )}
            <span className="varredura" />
          </div>
        </div>
      </section>

      {secoes.length > 1 && (
        <section className="largura bloco">
          <h2 className="titulo-bloco">Nesta matéria</h2>
          <ol className="por-dentro">
            {secoes.map((s) => (
              <li key={s.id}>
                <Link href={`/artigo/${manchete.id}#${s.id}`}>
                  <h3>{s.titulo}</h3>
                  <p>{s.frase}</p>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="largura bloco-anuncio">
        <Anuncio posicao="home-topo" />
      </div>

      <ChamadaVortex origem="capa" />

      {outras.length > 0 && (
        <section className="largura bloco">
          <div className="cabeca-bloco">
            <h2 className="titulo-bloco">Últimas matérias</h2>
            <Link className="ver-todas" href="/artigos">Ver todas</Link>
          </div>
          <div className="com-lateral">
            <div className="lista">
              {outras.map((a, i) => (
                <Materia key={a.id} artigo={a} grande={i === 0} />
              ))}
            </div>
            <div className="lateral">
              <Anuncio posicao="home-lateral" />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
