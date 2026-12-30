"""Gera as imagens de conferência, a prévia ou o vídeo final.

    python gerar.py chutar-custa-ponto conferir   (imagens paradas)
    python gerar.py chutar-custa-ponto previa     (vídeo pequeno, para ver o movimento)
    python gerar.py chutar-custa-ponto video
"""
import argparse
import hashlib
import shutil
import subprocess
import sys
from pathlib import Path

from motor.roteiro import ErroRoteiro, carregar, linha_do_tempo

AQUI = Path(__file__).parent


def versao(roteiro):
    """Muda quando o roteiro ou a animação mudam, para não misturar quadros antigos."""
    h = hashlib.sha256()
    for arq in [roteiro, *sorted((AQUI / "motor").glob("*.py")), *sorted((AQUI / "fontes").glob("*.ttf"))]:
        h.update(arq.read_bytes())
    return h.hexdigest()[:10]


def tempos_de_conferencia(lt):
    c = lt["cenas"]
    # Erro e branco são conferidos no momento da ação, não só no resultado.
    acoes = [e["tempo"] + d for e in lt["eventos"] for tipo, d in (("erro", 0.1), ("branco", 1)) if e["tipo"] == tipo]
    return sorted([c["gancho"][1] - 0.5] + acoes + [p["fim"] - 0.3 for p in lt["passos"]]
            + [c["conclusao"][1] - 1, c["chamada"][1] - 1])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pasta", help="pasta do vídeo, com o arquivo roteiro.toml")
    ap.add_argument("modo", choices=["conferir", "previa", "video"])
    ap.add_argument("--tempos", type=float, nargs="+", help="segundos a conferir")
    a = ap.parse_args()
    arq = AQUI / a.pasta / "roteiro.toml"
    try:
        roteiro = carregar(arq)
    except FileNotFoundError:
        sys.exit(f"Não encontrei {arq}")
    except ErroRoteiro as e:
        sys.exit(f"Corrija o roteiro: {e}")
    if a.modo != "conferir" and not shutil.which("ffmpeg"):
        sys.exit("Instale o FFmpeg para montar o vídeo.")

    import bpy
    from motor.cena import montar
    montar(roteiro)
    render = bpy.context.scene.render
    render.image_settings.file_format = "PNG"
    saida = AQUI / "saida" / Path(a.pasta).name
    saida.mkdir(parents=True, exist_ok=True)

    if a.modo == "conferir":
        for t in a.tempos or tempos_de_conferencia(linha_do_tempo(roteiro)):
            bpy.context.scene.frame_set(round(t * roteiro["quadros_por_segundo"]) + 1)
            render.filepath = str(saida / f"conferir-{t:05.2f}s.png")
            bpy.ops.render.render(write_still=True)
        return

    fps, nome = roteiro["quadros_por_segundo"], saida.name
    if a.modo == "previa":
        # Um terço do tamanho e metade dos quadros: serve só para aprovar o ritmo.
        render.resolution_x, render.resolution_y = 360, 640
        bpy.context.scene.frame_step = 2
        fps, nome = fps / 2, f"{nome}-previa"
    video = saida / f"{nome}.mp4"
    quadros = saida / f"quadros-{a.modo}-{versao(arq)}"
    prontos = sorted(quadros.glob("*.png"), key=lambda p: p.stat().st_mtime)
    if prontos:
        prontos[-1].unlink()   # o último pode ter ficado pela metade
    render.use_overwrite = False
    render.filepath = str(quadros / "q####")
    bpy.ops.render.render(animation=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(fps),
                    "-pattern_type", "glob", "-i", str(quadros / "q*.png"), "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p",
                    "-vf", "scale=out_color_matrix=bt709:out_range=tv",
                    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                    "-movflags", "+faststart", str(video)], check=True)
    print(f"Vídeo pronto: {video}")


if __name__ == "__main__":
    main()
