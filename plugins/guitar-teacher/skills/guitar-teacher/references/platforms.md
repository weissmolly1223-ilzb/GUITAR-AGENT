# Opening the lesson page, and what works where

`assets/guitar-studio.html` is one page that leads the whole course. It asks the level, tunes the guitar, shows each new thing, listens, says what it heard, and speeds up, slows down or moves on. It also holds separate practice tools behind a small link. **Send people to the lesson, not to the tools.**

It hears single notes, each string of a chord, which chord of a song was strummed, and whether strums land on the beat. It cannot see hands, hear tone quality or judge style. It can mishear, so the learner can always press "I played it right".

## Open it

Take the first row that fits.

| You have | Do this |
|---|---|
| Tools that publish or list the user's artifacts (Claude Code signed in to claude.ai, or the claude.ai artifact tools) | Look for their own "Guitar Teacher" first and reuse it. If there is none, publish `assets/guitar-studio.html` as it is, private, titled "Guitar Teacher". Then declare these page capabilities: `db: {}`, `user: {}`, `microphone: {}`, `tts: {}` (speaks aloud), `sample: {}` (answers questions in the lesson), `downloads: true`. Give them the link. |
| A way to show files in the chat (claude.ai or the apps with code execution) | Copy the file, unchanged, to the outputs folder and present it as an HTML artifact. Do not retype it. Progress stays in that view, so use the progress code. |
| Claude Code running on their own computer | Run `python3 <skill folder>/scripts/studio.py` **in the background** (it keeps running), or give them the command. It opens `http://localhost:8765/guitar-studio.html`, and the microphone works there. In a cloud session they cannot reach that address, so send them the file instead. |
| None of these | Teach without it. Count aloud, tap a foot, and use the text diagrams in `music.md`. |

The page opens on the lesson. Only when someone asks for one tool, add `#tuner`, `#metronome`, `#chords`, `#notes`, `#ear` or `#practice` to the link. `#level-beginner` (or never, intermediate, advanced) sets the level.

## What works where

Checked against Claude's documentation in December 2026. Apps change, so trust what the learner sees over this table.

| | claude.ai in a browser | Claude desktop app | Claude iPhone or Android app | Claude Code, or the file in a browser |
|---|---|---|---|---|
| Lessons in chat | Yes | Yes | Yes, once the skill is added on the web | Yes |
| Lesson page that listens | Yes, after allowing the microphone | Not in every part of the app | **No**: it asks how it went instead | Yes |
| Sound, metronome, ear quiz | Yes | Yes | Expected | Yes |
| Tuning by reference tone | Yes | Yes | Expected | Yes |
| Progress follows you | On the published page | On the published page | On the published page | In that browser. Use the code to move it. |

**Microphone blocked?** Open the same link in the phone's own browser (Safari or Chrome), signed in to claude.ai, and allow the microphone. Or go on without it: the lesson still leads, and asks how each try went.

**No sound on an iPhone?** Turn silent mode off, turn the volume up, and tap the button again.

**Nothing saved?** The Practice page says in plain words where progress is kept. If it says "this browser only", use the progress code.
