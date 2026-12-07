import type { CSSProperties } from 'react';

/** A escala dos índices vai de 0,60 a 1,30: o que passa disso fica na borda, e o número diz o resto. */
export const InicioDaEscala = 0.6;
export const FimDaEscala = 1.3;

/** Os riscos da escala: onde começa a atenção, onde começa o em dia e o 1,00 — o planejado. */
export const RiscosDaEscala = { critica: 0.85, atencao: 0.95, prumo: 1 } as const;

/** Onde um índice cai na escala, de 0 (a borda esquerda) a 1 (a direita). */
export function posicaoNaEscala(indice: number): number {
  const fracao = (indice - InicioDaEscala) / (FimDaEscala - InicioDaEscala);

  return Math.min(Math.max(fracao, 0), 1);
}

export function emPorcento(fracao: number): string {
  return `${String(Math.round(fracao * 100_000) / 1000)}%`;
}

/** As faixas e o prumo, nas variáveis que a classe "escala" de estilos.css desenha. */
export const MarcasDaEscala = {
  '--x-critica': emPorcento(posicaoNaEscala(RiscosDaEscala.critica)),
  '--x-atencao': emPorcento(posicaoNaEscala(RiscosDaEscala.atencao)),
  '--x-prumo': emPorcento(posicaoNaEscala(RiscosDaEscala.prumo)),
} as CSSProperties;

export interface Trilho {
  /** Se o valor fica antes do prumo (atrás do planejado) ou depois dele. */
  readonly lado: 'antes' | 'depois';
  readonly estilo: CSSProperties;
}

/** O trilho de um índice: sai do prumo e vai até o valor, para um lado ou para o outro. */
export function trilhoDoIndice(indice: number): Trilho {
  const prumo = posicaoNaEscala(RiscosDaEscala.prumo);
  const valor = posicaoNaEscala(indice);

  return {
    lado: valor < prumo ? 'antes' : 'depois',
    estilo: {
      '--inicio': emPorcento(Math.min(valor, prumo)),
      '--largura': emPorcento(Math.abs(valor - prumo)),
    } as CSSProperties,
  };
}
