#!/usr/bin/env python3
"""Build dist/guitar-teacher.zip, the skill for uploading to claude.ai (one folder named guitar-teacher at the top)."""
import pathlib, zipfile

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
print(out, out.stat().st_size, "bytes")
