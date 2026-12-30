import Link from 'next/link';

export default function NaoEncontrada() {
  return (
    <div className="largura aviso">
      <h1>Essa página saiu do radar</h1>
      <p>O endereço mudou ou a matéria não está mais publicada.</p>
      <Link className="botao" href="/artigos">Ver todas as matérias</Link>
    </div>
  );
}
