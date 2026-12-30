export default function Marca() {
  return (
    <>
      <svg className="marca-sinal" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
        <circle cx="20" cy="20" r="17.5" />
        <circle cx="20" cy="20" r="9.5" />
        <path d="M20 20V2.5" />
        <circle cx="20" cy="20" r="2.6" fill="currentColor" stroke="none" />
      </svg>
      <span className="marca-nome">Radar</span>
    </>
  );
}
