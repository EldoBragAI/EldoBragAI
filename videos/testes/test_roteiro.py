import copy
import sys
from pathlib import Path

import pytest

RAIZ = Path(__file__).parent.parent
sys.path.insert(0, str(RAIZ))
from motor.roteiro import ErroRoteiro, carregar, linha_do_tempo, validar

ROTEIRO = RAIZ / "chutar-custa-ponto" / "roteiro.toml"


@pytest.fixture
def r():
    return copy.deepcopy(carregar(ROTEIRO))


def test_cenas_seguem_os_tempos_aprovados(r):
    cenas = linha_do_tempo(r)["cenas"]
    assert cenas == {"gancho": (0, 4), "explicacao": (4, 20), "conclusao": (20, 26), "chamada": (26, 30)}


def test_acerto_soma_erro_tira_e_branco_nao_muda(r):
    placares = [(e["tipo"], e["placar"]) for e in linha_do_tempo(r)["eventos"]]
    assert placares == [("acerto", n) for n in range(1, 6)] + [("erro", 4), ("branco", 4)]


def test_eventos_ficam_dentro_do_passo(r):
    lt = linha_do_tempo(r)
    for e in lt["eventos"]:
        p = lt["passos"][e["passo"]]
        assert p["inicio"] < e["tempo"] < p["fim"] - 0.5


def test_erro_sem_bloco_e_recusado(r):
    r["explicacao"]["passos"] = [{"tipo": "erro", "duracao": 3, "titulo": "X", "legenda": "Y"}]
    with pytest.raises(ErroRoteiro, match="não há bloco"):
        validar(r)


@pytest.mark.parametrize("mudar, trecho", [
    (lambda r: r["gancho"].pop("titulo"), "titulo"),
    (lambda r: r["gancho"].update(duracao=0), "duracao"),
    (lambda r: r["gancho"].update(fundo="roxo"), "roxo"),
    (lambda r: r["cores"].update(azul="azul"), "azul"),
    (lambda r: r["cores"].pop("ceu"), "ceu"),
    (lambda r: r["explicacao"]["passos"][1].update(tipo="certo"), "certo"),
    (lambda r: r["explicacao"]["passos"][1].update(quantidade=9), "6 blocos"),
])
def test_erro_de_preenchimento_diz_onde_esta(r, mudar, trecho):
    mudar(r)
    with pytest.raises(ErroRoteiro, match=trecho):
        validar(r)
