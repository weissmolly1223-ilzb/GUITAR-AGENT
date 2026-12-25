# Tunes, exercises and checked shapes

Everything here is original to this skill or in the public domain. **Tab reads left to right. The top line is the thinnest string (string 1). Numbers are frets, 0 is open.** All tab lines and chord notes below are checked by `tests/skill.test.js` in the source repository.

## Public-domain tunes

**Ode to Joy** (Beethoven, 1824), first two lines, on strings 1 and 2, in C. Count four per bar.

```tab ode E E F G G F E D C C D E E D D
e|-0-0-1-3-|-3-1-0---|-------0-|-0-----|
B|---------|-------3-|-1-1-3---|---3-3-|
```

The first line ends on D and feels unfinished. Second time, end D C C instead to come home:

```tab ode-end E E F G G F E D C C D E D C C
e|-0-0-1-3-|-3-1-0---|-------0-|-------|
B|---------|-------3-|-1-1-3---|-3-1-1-|
```

**Amazing Grace** (tune "New Britain", 1829), opening, in G, three beats to a bar. Chords: G, G, C, G, then G, G, D, D. The first note comes before beat 1.

```tab grace D G B G B A G E D
e|---------------------------|
B|-------0-----0-------------|
G|----0-----0-----2--0-------|
D|-0--------------------2--0-|
```

**Scarborough Fair** (traditional English), opening, in A minor (Dorian), three beats to a bar. Chords: Am, Am, G, Am.

```tab scar A A E E E B C B A
e|-----|-0-0-0-|-------|---|
B|-----|-------|-0-1-0-|---|
G|-2-2-|-------|-------|-2-|
```

## Original pieces

**First Steps** (string 1 only, four even beats a bar). Say the fret numbers aloud.

```tab steps E F G F E G F E
e|-0-1-3-1-|-0-3-1-0-|
```

**Slow Tide** (Em and Am, 60 bpm, four strums each): `Em | Em | Am | Am`, round and round. Let the last strum of each bar be the quietest. To improvise over it: open strings 1 and 2 and fret 3 on both (E, G, B, D).

**Open Road** (G, D, Em and C, 50 to 72 bpm, four strums each): `G | D | Em | C`, round and round. Start moving on beat 4.

**Winter Road** (beginner, 60 bpm, four strums each): `Am | Dm | E | Am`. From E to Am the whole shape moves over by one string.

**Porch Light** (beginner, 70 bpm): `D | A | Em | A`, then `D | A | E7 | A`. Down strums first, then down, down-up, down-up.

**Kitchen Blues** (twelve bars, swing, 80 bpm): `A7 A7 A7 A7 | D7 D7 A7 A7 | E7 D7 A7 E7`. The last E7 sends you back to the top.

**Harbor Road** (intermediate, 84 bpm): `Bm | G | D | A`, then `Bm | G | F♯m | A`. Two barre shapes, two rests for the hand.

**Late Ferry** (advanced, swing 110, sixteen bars): `Dm7 | G7 | Cmaj7 | Cmaj7 | Cm7 | F7 | B♭maj7 | B♭maj7 | Bm7♭5 | E7 | Am7 | Am7 | Dm7 | G7 | Cmaj7 | Cmaj7`. Three small ii V I moves, down a step, then to the relative minor, then home.

## Exercises

| Name | For | What to do |
|---|---|---|
| Quiet spider | all | Frets 1 2 3 4 on one string, one finger each, as soft as it will ring. Move string by string. |
| Ghost change | 0, 1 | Change chords without strumming, eyes closed on the third go. |
| One-minute changes | 1, 2 | Count clean changes in 60 seconds with the tool. Write the number down. |
| Add a string | 1, 2 | Barre one string, make it ring, add the next. Rest at once when it tires. |
| Question and answer | all | Play four notes that sound like a question. Answer with four more. |
| Join drill | 2, 3 | Play only the last two notes of one chunk and the first two of the next. Ten clean, then the whole line. |
| Fourth bar silent | 2, 3 | Metronome with every fourth bar muted. Are you with it when it returns? |
| Guide tones | 3 | Play only the 3rd and 7th of each chord in "Late Ferry". |

