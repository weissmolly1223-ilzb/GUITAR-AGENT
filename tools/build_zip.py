#!/usr/bin/env python3
"""Build dist/guitar-teacher.zip, the skill for uploading to claude.ai (one folder named guitar-teacher at the top).

--page LINK adds the learner's own private teacher page, so a chat sends them straight there.
The link goes only into the zip, which git ignores."""
import argparse, pathlib, zipfile

p = argparse.ArgumentParser(description=__doc__)
p.add_argument("--page")
page = p.parse_args().page

root = pathlib.Path(__file__).resolve().parent.parent
src = root / "plugins/guitar-teacher/skills/guitar-teacher"
out = root / "dist/guitar-teacher.zip"
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(src.rglob("*")):
        if f.is_file() and "__pycache__" not in f.parts and not f.name.startswith("."):
            i = zipfile.ZipInfo("guitar-teacher/" + f.relative_to(src).as_posix(), (2026, 1, 1, 0, 0, 0))
            i.compress_type, i.external_attr = zipfile.ZIP_DEFLATED, 0o644 << 16
            z.writestr(i, f.read_bytes())
    if page:
        i = zipfile.ZipInfo("guitar-teacher/references/my-page.md", (2026, 1, 1, 0, 0, 0))
        i.external_attr = 0o644 << 16
        z.writestr(i, f"# The learner's own guitar teacher app\n\n{page}\n\nOpen it in a browser (Safari or Chrome), not inside the Claude phone app, so the microphone works.\n")
print(out, out.stat().st_size, "bytes")
