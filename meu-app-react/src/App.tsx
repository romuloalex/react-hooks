/**
 * ============================================================================
 * ARQUIVO: App.tsx
 * ============================================================================
 * Componente principal da aplicação que funciona como uma galeria de exemplos
 * de hooks do React (useState, useEffect, useRef, useMemo, useCallback) e
 * conceitos importantes como React.memo.
 *
 * Este arquivo é responsável por orquestrar e exibir todos os componentes
 * educacionais da aplicação de forma organizada e bem estruturada.
 * ============================================================================
 */

import InputFocus from "./componentes/InputFocus";
import ScrollTracker from "./componentes/ScrollTracker";
import Calc from "./componentes/Calc";
import MyComponent from "./componentes/MyComponent";
import SimpleClock from "./componentes/SimpleClock";

/**
 * Componente raiz da aplicação.
 *
 * Renderiza uma página com várias seções demonstrando diferentes hooks e
 * padrões React:
 * - SimpleClock: useEffect, useCallback e useState (relógio atualizado a cada segundo)
 * - InputFocus: useRef para manipulação direta do DOM (foco em input)
 * - ScrollTracker: useState para rastreamento de rolagem (scroll tracking)
 * - Calc: useMemo para otimização de cálculos (memorização de resultados)
 * - MyComponent: React.memo para otimização de re-renderizações (componente puro)
 *
 * @returns {JSX.Element} Estrutura HTML com todos os componentes de demonstração
 */
export default function App() {
  return (
    <div className="p-8 space-y-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">
        Meus Componentes React
      </h1>

      <section>
        <h2 className="font-semibold text-xl mb-4 text-gray-700">
          1. Relógio Simples
        </h2>
        <SimpleClock />
      </section>

      <hr className="border-gray-300" />

      <section>
        <h2 className="font-semibold text-xl mb-4 text-gray-700">
          2. Input Focus
        </h2>
        <InputFocus />
      </section>

      <hr className="border-gray-300" />

      <section>
        <h2 className="font-semibold text-xl mb-4 text-gray-700">
          3. Scroll Tracker
        </h2>
        <ScrollTracker />
      </section>

      <hr className="border-gray-300" />

      <section>
        <h2 className="font-semibold text-xl mb-4 text-gray-700">
          4. Calculadora (useMemo)
        </h2>
        <Calc />
      </section>

      <hr className="border-gray-300" />

      <section>
        <h2 className="font-semibold text-xl mb-4 text-gray-700">
          5. Componente Puro (React.memo)
        </h2>
        {/* Passando a propriedade "name" exigida pela tipagem do componente */}
        <MyComponent name="Rômulo" />
      </section>
    </div>
  );
}
