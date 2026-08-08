/**
 * ============================================================================
 * ARQUIVO: Calc.tsx
 * ============================================================================
 * Componente que demonstra o uso de useMemo para otimizar cálculos custosos.
 * Exibe uma calculadora simples que soma dois números, sendo que o resultado
 * é memoizado para evitar recálculos desnecessários.
 *
 * Padrão educacional: Mostra quando é apropriado usar useMemo (cálculos
 * complexos ou custosos) e como as dependências garantem precisão.
 * ============================================================================
 */

import React from "react";

/**
 * Componente calculadora simples que utiliza useMemo.
 *
 * Renderiza:
 * - Dois inputs numéricos para entrada de valores
 * - Botões para resetar os valores para 1 e 2
 * - Exibição do resultado da soma (memoizado)
 *
 * Hooks utilizados:
 * - useState: armazena os dois valores a serem somados
 * - useMemo: memoiza o cálculo da soma para evitar recalcular desnecessariamente
 *
 * @returns {JSX.Element} Interface da calculadora com inputs e resultado
 */
export default function Calc() {
  /** Primeiro valor a ser somado */
  const [firstValue, setFirstValue] = React.useState(1);

  /** Segundo valor a ser somado */
  const [secondValue, setSecondValue] = React.useState(1);

  /**
   * Resultado memoizado da soma dos dois valores.
   *
   * IMPORTANTE: useMemo aqui demonstra o conceito educacional.
   * Em um cenário real, uma simples adição não justificaria useMemo, mas
   * este padrão é essencial para:
   * - Cálculos complexos (transformações de dados, algoritmos pesados)
   * - Estruturas de dados construídas dinamicamente (arrays, objetos)
   * - Evitar recalcular quando os dependentes não mudaram
   *
   * Deps: [firstValue, secondValue]
   * - Se qualquer um dos valores mudar, recalcula
   * - Se nenhum mudar, retorna o valor anterior sem recalcular
   * - O console.log só executa quando há recálculo efetivo
   */
  const resultado = React.useMemo(() => {
    console.log(`Calculando... ${firstValue} + ${secondValue}`);
    // Retorna a soma dos dois valores
    return firstValue + secondValue;
  }, [firstValue, secondValue]);

  return (
    <div className="space-y-2">
      <div className="space-x-2">
        <input
          type="number"
          className="border"
          value={firstValue}
          /**
           * Manipulador que converte o valor do input em número inteiro.
           * Usa || 0 como fallback para evitar NaN quando o campo fica vazio.
           * Sem esse fallback, um input vazio resultaria em NaN, quebrando o cálculo.
           */
          onChange={(e) => setFirstValue(parseInt(e.target.value) || 0)}
        />
        <input
          type="number"
          className="border"
          value={secondValue}
          /**
           * Mesmo comportamento do input anterior: converte para inteiro
           * e usa 0 como valor padrão se o campo estiver vazio.
           */
          onChange={(e) => setSecondValue(parseInt(e.target.value) || 0)}
        />
      </div>

      {/* Botões para resetar os valores para 1 */}
      <div className="space-x-2">
        <button
          onClick={() => {
            console.log("setando primeiro valor como 1");
            setFirstValue(1);
          }}
          className="border p-1"
        >
          Setar primeiro valor como 1
        </button>
        <button
          onClick={() => {
            console.log("setando segundo valor como 1");
            setSecondValue(1);
          }}
          className="border p-1"
        >
          Setar segundo valor como 1
        </button>
      </div>

      {/* Botões para resetar os valores para 2 */}
      <div className="space-x-2">
        <button
          onClick={() => {
            console.log("setando primeiro valor como 2");
            setFirstValue(2);
          }}
          className="border p-1"
        >
          Setar primeiro valor como 2
        </button>
        <button
          onClick={() => {
            console.log("setando segundo valor como 2");
            setSecondValue(2);
          }}
          className="border p-1"
        >
          Setar segundo valor como 2
        </button>
      </div>

      <p className="mt-2 font-semibold">Resultado: {resultado}</p>
    </div>
  );
}
