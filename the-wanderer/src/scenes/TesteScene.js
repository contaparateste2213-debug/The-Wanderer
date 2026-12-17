import { JOGO } from '../config/jogo.js';
import { PROPORCOES } from '../core/tela.js';

export class TesteScene extends Phaser.Scene {
  init(dados) {
    this.opcoes = dados.opcoes;
    this.aplicar = dados.aplicar;
  }

  create() {
    this.input.addPointer(2);
    this.montar();
    const refazer = () => this.scene.restart({ opcoes: this.opcoes, aplicar: this.aplicar });
    this.scale.on('resize', refazer);
    this.events.once('shutdown', () => this.scale.off('resize', refazer));
  }

  montar() {
    const { width: l, height: a } = this.scale;
    const g = this.add.graphics();
    g.lineStyle(1, 0x3b3350);
    for (let x = 0; x <= l; x += JOGO.tile) g.lineBetween(x, 0, x, a);
    for (let y = 0; y <= a; y += JOGO.tile) g.lineBetween(0, y, l, y);
    g.lineStyle(2, 0xc9a45c).strokeRect(1, 1, l - 2, a - 2);
    // Xadrez de 2 px: se aparecer borrado ou irregular, a escala não está nítida.
    g.fillStyle(0xe8dcc0);
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 12; j++)
        if ((i + j) % 2 === 0) g.fillRect(l / 2 - 12 + i * 2, a / 2 + j * 2, 2, 2);

    this.info = this.add.text(8, 40, '', { fontFamily: 'monospace', fontSize: '10px', color: '#e8dcc0' });
    this.toque = 'nenhum';

    this.botao(52, 18, 92, 24, () => 'Escala: ' + (this.opcoes.modo === 'inteira' ? 'inteira' : 'cheia'), () => {
      this.opcoes.modo = this.opcoes.modo === 'inteira' ? 'preencher' : 'inteira';
      this.aplicar();
      this.scene.restart({ opcoes: this.opcoes, aplicar: this.aplicar });
    });
    this.botao(l / 2, 18, 92, 24, () => 'Tela: ' + PROPORCOES[this.opcoes.proporcao][0], () => {
      this.opcoes.proporcao = (this.opcoes.proporcao + 1) % PROPORCOES.length;
      this.aplicar();
      this.scene.restart({ opcoes: this.opcoes, aplicar: this.aplicar });
    });
    this.botao(l - 52, 18, 92, 24, () => 'Tela cheia', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    }, 'pointerup');
    this.botao(36, a - 36, 48, 48, () => 'A');
    this.botao(l - 36, a - 36, 48, 48, () => 'B');
  }

  botao(x, y, l, a, rotulo, acao, evento = 'pointerdown') {
    const fundo = this.add.rectangle(x, y, l, a, 0x4a2633).setStrokeStyle(1, 0xc9a45c).setInteractive();
    this.add.text(x, y, rotulo(), { fontFamily: 'sans-serif', fontSize: '11px', color: '#fff' }).setOrigin(0.5);
    const soltar = () => fundo.setFillStyle(0x4a2633);
    fundo.on('pointerdown', () => {
      fundo.setFillStyle(0xc9702f);
      this.toque = rotulo();
    });
    fundo.on('pointerup', soltar).on('pointerout', soltar);
    if (acao) fundo.on(evento, acao);
  }

  update() {
    const { width, height, zoom } = this.scale;
    const dpr = window.devicePixelRatio || 1;
    this.info.setText([
      `The Wanderer ${JOGO.versao} | Phaser ${Phaser.VERSION}`,
      `Jogo: ${width}x${height} | escala física: ${(zoom * dpr).toFixed(2)}`,
      `Janela: ${window.innerWidth}x${window.innerHeight} | dpr ${dpr.toFixed(2)}`,
      `FPS: ${Math.round(this.game.loop.actualFps)} | último toque: ${this.toque}`
    ]);
  }
}
