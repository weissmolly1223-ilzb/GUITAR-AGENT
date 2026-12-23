# Opening the lesson page, and what works where

`assets/guitar-studio.html` is one chat with a guitar teacher. It asks the level, explains a small step, shows a picture, plays it, asks the learner to try, listens, and says what it heard. The learner answers with buttons or types anything, at any time. The tuner and the metronome open inside the conversation. The page remembers the exact step, also after a reload. Typed questions are answered by Claude, so they need the page to be open on claude.ai or in the app. A plain copy of the file answers only common questions.

It hears single notes, each string of a chord, which chord of a song was strummed, and whether strums land on the beat. It cannot see hands, hear tone quality or judge style. It can mishear, so the learner can always press "I played it right".

## Open it

Take the first row that fits.

| You have | Do this |
|---|---|
| Tools that publish or list the user's artifacts (Claude Code signed in to claude.ai, or the claude.ai artifact tools) | Look for their own "Guitar Teacher" first and reuse it. If there is none, publish `assets/guitar-studio.html` as it is, private, titled "Guitar Teacher". Then declare these page capabilities: `db: {}`, `user: {}`, `microphone: {}`, `tts: {}` (speaks aloud), `sample: {}` (answers questions in the lesson), `downloads: true`. Give them the link. |
| A way to show files in the chat (claude.ai or the apps with code execution) | Copy the file, unchanged, to the outputs folder and present it as an HTML artifact. Do not retype it. Progress stays in that view, so use the progress code. |
| Claude Code running on their own computer | Run `python3 <skill folder>/scripts/studio.py` **in the background** (it keeps running), or give them the command. It opens `http://localhost:8765/guitar-studio.html`, and the microphone works there. In a cloud session they cannot reach that address, so send them the file instead. |
| None of these | Teach without it. Count aloud, tap a foot, and use the text diagrams in `music.md`. |

The **Chords**, **Tuner** and **Lessons** buttons are at the top. Chords is a look-up: any chord or any spot on the neck, with the finger to use, the notes, sheet music and tab. Lessons also holds the level, left-handed pictures, reading aloud, the microphone, and copying or erasing progress.

## What works where

Checked against Claude's documentation in December 2026. Apps change, so trust what the learner sees over this table.

| | claude.ai in a browser | Claude desktop app | Claude iPhone or Android app | Claude Code, or the file in a browser |
|---|---|---|---|---|
| Lessons in chat | Yes | Yes | Yes, once the skill is added on the web | Yes |
| Lesson page that listens | Yes, after allowing the microphone | Not in every part of the app | **No**: it asks how it went instead | Yes |
| Sound, metronome, ear quiz | Yes | Yes | Expected | Yes |
| Typed questions answered by Claude on the page | On the published page | On the published page | Expected on the published page | No, common questions only |
| Tuning by reference tone | Yes | Yes | Expected | Yes |
| Progress follows you | On the published page | On the published page | On the published page | In that browser. Use the code to move it. |

**Microphone blocked?** Open the same link in the phone's own browser (Safari or Chrome), signed in to claude.ai, and allow the microphone. Or go on without it: the lesson still leads, and asks how each try went.

**No sound on an iPhone?** Turn silent mode off, turn the volume up, and tap the button again.

**Nothing saved?** **Lessons**, at the bottom, says in plain words where progress is kept. If it says "this browser only", use the progress code.
