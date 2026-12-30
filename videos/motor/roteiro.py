"""Lê o roteiro, confere o preenchimento e calcula os tempos. Não depende do Blender."""
import re
import tomllib

MAX_BLOCOS = 6
CORES = ("laranja", "azul", "branco", "ceu", "areia")
CAMPOS = {
    "gancho": ("duracao", "fundo", "abertura", "titulo"),
    "explicacao": ("fundo", "passos"),
    "conclusao": ("duracao", "fundo", "titulo", "legenda"),
    "chamada": ("duracao", "fundo", "titulo", "legenda", "canal"),
}


class ErroRoteiro(ValueError):
    pass


def carregar(caminho):
    with open(caminho, "rb") as f:
        try:
            roteiro = tomllib.load(f)
        except tomllib.TOMLDecodeError as e:
            raise ErroRoteiro(f"{caminho}: não consegui ler o arquivo ({e})") from e
    validar(roteiro)
    return roteiro


def _exigir(bloco, campos, onde):
    for campo in campos:
        if bloco.get(campo) in (None, "", []):
            raise ErroRoteiro(f"{onde}: falta preencher '{campo}'")
    if "duracao" in campos:
        d = bloco["duracao"]
        if not isinstance(d, (int, float)) or d < 1:
            raise ErroRoteiro(f"{onde}: 'duracao' precisa ser de pelo menos 1 segundo")


def validar(roteiro):
    _exigir(roteiro, ("quadros_por_segundo", "cores", *CAMPOS), "roteiro")
    _exigir(roteiro["cores"], CORES, "cores")
    for nome, cor in roteiro["cores"].items():
        if not re.fullmatch(r"#[0-9a-fA-F]{6}", str(cor)):
            raise ErroRoteiro(f"cores: '{nome}' precisa ter o formato #rrggbb")
    for cena, campos in CAMPOS.items():
        _exigir(roteiro[cena], campos, cena)
        if roteiro[cena]["fundo"] not in roteiro["cores"]:
            raise ErroRoteiro(f"{cena}: a cor de fundo '{roteiro[cena]['fundo']}' não está em [cores]")
        if "titulo" in campos and not isinstance(roteiro[cena]["titulo"], list):
            raise ErroRoteiro(f"{cena}: 'titulo' precisa ser uma lista de linhas entre colchetes")
    altura = 0
    for i, passo in enumerate(roteiro["explicacao"]["passos"], 1):
        onde = f"explicacao, passo {i}"
        _exigir(passo, ("tipo", "duracao", "titulo", "legenda"), onde)
        tipo, qtd = passo["tipo"], passo.get("quantidade", 1)
        if tipo not in ("texto", "acerto", "erro", "branco"):
            raise ErroRoteiro(f"{onde}: tipo '{tipo}' não existe")
        if not isinstance(qtd, int) or qtd < 1:
            raise ErroRoteiro(f"{onde}: 'quantidade' precisa ser um número inteiro a partir de 1")
        altura += {"acerto": qtd, "erro": -qtd}.get(tipo, 0)
        if altura > MAX_BLOCOS:
            raise ErroRoteiro(f"{onde}: a torre passa de {MAX_BLOCOS} blocos e sai da tela")
        if altura < 0:
            raise ErroRoteiro(f"{onde}: não há bloco na torre para o erro derrubar")


def linha_do_tempo(roteiro):
    t, cenas, passos, eventos, placar = 0, {}, [], [], 0
    for cena in CAMPOS:
        inicio = t
        if cena != "explicacao":
            t += roteiro[cena]["duracao"]
        else:
            for i, p in enumerate(roteiro[cena]["passos"]):
                qtd = 0 if p["tipo"] == "texto" else p.get("quantidade", 1)
                for n in range(qtd):
                    placar += {"acerto": 1, "erro": -1, "branco": 0}[p["tipo"]]
                    # Reserva o fim do passo para a pessoa ler o resultado.
                    tempo = t + p["duracao"] * (0.15 + 0.6 * n / qtd)
                    eventos.append({"tipo": p["tipo"], "tempo": tempo, "placar": placar, "passo": i})
                passos.append({**p, "inicio": t, "fim": t + p["duracao"]})
                t += p["duracao"]
        cenas[cena] = (inicio, t)
    return {"cenas": cenas, "passos": passos, "eventos": eventos, "total": t}
