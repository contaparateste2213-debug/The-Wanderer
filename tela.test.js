import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcularTela, recortar } from '../src/core/tela.js';

test('16:9 em 1920x1080 usa a base exata', () => {
  assert.deepEqual(calcularTela(640, 360, 3, 'preencher'), { largura: 480, altura: 270, zoom: 4 / 3 });
});
test('20:9 mostra mais largura', () => {
  const t = calcularTela(800, 360, 3, 'inteira');
  assert.equal(t.largura, 600);
  assert.equal(t.altura, 270);
});
test('4:3 não corta a largura mínima', () => {
  const t = calcularTela(1024, 768, 2, 'preencher');
  assert.equal(t.largura, 480);
  assert.ok(270 * t.zoom <= 768);
});
test('nenhum modo ultrapassa a área', () => {
  for (const [l, a, d] of [[800, 360, 2], [780, 360, 3], [640, 320, 1], [400, 200, 1]]) {
    for (const modo of ['inteira', 'preencher']) {
      const t = calcularTela(l, a, d, modo);
      assert.ok(t.largura * t.zoom <= l + 0.01, `${l}x${a} ${modo}`);
      assert.ok(t.altura * t.zoom <= a + 0.01, `${l}x${a} ${modo}`);
    }
  }
});
test('recorte 4:3 dentro de tela larga', () => {
  assert.deepEqual(recortar(800, 360, 4 / 3), { largura: 480, altura: 360 });
});
