import { Link } from 'react-router';
import type { Esquemas } from '../api/cliente';
import { formatarDataEHora, formatarIndice, formatarMes, formatarMoeda } from '../comum/formatacao';
import { EscalaDosIndices } from '../comum/EscalaDosIndices';
import { SeloDaSituacao } from '../comum/SeloDaSituacao';
import { situacaoDoIndice } from '../comum/situacao';
import estilos from './CartaoDaObra.module.css';

/**
 * Uma obra no quadro do painel, numa linha: o nome, a situação, os dois
 * índices na escala — o prumo do 1,00 passa por todas as linhas — e o que se
 * espera no término. A linha inteira leva à obra, mas o link é só o nome:
 * quem usa leitor de tela ouve "Linha de base 1 — contrato, link", e não a
 * linha toda.
 */
export function CartaoDaObra({ obra }: { readonly obra: Esquemas['ObraNoPainelResposta'] }) {
  const variacaoNegativa = obra.variacaoNoTermino !== null && obra.variacaoNoTermino < 0;

  return (
    <article className={estilos.obra} data-situacao={obra.situacao}>
      <div className={estilos.identificacao}>
        <h2>
          <Link to={`/obras/${obra.acompanhamento}`} className={estilos.link}>
            {obra.obra}
          </Link>
        </h2>
        {obra.medicao !== null && (
          <p className={estilos.medicao}>
            Medição {obra.medicao}, de {formatarMes(obra.mes)}
          </p>
        )}
        <p className={estilos.rodape}>
          Atualizado em {formatarDataEHora(obra.atualizadoEm)}, da versão {obra.versaoDoAcompanhamento} do
          acompanhamento
        </p>
      </div>

      <div className={estilos.situacao}>
        <SeloDaSituacao situacao={obra.situacao} />
      </div>

      <EscalaDosIndices
        className={estilos.escala}
        indices={[
          { nome: 'prazo', valor: obra.indiceDeDesempenhoDePrazo },
          { nome: 'custo', valor: obra.indiceDeDesempenhoDeCusto },
        ]}
      />

      {obra.medicao === null ? (
        <p className={estilos.semMedicao}>Ainda sem medição.</p>
      ) : (
        <>
          <dl className={estilos.indices}>
            <div>
              <dt>
                Prazo<span className="somente-leitor"> (IDP)</span>
              </dt>
              <dd className={estilos[situacaoDoIndice(obra.indiceDeDesempenhoDePrazo)]}>
                {formatarIndice(obra.indiceDeDesempenhoDePrazo)}
              </dd>
            </div>
            <div>
              <dt>
                Custo<span className="somente-leitor"> (IDC)</span>
              </dt>
              <dd className={estilos[situacaoDoIndice(obra.indiceDeDesempenhoDeCusto)]}>
                {formatarIndice(obra.indiceDeDesempenhoDeCusto)}
              </dd>
            </div>
          </dl>
          <dl className={estilos.valores}>
            <div>
              <dt>Estimativa no término</dt>
              <dd>{formatarMoeda(obra.estimativaNoTermino)}</dd>
            </div>
            <div>
              <dt>Variação no término</dt>
              <dd className={variacaoNegativa ? estilos.Critica : undefined}>
                {formatarMoeda(obra.variacaoNoTermino)}
              </dd>
            </div>
          </dl>
        </>
      )}
    </article>
  );
}