## Chord shapes

Strings 6 to 1. `x` is not played. Notes are listed in chord order, not string order.

| Chord | Frets | Notes | | Chord | Frets | Notes |
|---|---|---|---|---|---|---|
| Em | 0 2 2 0 0 0 | E G B | | F | 1 3 3 2 1 1 | F A C |
| Am | x 0 2 2 1 0 | A C E | | Bm | x 2 4 4 3 2 | B D F♯ |
| Asus2 | x 0 2 2 0 0 | A B E | | B♭ | x 1 3 3 3 1 | B♭ D F |
| E | 0 2 2 1 0 0 | E G♯ B | | F♯m | 2 4 4 2 2 2 | F♯ A C♯ |
| A | x 0 2 2 2 0 | A C♯ E | | Gm | 3 5 5 3 3 3 | G B♭ D |
| D | x x 0 2 3 2 | D F♯ A | | Am7 | x 0 2 0 1 0 | A C E G |
| Dm | x x 0 2 3 1 | D F A | | Dm7 | x x 0 2 1 1 | D F A C |
| G | 3 2 0 0 0 3 | G B D | | Cmaj7 | x 3 2 0 0 0 | C E G B |
| C | x 3 2 0 1 0 | C E G | | Gmaj7 | 3 2 0 0 0 2 | G B D F♯ |
| Cadd9 | x 3 2 0 3 0 | C E G D | | Dmaj7 | x x 0 2 2 2 | D F♯ A C♯ |
| E7 | 0 2 0 1 0 0 | E G♯ B D | | G7 (shell) | 3 x 3 4 3 x | G B D F |
| A7 | x 0 2 0 2 0 | A C♯ E G | | Gmaj7 (shell) | 3 x 4 4 3 x | G B D F♯ |
| D7 | x x 0 2 1 2 | D F♯ A C | | Gm7 | 3 x 3 3 3 x | G B♭ D F |
| G7 | 3 2 0 0 0 1 | G B D F | | Cm7♭5 | x 3 4 3 4 x | C E♭ G♭ B♭ |
| B7 | x 2 1 2 0 2 | B D♯ F♯ A | | C9 | x 3 2 3 3 3 | C E G B♭ D |
| Fmaj7 | x x 3 2 1 0 | F A C E | | G13 | 3 x 3 4 5 x | G B D F E |

G13 leaves out the D in this shape. One-finger versions for the first weeks: small G is x x 0 0 0 3, small C is x x x 0 1 0. More shapes are in the tools.

## Scales

| Scale | Formula | Example |
|---|---|---|
| Minor pentatonic | 1 ♭3 4 5 ♭7 | A C D E G |
| Major pentatonic | 1 2 3 5 6 | G A B D E |
| Major | 1 2 3 4 5 6 7 | G A B C D E F♯ |
| Natural minor | 1 2 ♭3 4 5 ♭6 ♭7 | A B C D E F G |
| Blues | 1 ♭3 4 ♭5 5 ♭7 | A C D E♭ E G |
| Dorian | 1 2 ♭3 4 5 6 ♭7 | D E F G A B C |
| Mixolydian | 1 2 3 4 5 6 ♭7 | G A B C D E F |
| Lydian | 1 2 3 ♯4 5 6 7 | C D E F♯ G A B |

A minor pentatonic at frets 5 to 8, strings 6 to 1: 5 8, 5 7, 5 7, 5 7, 5 8, 5 8.

Open strings, thickest to thinnest: E A D G B E. Frets 0 to 5 on string 6: E F F♯ G G♯ A. On string 5: A A♯ B C C♯ D.
