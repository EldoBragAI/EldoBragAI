"""Monta no Blender as quatro cenas descritas no roteiro."""
import math
from pathlib import Path

import bpy
from bpy_extras import anim_utils

from motor.roteiro import linha_do_tempo

FONTES = Path(__file__).parent.parent / "fontes"
LARGURA, ALTURA = 1080, 1920
ANGULO = math.radians(30)   # abertura vertical da câmera
DIST_TEXTO = 5              # legendas ficam presas a esta distância da câmera
DIST_CAMERA = 14
ALTURA_CAMERA = 2.6
LARGURA_UTIL = 0.84         # fração da tela; o resto é margem
ESPACO = 60                 # distância entre os cenários
LADO = 0.62                 # tamanho do bloco
TORRE_X = -0.55


class Montagem:
    def __init__(self, roteiro):
        self.r = roteiro
        self.lt = linha_do_tempo(roteiro)
        self.fps = roteiro["quadros_por_segundo"]
        self.legendas = []
        self.materiais = {}
        bpy.ops.wm.read_factory_settings(use_empty=True)
        self.scene = bpy.context.scene
        self.titulo = bpy.data.fonts.load(str(FONTES / "Anton-Regular.ttf"))
        self.apoio = bpy.data.fonts.load(str(FONTES / "Montserrat-ExtraBold.ttf"))

    # --- utilidades ---------------------------------------------------------
    def quadro(self, t):
        return round(t * self.fps) + 1

    def cor(self, nome):
        """Converte a cor da tela (sRGB) para a linear, usada pelo Blender."""
        c = self.r["cores"][nome].lstrip("#")
        v = [int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)]
        return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in v) + (1,)

    def material(self, nome, luz=False):
        """luz=True mantém a cor exata do site, sem sombra: usado nas legendas."""
        if (nome, luz) not in self.materiais:
            m = bpy.data.materials.new(f"{nome}{'-luz' if luz else ''}")
            m.use_nodes = True
            nos = m.node_tree.nodes
            nos.clear()
            tinta = nos.new("ShaderNodeEmission" if luz else "ShaderNodeBsdfDiffuse")
            tinta.inputs["Color"].default_value = self.cor(nome)
            saida = nos.new("ShaderNodeOutputMaterial")
            m.node_tree.links.new(tinta.outputs[0], saida.inputs["Surface"])
            self.materiais[nome, luz] = m
        return self.materiais[nome, luz]

    def animar(self, obj, campo, chaves):
        """chaves: [(tempo, valor, interpolação até a próxima chave)]"""
        for t, valor, _ in chaves:
            setattr(obj, campo, valor)
            obj.keyframe_insert(campo, frame=self.quadro(t))
        bag = anim_utils.animdata_get_channelbag_for_assigned_slot(obj.animation_data)
        modos = {self.quadro(t): modo for t, _, modo in chaves}
        for curva in bag.fcurves:
            if curva.data_path == campo:
                for k in curva.keyframe_points:
                    k.interpolation = modos.get(round(k.co.x), k.interpolation)
                    k.easing = "EASE_OUT" if k.interpolation in ("BACK", "BOUNCE") else "AUTO"

    def surgir(self, obj, t, sumir=None):
        chaves = [(t, (0.001,) * 3, "BACK"), (t + 0.4, (1,) * 3, "CONSTANT")]
        if sumir is not None:
            chaves[-1] = (t + 0.4, (1,) * 3, "CONSTANT")
            chaves.append((sumir, (0.001,) * 3, "CONSTANT"))
        self.animar(obj, "scale", chaves)

    def novo(self, nome, dados, material, pai=None):
        o = bpy.data.objects.new(nome, dados)
        self.scene.collection.objects.link(o)
        if material:
            dados.materials.append(material)
        o.parent = pai
        return o

    def texto(self, conteudo, fonte, altura, material, largura_max, volume=0.0, pai=None):
        d = bpy.data.curves.new("texto", "FONT")
        d.body, d.font, d.size = conteudo, fonte, altura
        d.align_x, d.align_y = "CENTER", "CENTER"
        d.space_line = 1.1
        d.extrude, d.bevel_depth = volume, volume * 0.06
        if volume:
            d.space_character = 1.06   # o relevo engorda as letras
        o = self.novo(conteudo, d, material, pai)
        bpy.context.view_layer.update()
        if o.dimensions.x > largura_max:
            d.size *= largura_max / o.dimensions.x
        return o

    # --- peças --------------------------------------------------------------
    def cenario(self, nome, indice, material=None):
        x = indice * ESPACO
        inicio, fim = self.lt["cenas"][nome]
        # Chão e parede em uma só folha curva, para não aparecer a quina.
        perfil = [(-20, 0)] + [(5 + 4 * math.sin(a), 4 - 4 * math.cos(a))
                               for a in (math.radians(g) for g in range(0, 91, 6))] + [(9, 30)]
        malha = bpy.data.meshes.new("fundo")
        vert = [(x + lado, y, z) for y, z in perfil for lado in (-25, 25)]
        malha.from_pydata(vert, [], [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(len(perfil) - 1)])
        malha.shade_smooth()
        self.novo(f"fundo-{nome}", malha, self.material(self.r[nome]["fundo"]))

        dados = bpy.data.cameras.new(nome)
        dados.sensor_fit = "VERTICAL"
        dados.angle = ANGULO
        cam = self.novo(f"camera-{nome}", dados, None)
        cam.rotation_euler = (math.pi / 2, 0, 0)
        # Aproximação leve: mantém movimento sem atrapalhar a leitura.
        self.animar(cam, "location", [(inicio, (x, -DIST_CAMERA - 0.5, ALTURA_CAMERA), "LINEAR"),
                                      (fim, (x, -DIST_CAMERA, ALTURA_CAMERA), "LINEAR")])
        marca = self.scene.timeline_markers.new(nome, frame=self.quadro(inicio))
        marca.camera = cam
        if self.scene.camera is None:
            self.scene.camera = cam
        return x, inicio, fim, cam

    def legenda(self, cam, conteudo, y, tamanho, cor, t, sumir=None, fonte=None):
        """y e tamanho são frações da altura da tela (y=0 embaixo, 1 em cima)."""
        alt = 2 * DIST_TEXTO * math.tan(ANGULO / 2)
        larg = alt * LARGURA / ALTURA
        o = self.texto(conteudo, fonte or self.titulo, tamanho * alt,
                       self.material(cor, luz=True), larg * LARGURA_UTIL, pai=cam)
        o.location = (0, (y - 0.5) * alt, -DIST_TEXTO)
        self.surgir(o, t, sumir)
        self.legendas.append(o)
        return o

    def bloco(self, conteudo, cor, cor_texto):
        malha = bpy.data.meshes.new("bloco")
        m = LADO / 2
        v = [(a, b, c) for a in (-m, m) for b in (-m, m) for c in (-m, m)]
        malha.from_pydata(v, [], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)])
        o = self.novo("bloco", malha, self.material(cor))
        o.scale = (1.7, 1, 1)
        chanfro = o.modifiers.new("chanfro", "BEVEL")
        chanfro.width, chanfro.segments = 0.05, 3
        rotulo = self.texto(conteudo, self.titulo, 0.66, self.material(cor_texto, luz=True), 0.9, pai=o)
        rotulo.scale = (1 / 1.7, 1, 1)
        rotulo.rotation_euler = (math.pi / 2, 0, 0)
        rotulo.location = (0, -m - 0.01, 0)
        return o

    # --- cenas --------------------------------------------------------------
    def gancho(self):
        c = self.r["gancho"]
        x, t0, _, cam = self.cenario("gancho", 0)
        self.legenda(cam, c["abertura"], 0.80, 0.042, "azul", t0, fonte=self.apoio)
        n = len(c["titulo"])
        passo = min(1.35, 4.05 / n)
        for i, linha in enumerate(c["titulo"]):
            o = self.texto(linha, self.titulo, passo * 1.12, self.material("azul"), 3.3, volume=0.16)
            o.rotation_euler = (math.pi / 2, 0, 0)
            o.location = (x, 0, 0.62 + passo * (n - 1 - i))
            t = t0 + 0.25 + 0.4 * i
            self.surgir(o, t)
            if i == n - 1:
                self.animar(o, "rotation_euler", [(t + 0.8, (math.pi / 2, 0, 0), "BOUNCE"),
                                                  (t + 1.6, (math.pi / 2, math.radians(9), 0), "CONSTANT")])

    def explicacao(self):
        x, t0, fim, cam = self.cenario("explicacao", 1)
        for i, p in enumerate(self.lt["passos"]):
            # Um quadro a menos: a legenda antiga some antes de a nova surgir.
            some = p["fim"] - 1 / self.fps
            self.legenda(cam, p["titulo"], 0.835, 0.115, "laranja", p["inicio"], some)
            self.legenda(cam, p["legenda"], 0.75, 0.04, "branco", p["inicio"] + 0.12, some, self.apoio)

        eventos = self.lt["eventos"]
        torre = []
        for e in eventos:
            t = e["tempo"]
            z = LADO * (len(torre) + 0.5)
            # Os blocos entram pelos lados: por cima, passariam atrás das legendas.
            if e["tipo"] == "acerto":
                b = self.bloco("+1", "laranja", "azul")
                self.animar(b, "location", [(t - 0.55, (x - 5, 0, z + 0.4), "BEZIER"),
                                            (t - 0.15, (x + TORRE_X, 0, z + 0.4), "BOUNCE"),
                                            (t + 0.2, (x + TORRE_X, 0, z), "CONSTANT")])
                torre.append(b)
            elif e["tipo"] == "erro":
                alvo, z = torre.pop(), LADO * (len(torre) + 0.5)
                b = self.bloco("−1", "branco", "azul")
                self.animar(b, "location", [(t - 0.45, (x + 5, -0.1, z + 0.5), "LINEAR"),
                                            (t, (x + TORRE_X + 1.1, 0, z + 0.06), "LINEAR"),
                                            (t + 0.5, (x + TORRE_X - 5, 0, z + 0.06), "CONSTANT")])
                self.animar(alvo, "location", [(t, (x + TORRE_X, 0, z), "LINEAR"),
                                               (t + 0.35, (x + TORRE_X - 5, -1, z + 0.5), "CONSTANT")])
                self.animar(alvo, "rotation_euler", [(t, (0, 0, 0), "LINEAR"), (t + 0.35, (0, -2.5, 0.4), "CONSTANT")])
            else:
                # Chega perto do topo e vai embora: a torre continua igual.
                b = self.bloco("0", "ceu", "azul")
                perto = (x + TORRE_X, 0, z + 0.35)
                self.animar(b, "location", [(t - 0.45, (x - 5, 0, z + 0.35), "BEZIER"), (t + 0.4, perto, "CONSTANT"),
                                            (t + 1.7, perto, "BEZIER"), (t + 2.5, (x + 6, 0, z + 0.35), "CONSTANT")])

        self.placar(x, t0, fim, eventos)

    def placar(self, x, t0, fim, eventos):
        mudancas = [(t0, 0)]
        for e in eventos:
            if e["placar"] != mudancas[-1][1]:
                mudancas.append((e["tempo"], e["placar"]))
        px = x + 1.2
        for i, (t, valor) in enumerate(mudancas):
            o = self.texto(str(valor), self.titulo, 1.25, self.material("branco", luz=True), 1.2)
            o.rotation_euler = (math.pi / 2, 0, 0)
            o.location = (px, -0.4, 1.75)
            some = mudancas[i + 1][0] if i + 1 < len(mudancas) else None
            chaves = [(t0, True, "CONSTANT")] if t > t0 else []
            chaves.append((t, False, "CONSTANT"))
            if some is not None:
                chaves.append((some, True, "CONSTANT"))
            self.animar(o, "hide_render", chaves)
            if i:
                self.animar(o, "scale", [(t, (1.4,) * 3, "BEZIER"), (t + 0.25, (1,) * 3, "CONSTANT")])
        rotulo = self.texto("PONTOS", self.apoio, 0.24, self.material("branco", luz=True), 1.2)
        rotulo.rotation_euler = (math.pi / 2, 0, 0)
        rotulo.location = (px, -0.4, 0.95)

    def conclusao(self):
        c = self.r["conclusao"]
        x, t0, _, cam = self.cenario("conclusao", 2)
        for i, linha in enumerate(c["titulo"]):
            self.legenda(cam, linha, 0.84 - 0.088 * i, 0.108, "azul", t0 + 0.3 * i)
        self.legenda(cam, c["legenda"], 0.84 - 0.088 * len(c["titulo"]) + 0.01, 0.036, "azul", t0 + 1.4, fonte=self.apoio)
        # Folha de resposta com as duas bolhas vazias.
        for i, letra in enumerate("CE"):
            bpy.ops.mesh.primitive_torus_add(major_radius=0.62, minor_radius=0.09, major_segments=64, minor_segments=16)
            anel = bpy.context.object
            anel.data.shade_smooth()
            anel.data.materials.append(self.material("azul"))
            anel.location = (x - 0.85 + 1.7 * i, 0, 1.35)
            anel.rotation_euler = (math.pi / 2, 0, 0)
            t = self.texto(letra, self.titulo, 0.75, self.material("branco"), 1, volume=0.05, pai=anel)
            t.location = (0, 0, 0)
            self.surgir(anel, t0 + 0.9 + 0.2 * i)

    def chamada(self):
        c = self.r["chamada"]
        x, t0, _, cam = self.cenario("chamada", 3)
        for i, linha in enumerate(c["titulo"]):
            self.legenda(cam, linha, 0.82 - 0.088 * i, 0.108, "branco", t0 + 0.2 * i)
        base = 0.82 - 0.088 * len(c["titulo"])
        self.legenda(cam, c["canal"], base + 0.005, 0.032, "ceu", t0 + 0.5, fonte=self.apoio)
        self.legenda(cam, c["legenda"], base - 0.06, 0.046, "laranja", t0 + 0.8, fonte=self.apoio)
        for i, (dx, z) in enumerate([(-1.1, 0), (0, 0), (1.1, 0), (-0.55, 1), (0.55, 1), (0, 2)]):
            b = self.bloco("+1", "laranja", "azul")
            alvo = (x + dx, 0, LADO * (z + 0.5))
            # O bloco do meio entra pela direita, para não ultrapassar o da esquerda.
            t = t0 + 0.4 + 0.15 * i
            self.animar(b, "location", [(t, (x + (5 if dx >= 0 else -5), 0, alvo[2]), "BEZIER"), (t + 0.5, alvo, "CONSTANT")])

    def luz_e_qualidade(self):
        mundo = bpy.data.worlds.new("mundo")
        mundo.use_nodes = True
        mundo.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
        mundo.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.55
        self.scene.world = mundo
        sol = bpy.data.lights.new("sol", "SUN")
        sol.energy, sol.angle = 2.3, math.radians(12)
        o = self.novo("sol", sol, None)
        o.rotation_euler = (math.radians(52), 0, math.radians(28))

        s, r = self.scene, self.scene.render
        r.engine = "CYCLES"
        s.cycles.device = "CPU"
        # Cena simples: 8 amostras com limpeza de ruído bastam e são 4x mais rápidas que 24.
        s.cycles.samples = 8
        s.cycles.use_denoising = True
        s.cycles.denoising_quality = "FAST"
        s.cycles.denoising_prefilter = "FAST"
        s.cycles.max_bounces = 1
        r.use_persistent_data = True
        r.resolution_x, r.resolution_y, r.resolution_percentage = LARGURA, ALTURA, 100
        r.fps = self.fps
        s.view_settings.view_transform = "Standard"   # preserva as cores do site
        s.frame_start, s.frame_end = 1, self.quadro(self.lt["total"]) - 1


def montar(roteiro):
    m = Montagem(roteiro)
    m.gancho()
    m.explicacao()
    m.conclusao()
    m.chamada()
    m.luz_e_qualidade()
    return m
