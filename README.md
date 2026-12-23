# Guitar Teacher for Claude

A guitar teacher that leads. It asks one question, how much you already play, and then runs the lesson: it tunes you up, shows you one new thing, **listens through the microphone while you play**, tells you what it heard, and speeds up, slows down or moves on. Nineteen lessons climb from first sounds to improvising and performing. When you finish a level, it tests you on the next one.

You press Start and keep your hands on the guitar. It can speak aloud. There are only four buttons: Pause, Next, It hurts, and More.

It remembers what was clean, how fast, and what was hard, and brings things back on later days. A tuner, metronome, chord and scale diagrams, and ear and fretboard trainers sit behind one link for when you want them.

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

To have chats send you straight to your own private teacher page, build the zip with its link: `python3 tools/build_zip.py --page YOUR_LINK`. The link goes only into the zip, never into the repository.

### As its own app on a computer

Open your teacher page in the Claude desktop app and press **Install as an app**.

### Only the lesson page

Open `plugins/guitar-teacher/skills/guitar-teacher/assets/guitar-studio.html` in a browser. If it cannot use the microphone there, run `python3 plugins/guitar-teacher/skills/guitar-teacher/scripts/studio.py`.

## What to know

- The lesson page hears notes, strings, chords and timing. It cannot see your hands or judge your tone, and it can mishear. Press "I played it right" when it does.
- In a plain chat Claude cannot hear you, so it asks what you heard.
- Stop if anything hurts, tingles or goes numb.
- The microphone does not work inside the Claude phone apps. Open the page in the phone's browser. Without a microphone the lesson still runs, and asks how it went.
- Your progress is never stored in this repository. It stays in your own Claude page, in your browser, or in `~/.guitar-teacher` on your computer.
- All music here is original or in the public domain.

## How it was made

The teaching rules come from 40 published sources, listed in [research.md](plugins/guitar-teacher/skills/guitar-teacher/references/research.md) with a rating for how strong each finding is and whether it was tested on music.

## Tests

```
node --test tests/core.test.js tests/skill.test.js tests/course.test.js
node tests/browser.test.js
node tests/lesson.test.js
```

The first checks the music, the course and the listening, using a synthetic guitar. The others need Playwright: one tries every tool at phone and desktop sizes, and one has a made-up student play whole lessons into the microphone.

MIT license.
