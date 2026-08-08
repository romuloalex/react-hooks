/**
 * ============================================================================
 * ARQUIVO: MyComponent.tsx
 * ============================================================================
 * Componente puro que demonstra o uso de React.memo para otimizar
 * re-renderizações. Este é um exemplo educacional de quando usar memoização
 * de componentes e como tipá-lo corretamente com TypeScript.
 * ============================================================================
 */

import React from "react";

/**
 * Interface de props do componente MyComponent.
 * Define as propriedades esperadas pelo componente de forma type-safe.
 */
interface MyComponentProps {
  /**
   * Nome a ser exibido.
   * Propriedade obrigatória do tipo string.
   */
  name: string;
}

/**
 * Componente puro envolto com React.memo.
 *
 * React.memo compara props antes e depois para determinar se deve re-renderizar.
 * Se as props não mudarem, o componente não é re-renderizado, economizando
 * processamento.
 *
 * QUANDO USAR React.memo:
 * - Componente renderiza frequentemente com as mesmas props
 * - Componente é custoso para renderizar (muitos filhos, lógica complexa)
 * - Props não mudam frequentemente
 *
 * QUANDO NÃO USAR:
 * - Componente recebe props primitivas ou refs que sempre são novas
 * - Componente é simples e rápido de renderizar
 * - Props mudam frequentemente
 *
 * @param props - Objeto contendo a propriedade 'name' a ser exibida
 * @returns {JSX.Element} Elemento div contendo o nome
 */
const MyComponent = React.memo(function MyComponentPure(
  props: MyComponentProps,
) {
  // Renderiza um simples div exibindo a propriedade 'name'
  return <div>{props.name}</div>;
});

// Define o nome de exibição do componente para melhor debugging
MyComponent.displayName = "MyComponent";

export default MyComponent;
