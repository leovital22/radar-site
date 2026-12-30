import Link from 'next/link';
import { CATEGORIAS, linkVortex } from '@/lib/artigos';

export const metadata = {
  title: 'Sobre o Radar',
  description: 'O Radar é o braço editorial da Vortex Ads e cobre marketing e negócios no Brasil.',
  alternates: { canonical: '/sobre' },
};

export default function SobrePage() {
  return (
    <div className="largura pagina sobre">
      <h1 className="titulo-pagina">Sobre o Radar</h1>
      <p className="sobre-abre">
        O Radar é o braço editorial da Vortex Ads. Cobrimos o mercado de marketing e negócios do Brasil com a
        mesma lógica que aplicamos nas contas dos nossos clientes.
      </p>
      <h2>O que você encontra aqui</h2>
      <ul className="sobre-editorias">
        {CATEGORIAS.map((c) => (
          <li key={c}><Link href={`/artigos?categoria=${encodeURIComponent(c)}`}>{c}</Link></li>
        ))}
      </ul>
      <h2>Quem faz</h2>
      <p>
        A Vortex Ads faz gestão de tráfego pago para comércio local.{' '}
        <a href={linkVortex('sobre')} target="_blank" rel="noopener">Conheça a Vortex</a>.
      </p>
      <h2>Fale com a gente</h2>
      <p>
        Escreva para <a href="mailto:Vortexads.info@gmail.com">Vortexads.info@gmail.com</a> ou chame no{' '}
        <a href="https://instagram.com/vortexads.co" target="_blank" rel="noopener noreferrer">Instagram</a>.
      </p>
      <Link className="botao" href="/anuncie">Quero anunciar</Link>
    </div>
  );
}
