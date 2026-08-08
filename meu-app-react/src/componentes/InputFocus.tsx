/**
 * ============================================================================
 * ARQUIVO: InputFocus.tsx
 * ============================================================================
 * Componente que demonstra o uso de useRef para acessar elementos DOM
 * diretamente. Permite focar no input quando um botão é clicado.
 *
 * Este é um exemplo clássico de quando useRef é necessário: quando você precisa
 * de acesso imperativo ao DOM (neste caso, chamar .focus()).
 * ============================================================================
 */

import React from "react";

/**
 * Componente de input com foco programático.
 *
 * Renderiza um input e um botão. Quando o botão é clicado, o input recebe
 * o foco da aplicação automaticamente.
 *
 * Hooks utilizados:
 * - useRef: cria uma referência persistente ao elemento input do DOM
 *
 * @returns {JSX.Element} Estrutura com input e botão para controlar o foco
 */
export default function InputFocus() {
  /**
   * Referência ao elemento input do DOM.
   *
   * useRef cria uma referência que persiste entre renderizações.
   * A tipagem <HTMLInputElement> garante que temos acesso aos métodos
   * específicos de inputs (como .focus(), .value, .blur(), etc).
   */
  const inputRef = React.useRef<HTMLInputElement>(null);

  /**
   * Manipulador de clique que foca o input.
   *
   * Utiliza o operador de encadeamento seguro (?.) para verificar se a
   * referência está disponível antes de chamar .focus(). Isso evita erros
   * se o ref não tiver sido anexado ao elemento.
   */
  function handleClick() {
    inputRef.current?.focus();
  }

  return (
    <div className="space-x-2">
      <input
        ref={inputRef}
        placeholder="Clique no botão para focar"
        className="p-2 border"
      />
      <button
        onClick={handleClick}
        className="p-2 border bg-gray-200 hover:bg-gray-300"
      >
        Focar no input
      </button>
    </div>
  );
}
