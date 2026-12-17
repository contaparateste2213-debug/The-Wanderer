import { JOGO } from '../config/jogo.js';

export const PROPORCOES = [
  ['Real', 0], ['16:9', 16 / 9], ['18:9', 2], ['19,5:9', 19.5 / 9], ['20:9', 20 / 9], ['4:3', 4 / 3]
];

// Maior retângulo com a proporção pedida que cabe na área (0 = área inteira).
export function recortar(largura, altura, proporcao) {
  if (!proporcao) return { largura, altura };
  return largura / altura > proporcao
    ? { largura: altura * proporcao, altura }
    : { largura, altura: largura / proporcao };
}

// Recebe a área em pixels CSS e devolve o tamanho interno do jogo e o zoom.
export function calcularTela(larguraCss, alturaCss, dpr, modo) {
  const { larguraBase, alturaBase, larguraMaxima, alturaMaxima } = JOGO;
  const fisicaL = larguraCss * dpr;
  const fisicaA = alturaCss * dpr;
  const ajuste = Math.min(fisicaA / alturaBase, fisicaL / larguraBase);

  if (modo === 'inteira' && ajuste >= 1) {
    const escala = Math.floor(ajuste);
    return {
      largura: Math.min(larguraMaxima, Math.floor(fisicaL / escala)),
      altura: Math.min(alturaMaxima, Math.floor(fisicaA / escala)),
      zoom: escala / dpr
    };
  }
  return {
    largura: Math.min(larguraMaxima, Math.floor(fisicaL / ajuste + 0.001)),
    altura: alturaBase,
    zoom: ajuste / dpr
  };
}
