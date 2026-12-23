#!/usr/bin/env python3
"""Put the parts in app/ together into the one page the skill ships.

app/lessons.js   the words of every lesson
app/engine.js    listening, judging and the exercises
app/core.js      music theory, progress and review dates
app/notation.js  sheet music and tab
app/chat.js      the conversation, tuner, sound and pictures
"""
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
rd = lambda n: (root / "app" / n).read_text(encoding="utf-8")
out = root / "plugins/guitar-teacher/skills/guitar-teacher/assets/guitar-studio.html"
page = rd("page.html")
for mark, text in (("/*CSS*/", rd("style.css")), ("/*CORE*/", rd("core.js")), ("/*COURSE*/", rd("engine.js").replace("//LESSONS", rd("lessons.js"))), ("/*CHAT*/", rd("chat.js").replace("//NOTATION", rd("notation.js")))):
    assert page.count(mark) == 1, mark
    page = page.replace(mark, text.strip())
out.write_text(page, encoding="utf-8")
print(out, len(page.encode()), "bytes")
