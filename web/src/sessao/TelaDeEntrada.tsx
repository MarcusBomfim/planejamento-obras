import { useState, type SubmitEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Icone } from '../comum/Icone';
import { useSessao } from './contexto';
import { destinoSeguro } from './destino';
import estilos from './TelaDeEntrada.module.css';

/**
 * Em produção, a entrada é o provedor de identidade da empresa. Em
 * desenvolvimento, cola-se aqui o token gerado pelo `dotnet user-jwts`, com
 * a empresa e os papéis de quem se quer ser (ADR-0018).
 */
export function TelaDeEntrada() {
  const { entrar, aviso } = useSessao();
  const navegar = useNavigate();
  const [parametros] = useSearchParams();
  const [token, definirToken] = useState('');
  const [erro, definirErro] = useState<string | null>(null);

  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const motivo = entrar(token);

    if (motivo) {
      definirErro(motivo);

      return;
    }

    void navegar(destinoSeguro(parametros.get('de')), { replace: true });
  }

  return (
    <main className={estilos.pagina}>
      <div className={estilos.vitrine}>
        <p className={estilos.frase}>Cada obra medida contra a linha de base.</p>
        <CurvaDaEntrada />
        <ul className={estilos.pontos}>
          <li>O caminho crítico e as datas, calculados pela API</li>
          <li>Os índices de prazo e de custo a cada medição</li>
          <li>O painel das obras atualizado sozinho</li>
        </ul>
      </div>

      <form className={estilos.cartao} onSubmit={enviar} aria-labelledby="titulo-entrada">
        <span className={estilos.simbolo}>
          <Icone nome="marca" />
        </span>
        <h1 id="titulo-entrada">Planejamento de Obras</h1>
        <p className={estilos.chamada}>Entre com o token de acesso da sua empresa.</p>

        {aviso && (
          <p className={estilos.aviso} role="status">
            {aviso}
          </p>
        )}

        <label htmlFor="token">Token de acesso (JWT)</label>
        <textarea
          id="token"
          rows={5}
          spellCheck={false}
          autoComplete="off"
          value={token}
          onChange={(evento) => {
            definirToken(evento.target.value);
            definirErro(null);
          }}
          aria-invalid={erro !== null}
          aria-describedby={erro ? 'erro-do-token' : 'ajuda-do-token'}
        />

        {erro && (
          <p id="erro-do-token" className={estilos.erro} role="alert">
            {erro}
          </p>
        )}

        <button type="submit" disabled={token.trim() === ''}>
          Entrar
        </button>

        <p id="ajuda-do-token" className={estilos.ajuda}>
          Em desenvolvimento, gere um com o papel e a empresa que quiser:
          <code>
            dotnet user-jwts create --project src/PlanejamentoObras.Api --role gestor --claim
            empresa=0199e3b4-0000-7000-8000-000000000001
          </code>
        </p>
      </form>
    </main>
  );
}

/**
 * Uma curva S de exemplo, que se desenha da esquerda para a direita quando a
 * página abre, como o traço de uma plotadora: o planejado tracejado, o
 * agregado abaixo dele e o custo real acima — uma obra atrasada e cara, o
 * que o painel existe para mostrar. É só desenho, escondido do leitor de tela.
 */
function CurvaDaEntrada() {
  return (
    <svg className={estilos.curva} viewBox="0 0 520 270" aria-hidden="true">
      <line x1="0" x2="480" y1="250" y2="250" className={estilos.base} />
      <g className={estilos.tracado}>
        <path d="M0,250 C200,250 280,24 480,22" className={estilos.planejado} />
        <path d="M0,250 C150,250 240,176 300,150" className={estilos.agregado} />
        <path d="M0,250 C140,250 220,120 300,104" className={estilos.real} />
        <line x1="300" x2="300" y1="8" y2="250" className={estilos.medicao} />
        <text x="306" y="16" className={estilos.rotulo}>
          última medição
        </text>
        <text x="488" y="26" className={estilos.sigla}>
          VP
        </text>
        <text x="308" y="154" className={estilos.sigla}>
          VA
        </text>
        <text x="308" y="100" className={estilos.sigla}>
          CR
        </text>
      </g>
    </svg>
  );
}
