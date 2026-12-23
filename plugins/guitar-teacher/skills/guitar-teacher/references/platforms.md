# Opening the tools, and what works where

The six tools are one page, `assets/guitar-studio.html`: metronome with tempo ladder, fretboard notes, chords and scales with sound, ear quiz, tuner, practice timer and progress. It needs no install and no account, and works offline. Lessons work without it too, so never hold up a lesson for it.

## Open it

Take the first row that fits.

| You have | Do this |
|---|---|
| Tools that publish or list the user's artifacts (Claude Code signed in to claude.ai, or the claude.ai artifact tools) | Look for their own "Guitar Studio" first and reuse it. If there is none, publish `assets/guitar-studio.html` as it is, private, titled "Guitar Studio". Then declare these page capabilities: `db: {}`, `user: {}`, `microphone: {}`, `downloads: true`. Give them the link. |
| A way to show files in the chat (claude.ai or the apps with code execution) | Copy the file, unchanged, to the outputs folder and present it as an HTML artifact. Do not retype it. Progress stays in that view, so use the progress code. |
| Claude Code running on their own computer | Run `python3 <skill folder>/scripts/studio.py` **in the background** (it keeps running), or give them the command. It opens `http://localhost:8765/guitar-studio.html`, and the microphone works there. In a cloud session they cannot reach that address, so send them the file instead. |
| None of these | Teach without it. Count aloud, tap a foot, and use the text diagrams in `music.md`. |

Send people straight to a tool with the end of the link: `#metronome`, `#notes`, `#chords`, `#ear`, `#tuner`, `#practice`. `#level-beginner` (or never, intermediate, advanced) sets the level.

Give one tool per lesson part, with exact settings: "Open **Beat**, set the ladder from 60 to 72, step 4."

## What works where

Checked against Claude's documentation in December 2026. Apps change, so trust what the learner sees over this table.

| | claude.ai in a browser | Claude desktop app | Claude iPhone or Android app | Claude Code, or the file in a browser |
|---|---|---|---|---|
| Lessons | Yes | Yes | Yes, once the skill is added on the web | Yes |
| Sound, metronome, ear quiz | Yes | Yes | Expected | Yes |
| Tuner by microphone | Yes, after allowing it | Not in every part of the app | **No** | Yes |
| Tuner by reference tone | Yes | Yes | Expected | Yes |
| Progress follows you | On the published page | On the published page | On the published page | In that browser. Use the code to move it. |

**Tuner blocked?** Open the same Guitar Studio link in the phone's own browser (Safari or Chrome), signed in to claude.ai, and allow the microphone. Or tune by ear with the reference tones, or use any clip-on tuner.

**No sound on an iPhone?** Turn silent mode off, turn the volume up, and tap the button again.

**Nothing saved?** The Practice page says in plain words where progress is kept. If it says "this browser only", use the progress code.
