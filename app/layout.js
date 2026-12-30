import Link from 'next/link';
import { Archivo, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import Marca from './Marca';
import Ticker from './Ticker';
import { CATEGORIAS, SITE_URL, linkVortex } from '@/lib/artigos';

export const revalidate = 60;

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--fonte-archivo', display: 'swap' });
const serif = Source_Serif_4({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--fonte-serif', display: 'swap' });

const descricao = 'Mercado, estratégia, casos e ferramentas de marketing e negócios no Brasil.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Radar: o que move o mercado', template: '%s | Radar' },
  description: descricao,
  openGraph: { siteName: 'Radar', locale: 'pt_BR', type: 'website', title: 'Radar: o que move o mercado', description: descricao },
};

const linkCategoria = (c) => `/artigos?categoria=${encodeURIComponent(c)}`;

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${serif.variable}`}>
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <header className="topo">
          <div className="largura topo-linha">
            <Link className="marca" href="/"><Marca /></Link>
            <nav className="menu" aria-label="Editorias">
              {CATEGORIAS.map((c) => (
                <Link key={c} href={linkCategoria(c)}>{c}</Link>
              ))}
              <Link href="/artigos">Todas as matérias</Link>
              <a className="menu-vortex" href={linkVortex('menu')} target="_blank" rel="noopener">Conheça a Vortex</a>
            </nav>
          </div>
        </header>
        <Ticker />

        <main id="conteudo">{children}</main>

        <footer className="rodape">
          <div className="largura">
            <div className="rodape-topo">
              <div>
                <Link className="marca" href="/"><Marca /></Link>
                <p>
                  O braço editorial da Vortex Ads. Cobrimos o mercado de marketing e negócios do Brasil com a
                  mesma lógica que aplicamos nas contas dos nossos clientes.
                </p>
              </div>
              <nav aria-label="Rodapé" className="rodape-links">
                <ul>
                  {CATEGORIAS.map((c) => (
                    <li key={c}><Link href={linkCategoria(c)}>{c}</Link></li>
                  ))}
                </ul>
                <ul>
                  <li><Link href="/artigos">Todas as matérias</Link></li>
                  <li><Link href="/sobre">Sobre o Radar</Link></li>
                  <li><Link href="/anuncie">Anuncie no Radar</Link></li>
                </ul>
                <ul>
                  <li><a href={linkVortex('rodape')} target="_blank" rel="noopener">Conheça a Vortex</a></li>
                  <li><a href="https://instagram.com/vortexads.co" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                  <li><a href="mailto:Vortexads.info@gmail.com">E-mail</a></li>
                </ul>
              </nav>
            </div>
            <p className="rodape-fim">Vortex Ads, Estratégia e Marketing</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
