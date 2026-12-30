# Vídeos com código e Blender

O texto, os tempos e as cores de cada vídeo ficam em `<pasta>/roteiro.toml`. A animação fica em `motor/` e se ajusta ao roteiro.

## Preparar o computador (uma vez)

Instale o Python 3.13 e o FFmpeg. O programa Blender não é necessário: ele vem como módulo do Python.

    cd videos
    python -m pip install -r requisitos.txt

## Gerar

    python gerar.py chutar-custa-ponto conferir   # imagens paradas
    python gerar.py chutar-custa-ponto previa     # vídeo pequeno, para ver o movimento
    python gerar.py chutar-custa-ponto video      # vídeo final, 1080x1920

Os arquivos saem em `saida/` e não vão para o Git. Se a geração parar no meio, repita o comando: ela continua de onde parou.

## Fazer outro vídeo

Copie a pasta `chutar-custa-ponto`, dê outro nome e edite o `roteiro.toml`. O modelo atual serve para temas de ganhar e perder pontos. Outra animação pede mudança em `motor/cena.py`.

## Testes

    python -m pytest testes

As fontes Anton e Montserrat usam a licença SIL Open Font License 1.1 (openfontlicense.org).
