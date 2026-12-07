import { describe, expect, test } from 'vitest';
import { MarcasDaEscala, posicaoNaEscala, trilhoDoIndice } from './escala';

const variaveis = (estilo: object) => estilo as Record<string, string>;

describe('a escala dos índices', () => {
  test('vai de 0,60 a 1,30, e o 0,95 — onde começa o em dia — fica no meio', () => {
    expect(posicaoNaEscala(0.6)).toBe(0);
    expect(posicaoNaEscala(0.95)).toBeCloseTo(0.5);
    expect(posicaoNaEscala(1.3)).toBe(1);
  });

  test('o que passa das pontas fica na borda', () => {
    expect(posicaoNaEscala(0.2)).toBe(0);
    expect(posicaoNaEscala(1.8)).toBe(1);
  });

  test('a faixa crítica vai até 0,85; a de atenção, até 0,95; o prumo é o 1,00', () => {
    expect(variaveis(MarcasDaEscala)).toEqual({
      '--x-critica': '35.714%',
      '--x-atencao': '50%',
      '--x-prumo': '57.143%',
    });
  });

  test('o índice do README, 0,74, é um trilho que sai do prumo para trás, até o valor', () => {
    const trilho = trilhoDoIndice(0.74);

    expect(trilho.lado).toBe('antes');
    expect(variaveis(trilho.estilo)).toEqual({ '--inicio': '20%', '--largura': '37.143%' });
  });

  test('acima de 1,00, o trilho sai do prumo para a frente', () => {
    const trilho = trilhoDoIndice(1.12);

    expect(trilho.lado).toBe('depois');
    expect(variaveis(trilho.estilo)).toEqual({ '--inicio': '57.143%', '--largura': '17.143%' });
  });

  test('no 1,00 exato, o trilho é só a marca, em cima do prumo', () => {
    expect(variaveis(trilhoDoIndice(1).estilo)).toEqual({ '--inicio': '57.143%', '--largura': '0%' });
  });
});
