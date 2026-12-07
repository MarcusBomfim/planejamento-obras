import type { ReactNode } from 'react';
import type { Esquemas } from '../api/cliente';
import { formatarIndice, formatarMeses, formatarMoeda } from '../comum/formatacao';
import { EscalaDosIndices, NumerosDaEscala } from '../comum/EscalaDosIndices';
import { situacaoDoIndice } from '../comum/situacao';
import { CurvaS } from './CurvaS';
import estilos from './AnaliseDaObra.module.css';

type Analise = Esquemas['ValorAgregadoResposta'];

/** O nível de uma linha da planilha pelo número: "4" é etapa; "4.1", item dela. */
function nivel(numero: string): number {
  return numero.split('.').length;
}

/**
 * Os indicadores da obra, como um boletim de medição: os dois índices em
 * cima, grandes e na escala, com o prazo ao lado; os valores numa faixa
 * embaixo. Depois, a curva S e a tabela por etapa. Os índices vêm na cor da
 * situação — e sempre com o número escrito.
 */
export function AnaliseDaObra({ analise }: { readonly analise: Analise }) {
  const { obra, prazo } = analise;
  const variacaoNegativa = obra.variacaoNoTermino !== null && obra.variacaoNoTermino < 0;

  return (
    <div className={estilos.analise}>
      <dl className={estilos.indicadores}>
        <Indice nome="Desempenho de prazo (IDP)" indice={obra.indiceDeDesempenhoDePrazo} />
        <Indice nome="Desempenho de custo (IDC)" indice={obra.indiceDeDesempenhoDeCusto} />
        <Indicador nome="Prazo agregado">
          {formatarMeses(prazo.prazoAgregadoEmMeses)}
          <small> de {prazo.prazoDecorridoEmMeses} decorridos</small>
        </Indicador>
        <Indicador nome="Duração estimada">
          {formatarMeses(prazo.duracaoEstimadaEmMeses)}
          <small> de {prazo.duracaoPlanejadaEmMeses} planejados</small>
        </Indicador>
        <Indicador nome="Valor planejado (VP)">{formatarMoeda(obra.valorPlanejado)}</Indicador>
        <Indicador nome="Valor agregado (VA)">{formatarMoeda(obra.valorAgregado)}</Indicador>
        <Indicador nome="Custo real (CR)">{formatarMoeda(obra.custoReal)}</Indicador>
        <Indicador nome="Estimativa no término (ENT)">
          {formatarMoeda(obra.estimativaNoTermino)}
          <small> orçado: {formatarMoeda(obra.orcamentoNoTermino)}</small>
        </Indicador>
        <Indicador nome="Variação no término (VNT)" classe={variacaoNegativa ? estilos.Critica : undefined}>
          {formatarMoeda(obra.variacaoNoTermino)}
        </Indicador>
      </dl>

      <CurvaS curva={analise.curva} mesDaMedicao={analise.mes} />

      <section aria-labelledby="titulo-por-etapa" className={estilos.etapas}>
        <h2 id="titulo-por-etapa">Por etapa e item</h2>
        <div className={estilos.rolagem}>
          <table aria-labelledby="titulo-por-etapa">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Descrição</th>
                <th scope="col" className="numero">
                  VP
                </th>
                <th scope="col" className="numero">
                  VA
                </th>
                <th scope="col" className="numero">
                  CR
                </th>
                <th scope="col" className="numero">
                  IDP
                </th>
                <th scope="col" className="numero">
                  IDC
                </th>
              </tr>
            </thead>
            <tbody>
              {analise.linhas.map((linha) => {
                const { indicadores } = linha;

                return (
                  <tr key={linha.numero} className={nivel(linha.numero) === 1 ? estilos.etapa : estilos.item}>
                    <th scope="row">{linha.numero}</th>
                    <td>{linha.descricao}</td>
                    <td className="numero">{formatarMoeda(indicadores.valorPlanejado)}</td>
                    <td className="numero">{formatarMoeda(indicadores.valorAgregado)}</td>
                    <td className="numero">{formatarMoeda(indicadores.custoReal)}</td>
                    <td
                      className={`numero ${estilos[situacaoDoIndice(indicadores.indiceDeDesempenhoDePrazo)] ?? ''}`}
                    >
                      {formatarIndice(indicadores.indiceDeDesempenhoDePrazo)}
                    </td>
                    <td
                      className={`numero ${estilos[situacaoDoIndice(indicadores.indiceDeDesempenhoDeCusto)] ?? ''}`}
                    >
                      {formatarIndice(indicadores.indiceDeDesempenhoDeCusto)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/** Um índice de desempenho: o número grande, na cor da situação, e o trilho na escala embaixo. */
function Indice({ nome, indice }: { readonly nome: string; readonly indice: number | null }) {
  return (
    <div className={`${estilos.indicador ?? ''} ${estilos.indice ?? ''}`}>
      <dt>{nome}</dt>
      <dd>
        <span className={estilos[situacaoDoIndice(indice)]}>{formatarIndice(indice)}</span>
        <EscalaDosIndices indices={[{ nome, valor: indice }]} className={estilos.escala} />
        <span className={estilos.numeros} aria-hidden="true">
          <NumerosDaEscala />
        </span>
      </dd>
    </div>
  );
}

/** Um indicador em valor, meses ou reais. */
function Indicador({
  nome,
  classe,
  children,
}: {
  readonly nome: string;
  readonly classe?: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <div className={estilos.indicador}>
      <dt>{nome}</dt>
      <dd className={classe}>{children}</dd>
    </div>
  );
}
