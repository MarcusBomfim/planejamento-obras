import type { ReactNode } from 'react';
import { emPorcento, MarcasDaEscala, posicaoNaEscala, RiscosDaEscala, trilhoDoIndice } from './escala';
import { formatarIndice } from './formatacao';
import { situacaoDoIndice } from './situacao';

/**
 * Os índices de desempenho na escala de 0,60 a 1,30, um trilho por linha. É
 * só desenho — o número vem sempre escrito ao lado —, por isso fica escondido
 * do leitor de tela.
 */
export function EscalaDosIndices({
  indices,
  className,
  children,
}: {
  readonly indices: readonly { readonly nome: string; readonly valor: number | null }[];
  readonly className?: string | undefined;
  readonly children?: ReactNode;
}) {
  return (
    <div className={`escala ${className ?? ''}`} style={MarcasDaEscala} aria-hidden="true">
      {indices.map(({ nome, valor }) => {
        const trilho = valor === null ? null : trilhoDoIndice(valor);

        return (
          <span key={nome} className="faixa">
            {trilho && (
              <span
                className="trilho"
                data-lado={trilho.lado}
                data-situacao={situacaoDoIndice(valor)}
                style={trilho.estilo}
              />
            )}
          </span>
        );
      })}
      {children}
    </div>
  );
}

/** Os números dos riscos — 0,85, 0,95 e o 1,00 do prumo —, cada um embaixo do seu risco. */
export function NumerosDaEscala() {
  return Object.values(RiscosDaEscala).map((risco) => (
    <span key={risco} className="numero-da-escala" style={{ left: emPorcento(posicaoNaEscala(risco)) }}>
      {formatarIndice(risco)}
    </span>
  ));
}
