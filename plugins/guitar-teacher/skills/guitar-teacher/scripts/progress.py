#!/usr/bin/env python3
"""Keep a guitar progress record on this computer (~/.guitar-teacher/progress.json).

  show                          level, what is due, what comes next
  level LEVEL                   never, beginner, intermediate or advanced
  add NAME [--goal BPM]         add a skill, first review tomorrow
  review NAME clean|shaky|lost [--bpm N] [--hard TEXT]
  session MINUTES [--win T] [--hard T] [--next T]
  prefs [--goals T] [--likes T] [--left yes|no]
  export                        print a progress code for the lesson page
  import FILE|-                 combine a progress code or file with this record
"""
import argparse, datetime as dt, json, os, pathlib, re, sys, tempfile, time

LEVELS = ["never", "beginner", "intermediate", "advanced"]
DAYS = [1, 2, 4, 7, 14, 30]
now = lambda: int(time.time() * 1000)
today = lambda: dt.date.today().isoformat()
plus = lambda d, n: (dt.date.fromisoformat(d) + dt.timedelta(days=n)).isoformat()


def path():
    return pathlib.Path(os.environ.get("GUITAR_TEACHER_HOME", pathlib.Path.home() / ".guitar-teacher")) / "progress.json"


def blank():
    return dict(v=1, level=None, levelAt=0, resetAt=0, skills={}, sessions={}, units={}, prefs={"left": False}, prefsAt=0, next="", nextAt=0)


def load():
    p = path()
    if not p.exists():
        return blank()
    try:
        return {**blank(), **json.loads(p.read_text("utf-8"))}
    except ValueError:
        raise SystemExit(f"{p} is damaged. Move it aside, then import your last progress code.")


def save(s):
    p = path()
    p.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=p.parent)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump(s, f, ensure_ascii=False, indent=1)
    os.replace(tmp, p)


def slug(t):
    t = re.sub(r"(?<![a-z])([a-g])[#♯]", r"\1-sharp ", t.lower())
    t = re.sub(r"(?<![a-z])([a-g])♭", r"\1-flat ", t)
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:40] or "skill"


def find(s, name):
    """Id of a saved skill. Goes by its name, because older records and the lesson page leave ♯ and ♭ out of ids."""
    return next((k for k, v in s["skills"].items() if not v.get("gone") and slug(v["name"]) == slug(name)), None)


def merge(a, b):
    r, cut = blank(), max(a["resetAt"], b["resetAt"])
    r["resetAt"] = cut
    live = lambda t: t > cut or not cut
    for x in sorted((a, b), key=lambda x: x["levelAt"]):
        if x["level"] in LEVELS and live(x["levelAt"]):
            r["level"], r["levelAt"] = x["level"], x["levelAt"]
    n = max((a, b), key=lambda x: x["prefsAt"]); r["prefs"], r["prefsAt"] = n["prefs"], n["prefsAt"]
    n = max((a, b), key=lambda x: x["nextAt"])
    if live(n["nextAt"]):
        r["next"], r["nextAt"] = n["next"], n["nextAt"]
    for part in ("skills", "sessions", "units"):
        for x in (a, b):
            for k, v in x[part].items():
                if live(v.get("at", 0)) and (k not in r[part] or v.get("at", 0) > r[part][k].get("at", 0)):
                    r[part][k] = v
    return r


