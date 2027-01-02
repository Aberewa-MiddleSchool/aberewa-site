"""Build public Aberewa pages without the independent RODA game.
Keep the source intact; this changes only what the school's Pages build serves.
"""
from pathlib import Path
import re
import shutil
import sys

RETIRED_ROOT = {
    "capoeira-angola-game.html", "roda-family.html", "roda-scores.html",
    "jurema-higgins-android.html",
}
GAME_LINK = re.compile(
    r'<a\s+href="https://aberewamiddleschool\.org/(?:capoeira-angola-game\.html|RODA_mature\d*/)"[^>]*>Play RODA(?: Mature)?</a>',
    re.I,
)


def retired(path):
    top = path.parts[0]
    if top in RETIRED_ROOT or top == "roda" or top.startswith(("RODA_mature", "roda-")):
        return True
    if path.parts[:1] == ("games",):
        return len(path.parts) > 1 and (
            path.parts[1] in {"roda", "index.html", "roda-download.js"} or
            (path.parts[1] == "downloads" and len(path.parts) > 2 and
             path.parts[2].startswith("roda"))
        )
    return False


def build(root, dest):
    if dest.exists():
        raise FileExistsError(dest)
    def ignore(directory, names):
        rel = Path(directory).relative_to(root)
        return [name for name in names if name == ".git" or retired(rel / name)]
    shutil.copytree(root, dest, ignore=ignore)
    for p in dest.glob("*.html"):
        original = p.read_text(encoding="utf-8")
        revised = GAME_LINK.sub("", original)
        if revised != original:
            p.write_text(revised, encoding="utf-8")
    sitemap = dest / "sitemap.xml"
    if sitemap.is_file():
        original = sitemap.read_text(encoding="utf-8")
        revised = "\n".join(line for line in original.splitlines()
                            if not any(f"/{name}</loc>" in line for name in RETIRED_ROOT))
        sitemap.write_text(revised + "\n", encoding="utf-8")


if __name__ == "__main__":
    build(Path(__file__).resolve().parents[1], Path(sys.argv[1]).resolve())
