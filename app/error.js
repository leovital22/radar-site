'use client';

export default function Erro() {
  return (
    <div className="largura aviso">
      <h1>Não conseguimos carregar esta página</h1>
      <p>Tente de novo em alguns minutos.</p>
      <button className="botao" type="button" onClick={() => window.location.reload()}>Tentar de novo</button>
    </div>
  );
}
