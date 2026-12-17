# Arquitetura (resumo; o documento completo está no chat do projeto)

- Phaser 4.3.0 fixo, JavaScript com módulos ES, GitHub Pages.
- `core/` não conhece módulos; cada sistema futuro será um módulo em `src/modules/`.
- Módulos conversam por eventos e serviços; escolhas viram "fatos".
- Save versionado, com migrações, cópias, exportação e importação.
- Base 480x270; a visão cresce em telas largas, sem esticar.
- Uma fase só começa quando a anterior é aprovada.
