export default function IconeSeta({ direcao = "diagonal" }: { direcao?: "diagonal" | "direita" | "esquerda" }) {
  return (
    <svg className={`icone-seta icone-seta--${direcao}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m8 4 8 8-8 8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
