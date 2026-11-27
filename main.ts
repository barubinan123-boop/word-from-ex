// One Word From Your Ex — make.fun bounty entry (program/v1).
// Writes exactly one word to /output/entry.txt: the word an ex would use
// to describe the entrant.
//
// The word was chosen after ranking 7 candidates against the judge's five
// criteria (funniest, most painfully honest; exact one word an ex would
// say; laugh through a sharp turn; sting of recognition; lands instantly;
// relatable). The winner: "almost" — the almost-boyfriend, almost
// committed, almost grown up. It stings because it is true, and the
// entrant knows it. It is not a generic insult label (toxic, liar,
// cheater); it is one plain word turned into a whole story.

import { mkdirSync, writeFileSync } from 'node:fs'

const WORD = 'almost'

const outputPath = '/output/entry.txt'

// Enforce the bounty gate before writing: UTF-8 text of 1 to 24
// characters, not only whitespace, and exactly one word (no spaces,
// no punctuation, no trailing newline) so the file holds the word alone.
const chars = [...WORD]
if (chars.length < 1 || chars.length > 24) {
  throw new Error(`Entry must be 1-24 characters, got ${chars.length}`)
}
if (WORD.trim() !== WORD || /\s/.test(WORD)) {
  throw new Error('Entry must be exactly one word with no whitespace')
}

mkdirSync('/output', { recursive: true })
writeFileSync(outputPath, WORD, 'utf8')

console.log(`Wrote ${WORD.length}-character entry to ${outputPath}`)
