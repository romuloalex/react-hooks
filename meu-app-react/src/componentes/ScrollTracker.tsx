/**
 * ============================================================================
 * ARQUIVO: ScrollTracker.tsx
 * ============================================================================
 * Componente que rastreia e exibe informações sobre a posição e progresso
 * de rolagem dentro de um container. Demonstra o uso de useRef para monitorar
 * eventos de scroll e useState para gerenciar as métricas capturadas.
 * ============================================================================
 */

import React from "react";

/**
 * Interface que define a estrutura dos dados de rolagem.
 * Armazena as propriedades principais do scroll do container.
 */
interface ScrollInfo {
  /** Distância em pixels do topo até a posição atual do scroll */
  scrollTop: number;
  /** Altura total do conteúdo (inclui o que está fora da visão) */
  scrollHeight: number;
  /** Altura visível da área de scroll (viewport) */
  clientHeight: number;
}

/**
 * Componente que rastreia o progresso de rolagem de um container.
 *
 * Exibe em tempo real:
 * - Percentual de progresso de rolagem (0% a 100%)
 * - Posição vertical atual (scrollTop em pixels)
 * - Tamanho total do conteúdo (scrollHeight em pixels)
 * - Tamanho da área visível (clientHeight em pixels)
 *
 * Hooks utilizados:
 * - useRef: referência ao container para ler propriedades de scroll
 * - useState: armazena as métricas de scroll e o percentual de progresso
 *
 * @returns {JSX.Element} Container com conteúdo rolável e informações de scroll
 */
export default function ScrollTracker() {
  /** Referência ao container que contém o conteúdo rolável */
  const scrollContainerRef = React.useRef(null);

  /**
   * Estado que armazena as propriedades de scroll do container.
   * Inicializa com zeros e é atualizado no evento onScroll.
   */
  const [scrollInfo, setScrollInfo] = React.useState<ScrollInfo>({
    scrollTop: 0,
    scrollHeight: 0,
    clientHeight: 0,
  });

  /**
   * Percentual de progresso do scroll (0% = topo, 100% = fim).
   * Calculado como: (scrollTop / maxScroll) * 100
   * onde maxScroll = scrollHeight - clientHeight
   */
  const [scrollPercentage, setScrollPercentage] = React.useState(0);

  /**
   * Manipulador do evento de scroll que captura e atualiza as métricas.
   *
   * Este função é chamada a cada evento de scroll do container.
   * Extrai as propriedades de scroll do elemento ref e calcula o percentual
   * de progresso para exibição.
   */
  function handleScroll() {
    if (scrollContainerRef.current) {
      // Desestrutura as propriedades do scroll do container
      const { scrollTop, scrollHeight, clientHeight } =
        scrollContainerRef.current;

      // Atualiza o estado com as informações de scroll atuais
      setScrollInfo({ scrollTop, scrollHeight, clientHeight });

      /**
       * Calcula o percentual de progresso do scroll.
       *
       * Fórmula:
       * - maxScroll = altura total - altura visível
       * - percentage = (posição atual / altura máxima) * 100
       *
       * Exemplos:
       * - scrollTop = 0 (no topo) → 0%
       * - scrollTop = maxScroll/2 → 50%
       * - scrollTop = maxScroll (no fim) → 100%
       */
      const maxScroll = scrollHeight - clientHeight;
      const percentage = Math.round((scrollTop / maxScroll) * 100);
      setScrollPercentage(percentage);
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="border border-solid border-blue-500 p-4 h-60 overflow-y-auto"
        >
          <div className="space-y-4">
            {Array.from({ length: 20 }).map((_, index) => (
              <p key={index} className="p-2 bg-gray-100 rounded">
                Item de conteúdo {index + 1}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="font-bold">Informações de rolagem:</p>
        <ul className="list-disc pl-5">
          <li>progresso: {scrollPercentage}%</li>
          <li>onde está o scroll (scrollTop): {scrollInfo.scrollTop}px</li>
          <li>
            tamanho total do scroll (scrollHeight): {scrollInfo.scrollHeight}px
          </li>
          <li>
            tamanho da área visível (clientHeight): {scrollInfo.clientHeight}px
          </li>
        </ul>
      </div>
    </div>
  );
}
