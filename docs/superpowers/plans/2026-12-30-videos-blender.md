# Plano: vídeos com código e Blender

**Spec:** `docs/superpowers/specs/2026-12-30-videos-blender-design.md`
**Tecnologia:** Python 3.13, bpy 5.3.1, Cycles (CPU), FFmpeg, pytest.
**Execução:** direta, nesta sessão.

## Pontos de atenção
- Texto maior que a tela: reduzir até caber.
- Erro sem bloco na torre: recusar o roteiro com mensagem clara.
- Renderização interrompida: retomar do quadro em que parou.
- Roteiro alterado: não reaproveitar quadros da versão anterior.
- Acentos: conferir nas imagens.

## Tarefas
- [x] 1. `motor/roteiro.py`: `carregar(caminho) -> dict` valida; `linha_do_tempo(roteiro) -> dict` calcula início, fim e placar. Testes em `testes/test_roteiro.py`.
- [x] 2. `motor/cena.py`: `montar(roteiro)` cria as quatro cenas. Teste: todo texto cabe na largura útil.
- [x] 3. `gerar.py <pasta> conferir|previa|video`: imagens de conferência, prévia leve ou quadros e MP4.
- [ ] 4. Conferir as imagens e enviá-las ao usuário. **Parar para aprovação.**
- [ ] 5. Após o sim: gerar o MP4 e verificar duração, tamanho e quadros.