def show(s):
    if not s["level"]:
        return print("No level saved yet. Ask the level question.")
    live = {k: v for k, v in s["skills"].items() if not v.get("gone")}
    due = sorted((v for v in live.values() if v["due"] <= today()), key=lambda v: v["due"])
    print(f"Level: {s['level']}\nNext: {s['next'] or '-'}\nPrefs: {json.dumps(s['prefs'], ensure_ascii=False)}\nDue today:")
    bits = lambda v: "".join([f", {v['bpm']:g} bpm" if v.get("bpm") else "", f", goal {v['goal']:g}" if v.get("goal") else "", f", hard: {v['hard']}" if v.get("hard") else ""])
    for v in due:
        print(f"  {v['name']} (since {v['due']}{bits(v)})")
    if not due:
        print("  nothing")
    print("Later:")
    for v in sorted((v for v in live.values() if v["due"] > today()), key=lambda v: v["due"]):
        print(f"  {v['name']} ({v['due']}{bits(v)})")
    for x in sorted(s["sessions"].values(), key=lambda x: x["at"])[-3:]:
        print(f"Session {x['date']}: {x['min']:g} min. Worked: {x.get('win') or '-'}. Hard: {x.get('hard') or '-'}")


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    c = p.add_subparsers(dest="cmd", required=True)
    c.add_parser("show"); c.add_parser("export")
    q = c.add_parser("level"); q.add_argument("level", choices=LEVELS)
    q = c.add_parser("add"); q.add_argument("name"); q.add_argument("--goal", type=float)
    q = c.add_parser("review"); q.add_argument("name"); q.add_argument("rating", choices=["clean", "shaky", "lost"]); q.add_argument("--bpm", type=float); q.add_argument("--hard")
    q = c.add_parser("session"); q.add_argument("minutes", type=float); q.add_argument("--win", default=""); q.add_argument("--hard", default=""); q.add_argument("--next")
    q = c.add_parser("prefs"); q.add_argument("--goals"); q.add_argument("--likes"); q.add_argument("--left", choices=["yes", "no"])
    q = c.add_parser("import"); q.add_argument("file")
    a = p.parse_args(argv)
    s, t = load(), now()
    if a.cmd == "show":
        return show(s)
    if a.cmd == "export":
        return print("GUITAR-PROGRESS " + json.dumps(s, ensure_ascii=False))
    if a.cmd == "level":
        s["level"], s["levelAt"] = a.level, t
    elif a.cmd == "add":
        if find(s, a.name):
            raise SystemExit("That skill is already there. Use review.")
        k = slug(a.name)
        while k in s["skills"] and not s["skills"][k].get("gone"):
            k += "-2"
        s["skills"][k] = {"name": a.name[:60], "box": 0, "last": today(), "due": plus(today(), 1), "at": t, **({"goal": a.goal} if a.goal else {})}
    elif a.cmd == "review":
        v = s["skills"].get(find(s, a.name))
        if not v:
            raise SystemExit("No such skill. Names: " + ", ".join(x["name"] for x in s["skills"].values() if not x.get("gone")))
        v["box"] = {"clean": min(5, v["box"] + 1), "shaky": v["box"], "lost": max(0, v["box"] - 2)}[a.rating]
        v.update(last=today(), due=plus(today(), DAYS[v["box"]]), at=t)
        if a.bpm: v["bpm"] = a.bpm
        if a.hard: v["hard"] = a.hard[:200]
    elif a.cmd == "session":
        s["sessions"][f"s{t}"] = {"date": today(), "min": a.minutes, "win": a.win[:200], "hard": a.hard[:200], "at": t}
        if a.next: s["next"], s["nextAt"] = a.next[:200], t
    elif a.cmd == "prefs":
        for k in ("goals", "likes"):
            if getattr(a, k): s["prefs"][k] = getattr(a, k)[:300]
        if a.left: s["prefs"]["left"] = a.left == "yes"
        s["prefsAt"] = t
    elif a.cmd == "import":
        x = sys.stdin.read() if a.file == "-" else pathlib.Path(a.file).read_text("utf-8")
        try:
            o = json.loads(x[x.index("{"):x.rindex("}") + 1])
            assert o.get("v") == 1 and isinstance(o.get("skills"), dict)
        except (ValueError, AssertionError):
            raise SystemExit("That is not a progress code.")
        s = merge(s, {**blank(), **o})
    save(s)
    show(s)


if __name__ == "__main__":
    main()
