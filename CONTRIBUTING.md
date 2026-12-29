# Contributing

Thank you for helping. The most useful things right now:

1. **Try it with a real guitar** and report what it misheard: which exercise, which guitar, which device and browser.
2. **If you teach guitar**, tell us where a lesson is wrong, unclear or in the wrong order.
3. Fix a bug, or suggest a lesson.

Please be kind and patient with each other. Many people here are beginners at guitar, at code, or at both.

## Rules for lessons

- Say the finger, the string, the fret and the note for everything new.
- A lesson teaches several things that belong together, and ends with music that uses them.
- Stop only when the learner has something to play. No "ready?" and no repeated questions.
- Short, plain sentences in American English.
- Only original or public-domain music. No tabs, chords or lyrics of copyrighted songs.
- Do not claim to hear or see something the page cannot.

## Where things are

| File | What it holds |
|---|---|
| `app/lessons.js` | The words of every lesson |
| `app/engine.js` | Exercises, listening and judging |
| `app/core.js` | Music theory, progress and review dates |
| `app/notation.js` | Sheet music and tab |
| `app/chat.js` | The conversation, tuner, sound and pictures |
| `plugins/guitar-teacher/skills/guitar-teacher/` | The skill itself: how Claude teaches in chat, and the finished page |

Do not edit `guitar-studio.html` by hand. Change `app/` and build it:

```
npm run build
```

## Tests

You need Node 22 and Python 3. The first set needs nothing installed:

```
npm test
```

The second set opens the page in a real browser. A made-up student plays every lesson into the microphone, types questions and presses buttons at random:

```
npm ci && npx playwright install chromium
npm run test:page
```

`ONLY=first,claude node tests/chat.test.js` runs only those parts. GitHub runs everything again on every change.

## Making a release

1. Raise the version in `plugin.json`, `SKILL.md` and `package.json`, and add it to `CHANGELOG.md`. A test checks that they agree.
2. On GitHub, publish a new release with a new tag of the same number, such as `v3.4.0`. GitHub runs the tests, builds the zip and adds it to the release a few minutes later. Pushing the tag yourself works too: GitHub then makes the release.
