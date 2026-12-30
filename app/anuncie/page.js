import { CATEGORIAS, LINK_ANUNCIAR } from '@/lib/artigos';

export const metadata = {
  title: 'Anuncie no Radar',
  description: 'Conheça os espaços de publicidade do Radar, o braço editorial da Vortex Ads.',
  alternates: { canonical: '/anuncie' },
};

const FORMATOS = [
  {
    nome: 'Patrocínio de editoria',
    onde: `Sua marca no topo de uma editoria (${CATEGORIAS.join(', ')}) e em todas as matérias dela. Uma marca por editoria.`,
    arte: 'Logo em fundo transparente',
  },
  {
    nome: 'Faixa na página inicial',
    onde: 'Logo abaixo da matéria principal, em toda a largura da página.',
    arte: 'Imagem de 1200 x 300 px',
  },
  {
    nome: 'Lateral da página inicial',
    onde: 'Ao lado das últimas matérias.',
    arte: 'Imagem de 600 x 1000 px',
  },
  {
    nome: 'Dentro da matéria',
    onde: 'No meio do texto, entre dois trechos da leitura.',
    arte: 'Imagem de 1200 x 300 px',
  },
  {
    nome: 'Lateral da matéria',
    onde: 'Acompanha a leitura, ao lado do texto. Aparece só no computador.',
    arte: 'Imagem de 600 x 1000 px',
  },
  {
    nome: 'Fim da matéria',
    onde: 'Logo depois do último parágrafo.',
    arte: 'Imagem de 600 x 500 px',
  },
  {
    nome: 'Entre as matérias',
    onde: 'Na lista de matérias, depois da quarta.',
    arte: 'Imagem de 1200 x 300 px',
  },
];

export default function AnunciePage() {
  return (
    <div className="largura pagina anuncie">
      <h1 className="titulo-pagina">Anuncie no Radar</h1>
      <p className="anuncie-abre">
        Coloque sua marca ao lado de matérias sobre marketing e negócios. Todo anúncio é identificado como
        publicidade.
      </p>
      <a className="botao" href={LINK_ANUNCIAR} target="_blank" rel="noopener noreferrer">
        Falar no WhatsApp
      </a>
      <h2>Espaços disponíveis</h2>
      <ul className="formatos">
        {FORMATOS.map((f) => (
          <li key={f.nome}>
            <h3>{f.nome}</h3>
            <div>
              <p>{f.onde}</p>
              <p>{f.arte}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
