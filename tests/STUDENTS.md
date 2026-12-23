# Lessons with made-up students

## The chat page (version 3)

`chat.test.js` has a program play a synthetic guitar into the page's microphone. It plays all 25 lessons, and also plays someone who struggles, overrates themselves, says nothing, has no microphone, reports pain, types questions in the middle of a try, or presses buttons at random. Claude's answers are made up in these tests. A synthetic guitar is cleaner than a real one in a real room, so real mishearing rates are unknown.

## Lessons in chat (version 1)

December 2026. Claude ran the skill in Claude Code, and a second Claude played the student from a hidden description of what they could really do. These are test runs with made-up people, not evidence that real learners improve.

| Student | Said | Really | First lesson |
|---|---|---|---|
| Ana | Never played | Never played | Tuning, one string, first tune. Stopped at once when her wrist hurt |
| Ben | Beginner | Beginner | Em to Am as a moving pair, then "Slow Tide" and an ending of his own |
| Imani | Intermediate | Intermediate | F barre in small pieces, then a riff. Refused to write out a copyrighted riff |
| Ade | Advanced | Advanced | Shell voicings, ii V I voice leading |
| Owen | Advanced | Low intermediate | Moved to intermediate after two tasks, with his agreement |
| Uma | Beginner | Intermediate | Moved to intermediate after five clean tasks |

Owen and Uma were run on the first version only. Later wording changes did not touch the rules for moving level.

## What went wrong and was fixed

- The first version kept fixing small faults and never reached music. Lessons now have a limit of three messages on one fault, and a list of things every lesson must include.
- It never offered the tools or asked anyone to tune.
- Nothing was saved until the end. It now saves in the middle too.
- It planned the next practice before asking the student what worked.
- Tunes and tempos were not saved. This rule was added last and has not been re-run.

## Second lessons

Ana, Ben, Imani and Ade came back after a gap. The lessons began with recall from memory, moved the tempo up or down on results, and did not scold. Ana reported wrist pain again and was stopped again.

## Not shown by these runs

- Several older skills mixed in one lesson, because the students only had one or two saved.
- Reviews weeks later.
- The skill running inside claude.ai or the phone apps.
