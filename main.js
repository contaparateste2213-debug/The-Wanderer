import { JOGO } from './config/jogo.js';
import { calcularTela, recortar, PROPORCOES } from './core/tela.js';
import { TesteScene } from './scenes/TesteScene.js';

const area = document.getElementById('area');
const opcoes = { modo: 'preencher', proporcao: 0 };

function medir() {
  const r = recortar(area.clientWidth, area.clientHeight, PROPORCOES[opcoes.proporcao][1]);
  return calcularTela(r.largura, r.altura, window.devicePixelRatio || 1, opcoes.modo);
}

if (!window.Phaser) {
  window.mostrarErro('O Phaser não carregou. Confira se o arquivo vendor/phaser.min.js existe.');
} else {
  const inicial = medir();
  const jogo = new Phaser.Game({
    type: Phaser.AUTO,
    parent: area,
    width: inicial.largura,
    height: inicial.altura,
    pixelArt: true,
    backgroundColor: '#171320',
    scale: { mode: Phaser.Scale.NONE, zoom: inicial.zoom, expandParent: false },
    scene: []
  });

  const aplicar = () => {
    if (!area.clientWidth || !area.clientHeight) return;
    const t = medir();
    jogo.scale.setZoom(t.zoom);
    jogo.scale.resize(t.largura, t.altura);
  };

  jogo.events.once('ready', () => {
    jogo.scene.add('teste', TesteScene, true, { opcoes, aplicar });
    window.addEventListener('resize', aplicar);
  });
}
