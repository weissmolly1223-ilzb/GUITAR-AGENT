# Progress: finding it, saving it, scheduling reviews

## Where it lives

Use the first of these that works. Never tell the learner that something was saved unless the save succeeded.

**A. Their lesson page on claude.ai (best, follows them to every device).** Possible when you have tools for the user's artifacts and their database: list or find artifacts, `db_whoami`, `db_get`, `db_write` (names may carry a prefix, or be called `read_db` and `write_db`).
1. Find their own artifact titled "Guitar Teacher". If there is none, publish one (`platforms.md`).
2. Get their id with `db_whoami`, then read the document `data/users/<id>/progress`.
3. To save, read the document again, change it, and write the whole document back with the version you just read. If it is refused because the version moved, read again and redo your change.

**B. A file on their computer (Claude Code).** `python3 <skill folder>/scripts/progress.py show`. It keeps `~/.guitar-teacher/progress.json`, outside any project. Run it with `--help` for the commands. Never save progress inside the skill folder or a repository.

**C. A progress code (works anywhere).** The learner taps **Lessons → Move or erase my progress → Copy progress code** in the lesson page and pastes it into the chat. At the end you give an updated code in a code block for them to keep, or to paste into **Lessons → Move or erase my progress → Bring it in**. If a new chat starts with no code and no tool, ask the level question. If they say they have studied before, ask for the code first.

If this app has memory, you may also remember the level and what comes next. Do not rely on it for dates and tempos.

## The record

One JSON object. In a code it follows the words `GUITAR-PROGRESS`.

```json
{"v":1,"level":"beginner","levelAt":1766448000000,"resetAt":0,
 "skills":{"em-to-am":{"name":"Em to Am","box":1,"last":"2026-01-10","due":"2026-01-12","at":1766448000000,"bpm":60,"goal":80,"hard":"string 1 goes dead"}},
 "sessions":{"s1766448000000":{"date":"2026-01-10","min":15,"win":"clean Em","hard":"late on Am","at":1766448000000}},
 "units":{"b1":{"at":1766448000000}},
 "prefs":{"left":false,"goals":"play by the campfire","likes":"folk"},"prefsAt":1766448000000,
 "next":"Em to Am at 64","nextAt":1766448000000}
```

- `level`: `never`, `beginner`, `intermediate` or `advanced`.
- `units`: lessons finished on the lesson page (n1 to n6, b1 to b6, i1 to i7, a1 to a6). The page offers the first unfinished one at their level. Leave this part alone unless they ask to repeat or skip a lesson.
- `pos`: the lesson and step they are in the middle of (`unit`, `step`, `at`). Leave it alone.
- `prefs.voice` and `prefs.mic`: their choice about reading aloud and listening.
- Skill ids are lowercase words joined with hyphens. `count` holds changes per minute. `hard` is what gave trouble.
- `at`, `levelAt`, `prefsAt`, `nextAt` are the time of the change in milliseconds. **Update them whenever you change that part**, because the newest wins when two copies meet.
- Dates are the learner's local date.
- Never save health details, in any field, beyond the words "stopped early", and nothing personal they did not offer for this purpose.

## Review dates

Each skill has a `box` from 0 to 5. A new skill starts at box 0, due tomorrow.

| Rating | Box | Next review |
|---|---|---|
| Clean | up one (5 at most) | by the new box |
| Shaky | same | by the same box |
| Lost it | down two (0 at least) | by the new box |

Days for box 0 to 5: **1, 2, 4, 7, 14, 30.**

The research supports coming back on later days. It does not show that this exact spacing is best (`research.md`, R2), so bend it when life gets in the way.

- More than three due? Do the oldest three. The rest wait without comment.
- **Tunes and riffs are skills too.** Add each one they can get through, so it comes back.
- Save `bpm` with every rating that had a tempo: the fastest one that was clean three times in a row. With the script, that is `review NAME clean --bpm 70`.
- Retire a skill at box 5 by using it inside a tune.

## Changing the level

"Change my level" at any time: set `level` and `levelAt`, save, and carry on. Skills and dates stay. Tell them it is done in one line.
