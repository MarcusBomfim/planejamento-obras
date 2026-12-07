import { useSyncExternalStore } from 'react';

/** O mesmo corte das folhas de estilo: abaixo dele, a aplicação se arruma para o celular. */
const consulta = '(width < 48rem)';

function lista(): MediaQueryList | null {
  return typeof window.matchMedia === 'function' ? window.matchMedia(consulta) : null;
}

function assinar(avisar: () => void): () => void {
  const mql = lista();
  mql?.addEventListener('change', avisar);
  return () => mql?.removeEventListener('change', avisar);
}

/** Se a tela é a de um celular — para o que o CSS sozinho não resolve, como as medidas de um desenho. */
export function useTelaEstreita(): boolean {
  return useSyncExternalStore(
    assinar,
    () => lista()?.matches ?? false,
    () => false,
  );
}
