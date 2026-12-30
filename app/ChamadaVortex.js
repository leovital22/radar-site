import { linkVortex } from '@/lib/artigos';

// Chamada fixa para a página de vendas da Vortex. "origem" identifica no link de onde veio o clique.
export default function ChamadaVortex({ origem }) {
  return (
    <section className="chamada" aria-labelledby="chamada-titulo">
      <div className="largura chamada-grade">
        <div>
          <h2 id="chamada-titulo">Tráfego não vende. Processo vende.</h2>
          <p>
            A Vortex Ads, que publica o Radar, faz gestão de tráfego pago para comércio local. Ajustamos página,
            funil e atendimento antes de aumentar a verba do anúncio.
          </p>
        </div>
        <div className="chamada-acao">
          <a className="botao" href={linkVortex(origem)} target="_blank" rel="noopener">Agendar meu diagnóstico</a>
          <p>Conversa online de 20 minutos.</p>
        </div>
      </div>
    </section>
  );
}
