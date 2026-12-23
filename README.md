# Guitar Teacher for Claude

A guitar teacher in the form of a chat. It asks one question, how much you already play, and then teaches: it explains one small step, shows a picture, plays it for you, asks you to try, **listens through the microphone**, and tells you what it heard and how to fix it.

You answer with buttons, or type any question whenever you like. The tuner opens inside the conversation. Every note and chord comes with the finger to use, the string, the fret, sheet music and tab, and the **Chords** button looks up any other one. An animated hand shows how to strum. Twenty-five lessons go from holding the guitar to improvising and performing. It remembers the exact step you were on, and brings hard things back on later days.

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

- The page hears notes, strings, chords and timing. It cannot see your hands or judge your tone, and it can mishear. Press "I played it right" when it does.
- In a plain chat Claude cannot hear you, so it asks what you heard.
- Stop if anything hurts, tingles or goes numb.
- The microphone does not work inside the Claude phone apps. Open the page in the phone's browser. Without a microphone the lesson still runs, and asks how it went.
- Typed questions are answered by Claude when the page is open on claude.ai or in the Claude app. A plain copy of the file can answer only common questions.
- Your progress is never stored in this repository. It stays in your own Claude page, in your browser, or in `~/.guitar-teacher` on your computer.
- All music here is original or in the public domain.

## How it was made

The teaching rules come from 40 published sources, listed in [research.md](plugins/guitar-teacher/skills/guitar-teacher/references/research.md) with a rating for how strong each finding is and whether it was tested on music. The lessons on holding, pressing, strumming and changing chords follow old guitar methods in the public domain and present-day guides, listed in the same file.

The page is put together from the files in `app/`. After a change there, run `python3 tools/build_page.py`.

## Tests

```
node --test tests/core.test.js tests/skill.test.js tests/course.test.js
node tests/chat.test.js
```

The first checks the music, the course and the listening, using a synthetic guitar. The last one needs Playwright: a made-up student plays every lesson into the microphone, types questions, presses buttons at random, and breaks things on purpose. `ONLY=first,claude` runs only those parts.

MIT license. The clef, note head and flag shapes come from the [Bravura](https://github.com/steinbergmedia/bravura) music font (SIL Open Font License), by way of [VexFlow](https://github.com/0xfe/vexflow) (MIT).
