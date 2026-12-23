# Guitar Teacher for Claude

A skill that teaches guitar at your level. Claude asks one question, how much you already play, and starts from there. Every lesson reviews something old, teaches one new thing, and gets you playing music. It remembers your tempos and what was hard, and brings skills back on later days.

It comes with **Guitar Studio**, one page with six touch-friendly tools:

- **Beat:** metronome with a tempo ladder
- **Notes:** fretboard note trainer
- **Chords:** chord and scale diagrams you can hear
- **Ear:** ear training quiz
- **Tune:** tuner by microphone, or by reference tones
- **Practice:** timer, reviews and progress

## Install

### Claude Code

```
/plugin marketplace add weissmolly1223-ilzb/GUITAR-AGENT
/plugin install guitar-teacher@guitar-agent
```

While this repository is private, the computer must already be signed in to a GitHub account that can see it (`gh auth login`).

### claude.ai and the Claude apps

1. Run `python3 tools/build_zip.py`. It makes `dist/guitar-teacher.zip`.
2. On claude.ai in a browser or the desktop app, turn on code execution in Settings.
3. Open **Customize > Skills**, press **+**, then **Create skill > Upload a skill**. If you see **Plugins** in the sidebar instead, choose **Add**, then **Upload skill** or **Upload plugin**.
4. Choose the zip.

Then say **"Teach me guitar"**.

### Only the tools

Open `plugins/guitar-teacher/skills/guitar-teacher/assets/guitar-studio.html` in a browser. If the tuner cannot use the microphone there, run `python3 plugins/guitar-teacher/skills/guitar-teacher/scripts/studio.py`.

## What to know

- Claude cannot see your hands or hear you. It asks what you heard and works from your answers.
- Stop if anything hurts, tingles or goes numb.
- The microphone tuner does not work inside the Claude phone apps. Open the page in the phone's browser, or use the reference tones.
- Your progress is never stored in this repository. It stays in your own Claude page, in your browser, or in `~/.guitar-teacher` on your computer.
- All music here is original or in the public domain.

## How it was made

The teaching rules come from 40 published sources, listed in [research.md](plugins/guitar-teacher/skills/guitar-teacher/references/research.md) with a rating for how strong each finding is and whether it was tested on music.

## Tests

```
node --test tests/core.test.js tests/skill.test.js
node tests/browser.test.js
```

The first checks every chord, scale, tab and review date. The second needs Playwright and tries the tools in a real browser at phone and desktop sizes.

MIT license.
