import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router';
import { Icone } from '../comum/Icone';
import { iniciais } from '../comum/nomes';
import { useSessao } from '../sessao/contexto';
import { entradasDoMenu } from './modulos';
import estilos from './Moldura.module.css';

/**
 * O que toda tela tem em volta, numa faixa no alto: a marca, as áreas e quem
 * entrou. A faixa é baixa para sobrar altura ao painel e largura ao Gantt.
 * Sem sessão, manda para a entrada — e volta para cá depois.
 */
export function Moldura() {
  const { sessao, sair } = useSessao();
  const local = useLocation();

  if (!sessao) {
    return <Navigate to={`/entrar?de=${encodeURIComponent(local.pathname + local.search)}`} replace />;
  }

  return (
    <div className={estilos.moldura}>
      <header className={estilos.topo}>
        <Link to="/" className={estilos.marca}>
          <span className={estilos.simbolo}>
            <Icone nome="marca" />
          </span>
          Planejamento de Obras
        </Link>

        <nav aria-label="Principal">
          <ul className={estilos.menu}>
            {entradasDoMenu().map((entrada) => (
              <li key={entrada.caminho}>
                <NavLink to={entrada.caminho} end={entrada.caminho === '/'}>
                  {entrada.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={estilos.sessao}>
          <span className={estilos.iniciais} data-iniciais={iniciais(sessao.nome)} aria-hidden="true" />
          <p className={estilos.quem}>
            <strong>{sessao.nome}</strong>
            {sessao.papeis.length > 0 && <span className={estilos.papeis}>{sessao.papeis.join(', ')}</span>}
          </p>
          <button
            type="button"
            className={`secundario ${estilos.sair ?? ''}`}
            onClick={() => {
              sair();
            }}
          >
            Sair
          </button>
        </div>
      </header>

      <main className={estilos.conteudo}>
        <Outlet />
      </main>
    </div>
  );
}
