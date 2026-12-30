import pytest
pytest.importorskip("bpy")
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

from motor.cena import montar
from motor.roteiro import carregar
from test_roteiro import ROTEIRO


def conferir_margens(m):
    for o in m.legendas:
        t = o.animation_data
        bpy.context.scene.frame_set(max(int(k.co.x) for c in _curvas(o) for k in c.keyframe_points if k.co.y > 0.9))
        for canto in o.bound_box:
            p = world_to_camera_view(bpy.context.scene, o.parent, o.matrix_world @ Vector(canto))
            assert 0.07 < p.x < 0.93, o.name
            assert 0.2 < p.y < 0.92, o.name


def _curvas(o):
    from bpy_extras import anim_utils
    return [c for c in anim_utils.animdata_get_channelbag_for_assigned_slot(o.animation_data).fcurves if c.data_path == "scale"]


def test_legendas_do_roteiro_cabem_na_tela():
    m = montar(carregar(ROTEIRO))
    assert len(m.legendas) == 1 + 8 + 4 + 4
    conferir_margens(m)
    assert bpy.context.scene.frame_end == 900


def test_texto_longo_diminui_ate_caber():
    r = carregar(ROTEIRO)
    r["conclusao"]["legenda"] = "Uma legenda muito mais comprida do que a tela do celular comporta em uma linha"
    r["explicacao"]["passos"][0]["titulo"] = "CENTO E VINTE ITENS DE CERTO OU ERRADO"
    conferir_margens(montar(r))


def test_torre_termina_com_os_blocos_do_placar():
    m = montar(carregar(ROTEIRO))
    bpy.context.scene.frame_set(m.quadro(19.5))
    x = 60
    na_torre = [o for o in bpy.data.objects if o.name.startswith("bloco") and abs(o.matrix_world.translation.x - x + 0.55) < 0.01 and o.matrix_world.translation.z < 4]
    assert len(na_torre) == m.lt["eventos"][-1]["placar"] == 4


def test_blocos_nunca_passam_atras_do_texto():
    r = carregar(ROTEIRO)
    r["explicacao"]["passos"][1]["quantidade"] = 6   # torre mais alta permitida
    m = montar(r)
    s = bpy.context.scene
    blocos = [o for o in bpy.data.objects if o.name.startswith("bloco")]
    for cena, limite in (("explicacao", 0.73), ("chamada", 0.55)):
        cam = bpy.data.objects[f"camera-{cena}"]
        inicio, fim = m.lt["cenas"][cena]
        for q in range(m.quadro(inicio), m.quadro(fim)):
            s.frame_set(q)
            for b in blocos:
                pontos = [world_to_camera_view(s, cam, b.matrix_world @ Vector(c)) for c in b.bound_box]
                if max(p.x for p in pontos) > 0 and min(p.x for p in pontos) < 1:
                    assert max(p.y for p in pontos) < limite, f"{cena}, quadro {q}"


def test_blocos_da_chamada_nao_se_atravessam():
    m = montar(carregar(ROTEIRO))
    s = bpy.context.scene
    inicio, fim = m.lt["cenas"]["chamada"]
    s.frame_set(m.quadro(fim) - 1)
    blocos = [o for o in bpy.data.objects if o.name.startswith("bloco") and abs(o.matrix_world.translation.x - 180) < 3]
    assert len(blocos) == 6
    for q in range(m.quadro(inicio), m.quadro(fim)):
        s.frame_set(q)
        pos = [b.matrix_world.translation.copy() for b in blocos]
        for i, a in enumerate(pos):
            for b in pos[i + 1:]:
                na_tela = abs(a.x - 180) < 3 or abs(b.x - 180) < 3
                assert not (na_tela and abs(a.z - b.z) < 0.1 and abs(a.x - b.x) < 1.05), f"quadro {q}"
