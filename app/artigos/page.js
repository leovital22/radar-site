import { Fragment } from 'react';
import Link from 'next/link';
import Anuncio, { Patrocinio } from '../Anuncio';
import Materia from '../Materia';
import { CATEGORIAS, listarArtigos } from '@/lib/artigos';

function categoriaDe(params) {
  const c = params?.categoria;
  return CATEGORIAS.includes(c) ? c : null;
}

export async function generateMetadata({ searchParams }) {
  const categoria = categoriaDe(await searchParams);
  return {
    title: categoria || 'Todas as matérias',
    description: categoria
      ? `Matérias de ${categoria.toLowerCase()} no Radar, o braço editorial da Vortex Ads.`
      : 'Todas as matérias do Radar sobre marketing e negócios no Brasil.',
    alternates: { canonical: categoria ? `/artigos?categoria=${encodeURIComponent(categoria)}` : '/artigos' },
  };
}

export default async function ArtigosPage({ searchParams }) {
  const ativa = categoriaDe(await searchParams);
  const { artigos, falhou } = await listarArtigos({ categoria: ativa });

  return (
    <div className="largura pagina">
      <h1 className="titulo-pagina">{ativa || 'Todas as matérias'}</h1>
      <Patrocinio categoria={ativa} />

      <nav className="filtros" aria-label="Filtrar por editoria">
        <Link href="/artigos" aria-current={!ativa ? 'page' : undefined}>Todas</Link>
        {CATEGORIAS.map((c) => (
          <Link key={c} href={`/artigos?categoria=${encodeURIComponent(c)}`} aria-current={ativa === c ? 'page' : undefined}>
            {c}
          </Link>
        ))}
      </nav>

      {artigos.length === 0 ? (
        <p className="vazio">
          {falhou
            ? 'Não conseguimos carregar as matérias. Tente de novo em alguns minutos.'
            : 'Ainda não há matérias nesta editoria.'}{' '}
          {ativa && !falhou && <Link href="/artigos">Ver todas as matérias</Link>}
        </p>
      ) : (
        <div className="lista lista-pagina">
          {artigos.map((a, i) => (
            <Fragment key={a.id}>
              <Materia artigo={a} nivel="h2" />
              {i === 3 && artigos.length > 4 && <Anuncio posicao="lista-meio" soVendido />}
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
