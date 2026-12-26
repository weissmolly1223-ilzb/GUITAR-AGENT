<div align="center">

# Guitar Teacher for Claude

**A guitar teacher you chat with. It shows you where each finger goes, plays the example, listens to you through the microphone and tells you what it heard.**

<img src="docs/desktop.png" width="820" alt="Lesson 3: the A minor chord, with a finger list, a chord picture, sheet music and tab">

[Install](#install) · [What you get](#what-you-get) · [Limits](#honest-limits) · [Privacy](PRIVACY.md) · [Changes](CHANGELOG.md)

</div>

This is a **skill** for Claude, packaged as a Claude Code plugin. It asks one question, how much you already play, and then it leads: 25 lessons from holding the guitar for the first time to improvising.

## What you get

| On your phone | Watch the strumming hand | Look up any chord or note |
|---|---|---|
| <img src="docs/phone.png" width="250" alt="A chord lesson on a phone in dark mode"> | <img src="docs/strumming.gif" width="250" alt="A hand with a pick swinging down and up across the strings, with the beat counted below"> | <img src="docs/chords.png" width="250" alt="The chord finder showing G major"> |

- **Every note and chord explained**: which finger, which string, which fret, which note, with sheet music and tab.
- **It listens.** It hears notes, single strings of a chord, and whether your strums land on the beat.
- **A tuner inside the chat**, and a metronome.
- **Type a question at any time**, such as "why does it buzz?" or "show me Bm".
- **It remembers** the exact step you were on, and brings hard things back on later days.
- Left-handed pictures, dark mode, reading aloud, and lessons that still work without a microphone.

The first six lessons: your guitar and three notes, eight notes and "Ode to Joy", three chords, strumming, A and D, then G, C and a whole song.

## Install

### claude.ai and the Claude apps

1. Download **`guitar-teacher.zip`** from the [latest release](../../releases/latest). Do not unpack it.
2. On claude.ai in a browser, or in the desktop app, turn on code execution in **Settings**.
3. Open **Customize > Skills**, press **+**, then **Create skill > Upload a skill**, and choose the zip. If you see **Plugins** in the sidebar instead, choose **Add > Upload skill**.
4. Start a chat and say **"Teach me guitar"**.

### Claude Code

```
/plugin marketplace add weissmolly1223-ilzb/GUITAR-AGENT
```

```
/plugin install guitar-teacher@guitar-agent
```

Then say **"Teach me guitar"**.

### Without Claude

Download this repository and run this in its folder. It opens the lesson page in your browser, and only your computer can reach it.

```
python3 plugins/guitar-teacher/skills/guitar-teacher/scripts/studio.py
```

Everything works except free questions: without Claude the page can answer only common ones.

## Honest limits

- It **cannot see your hands**, and it cannot judge your tone. It can mishear. When it does, press "I played it right".
- It has been tested with **synthetic guitar sound**, including a deliberately rough version: strings out of tune, uneven playing, an echoing room, mains hum and a microphone that clips. That is not the same as real guitars in real rooms. If it mishears you, [please report it](../../issues/new/choose), ideally with a short recording.
- No guitar teacher has reviewed the lessons yet. If you are one, you are very welcome to.
- The microphone does **not** work inside the Claude phone apps. Open the lesson page in the phone's browser instead.
- The page links to video lessons by other teachers. They are not connected to this project.
- **Stop if anything hurts, tingles or goes numb.** Sore fingertips are normal at first. This is not medical advice.

## Songs

All music in here is original or in the public domain. It does not write out tabs, chords or lyrics of copyrighted songs. It teaches the technique you need, so you can use a licensed songbook. Several original songs use the chord progressions that turn up across popular music, so what you learn carries straight over to songs you know.

## Why it teaches this way

The order of the first lessons follows what common method books share. The practice rules come from 40 published sources, listed in [research.md](plugins/guitar-teacher/skills/guitar-teacher/references/research.md) with how strong each finding is and whether it was tested on music. That file also says what was only read in summary.

## Change it

The page is one file, put together from `app/`. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to change a lesson and run the tests.

To send every chat straight to your own private lesson page, build the zip with its link: `python3 tools/build_zip.py --page YOUR_LINK`. The link goes only into the zip, never into the repository.

## License

[MIT](LICENSE). The music symbols are outlines from the [Bravura](https://github.com/steinbergmedia/bravura) font and stay under the SIL Open Font License: [full text](plugins/guitar-teacher/skills/guitar-teacher/LICENSE-music-symbols.txt).

This is an independent project. It is not made or endorsed by Anthropic.
