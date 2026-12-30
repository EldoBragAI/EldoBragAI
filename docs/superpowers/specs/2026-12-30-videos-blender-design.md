# Vídeos do canal feitos com código e Blender

**Aprovado em 30/12/2026.** Para o canal Direito Digital Explicado e a divulgação do preparatório ANPD.

## Objetivo
Gerar Shorts a partir de um roteiro editável, sem abrir o Blender. O primeiro é "Na prova do Cebraspe, chutar custa ponto": 1080×1920, cerca de 30 s.

## Cenas
1. Gancho (0 a 4 s): título em 3D.
2. Explicação (4 a 20 s): blocos sobem a cada acerto; um erro derruba um; item em branco não muda a torre.
3. Conclusão (20 a 26 s): "Na dúvida, avalie deixar em branco."
4. Chamada (26 a 30 s): canal e curso.

## Regras
- Cores e fontes do site (Anton e Montserrat; #ff9420, #10233f, #7fd4ff, #fff1dd).
- Textos, tempos e cores ficam no roteiro, fora do código da animação.
- Primeira versão só com legendas; a narração entra depois de aprovada a imagem.
- Imagens de cada cena são aprovadas antes de gerar o vídeo completo.
- Tudo em `videos/`; o site não muda.

## Abordagens
- **Blender como módulo Python, Cycles no processador (escolhida):** roda aqui e no computador do usuário, e é repetível. É mais lenta.
- **EEVEE:** mais rápido com placa de vídeo, mas não inicia neste ambiente.
- **Animação 2D em HTML:** mais rápida, porém não usa o Blender, que foi o pedido.

## Fora do escopo
Narração, trilha, publicação no YouTube e cenas realistas.
