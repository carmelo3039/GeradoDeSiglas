"use strict";

/**
 * Gera uma sigla a partir das iniciais de cada palavra de um texto.
 * As iniciais são extraídas automaticamente (nunca digitadas à mão).
 *
 * @param {string} texto - Frase de origem (ex.: "Mozilla Developer Network").
 * @returns {string} Sigla em maiúsculas (ex.: "MDN").
 */
const gerarSigla = (texto) =>
  texto
    .trim()                       // remove espaços nas pontas
    .split(/\s+/)                 // divide por um ou mais espaços
    .filter(Boolean)              // descarta entradas vazias
    .map((palavra) => palavra[0]) // pega a inicial de cada palavra
    .join("")                     // junta as iniciais
    .toUpperCase();               // padroniza em maiúsculas

// --- Referências do DOM ---
const input = document.getElementById("entrada");
const botao = document.getElementById("gerar");
const saida = document.getElementById("resultado");

/**
 * Atualiza a interface e o console com a sigla gerada.
 */
const atualizarSigla = () => {
  const mdn = gerarSigla(input.value);
  saida.textContent = mdn || "—";

  // Exibe a "mdn" no console do browser
  console.log("Sigla gerada:", mdn);
};

// --- Eventos ---
botao.addEventListener("click", atualizarSigla);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") atualizarSigla();
});

// Gera automaticamente ao carregar a página
atualizarSigla();
