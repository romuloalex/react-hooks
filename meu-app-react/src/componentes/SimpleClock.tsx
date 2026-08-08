/**
 * ============================================================================
 * ARQUIVO: SimpleClock.tsx
 * ============================================================================
 * Componente que exibe um relógio digital em tempo real que se atualiza a cada
 * segundo. Demonstra o uso de useEffect para iniciar/parar um timer e useCallback
 * para otimizar funções que dependem de estado.
 * ============================================================================
 */

import React from "react";

/**
 * Componente de relógio simples com atualização em tempo real.
 *
 * Renderiza a hora atual no formato "HH:MM:SS" (pt-BR) e permite alternar
 * entre formato 12h (AM/PM) e 24h. O relógio se atualiza automaticamente a
 * cada 1000ms (1 segundo) enquanto o componente está montado.
 *
 * Hooks utilizados:
 * - useState: armazena a hora formatada e a preferência de formato (12h/24h)
 * - useCallback: memoiza a função updateTime para evitar recriá-la desnecessariamente
 * - useEffect: gerencia o ciclo de vida do timer (inicialização e limpeza)
 */
function SimpleClock() {
  // Estado que armazena a hora atual formatada em string
  const [time, setTime] = React.useState("");

  // Estado que controla se o relógio deve exibir em formato 12h (true) ou 24h (false)
  const [is12Hours, setIs12Hours] = React.useState(false);

  /**
   * Função memoizada que atualiza o estado da hora.
   *
   * Utiliza useCallback para garantir que a função seja recriada apenas quando
   * a dependência "is12Hours" muda. Isso é importante porque essa função é
   * usada dentro do useEffect - sem memoização, o useEffect se ativaria toda
   * renderização, recriando o timer constantemente.
   *
   * Deps: [is12Hours] - quando o usuário alterna o formato de hora, a função
   * precisa ser recriada para usar o novo formato nos cálculos.
   */
  const updateTime = React.useCallback(() => {
    const now = new Date(Date.now());
    // Formata a hora usando a localização português-Brasil com opção de formato 12h/24h
    const formattedTime = now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: is12Hours, // Determina se usa formato 12h (true) ou 24h (false)
    });
    setTime(formattedTime);
  }, [is12Hours]);

  /**
   * Hook que gerencia o ciclo de vida do timer do relógio.
   *
   * EXECUÇÃO:
   * 1. Chama updateTime() imediatamente para exibir a hora quando monta
   * 2. Configura um intervalo para atualizar a cada 1000ms (1 segundo)
   * 3. Retorna uma função de limpeza que para o timer ao desmontar
   *
   * IMPORTANTE: O efeito depende de "updateTime". Sempre que updateTime muda
   * (quando is12Hours muda), o timer anterior é cancelado e um novo é criado.
   * Isso garante que o relógio use o formato de hora correto após a alteração.
   *
   * Deps: [updateTime] - quando updateTime muda, recria o timer
   */
  React.useEffect(() => {
    // Atualiza a hora imediatamente para não mostrar vazio na primeira renderização
    updateTime();

    // Configura um intervalo que chama updateTime a cada 1 segundo
    const timer = setInterval(() => {
      updateTime();
    }, 1000);

    // Função de limpeza: para o intervalo quando o componente desmonta
    // ou quando este efeito é re-executado
    return () => clearInterval(timer);
  }, [updateTime]);

  return (
    <div>
      <div className="text-4xl mb-4">🕒 {time}</div>

      <button className="border p-2" onClick={() => setIs12Hours(!is12Hours)}>
        Alterar para formato {is12Hours ? " 24h" : " 12h"}
      </button>
    </div>
  );
}

export default SimpleClock;
