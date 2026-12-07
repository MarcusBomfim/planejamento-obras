/*
 * Os ícones da aplicação, desenhados aqui, no traço da Lucide: sempre ao
 * lado de uma palavra, que é quem diz o que é. Por isso ficam escondidos do
 * leitor de tela.
 */

const Desenhos = {
  // O guindaste de obra, da marca.
  marca: (
    <>
      <path d="M5 21V4l13 3" />
      <path d="M5 8h14M18 7v4M3 21h6" />
      <path d="M16 11h4v3h-4z" />
    </>
  ),
  seta: <path d="m9 18 6-6-6-6" />,
} as const;

export type NomeDoIcone = keyof typeof Desenhos;

export function Icone({
  nome,
  className,
}: {
  readonly nome: NomeDoIcone;
  readonly className?: string | undefined;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {Desenhos[nome]}
    </svg>
  );
}
