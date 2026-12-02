# hook-options-board

A one-page board of 3 or 4 options for a hook, name reveal, end card or caption style, each shown as real frames at the real voice-over timings, with a stated pick.

A Claude Code skill. It is part of [cosmisk-skills](https://github.com/vishant-art/cosmisk-skills), a set of skills for running Meta ads for D2C brands. The lessons come from Smashed, our performance marketing agency. Published by [Cosmisk](https://cosmisk.com).

## Install

```bash
git clone https://github.com/vishant-art/hook-options-board ~/.claude/skills/hook-options-board
```

Start a new Claude Code session and the skill loads. To use it in one project only, clone it into that project's `.claude/skills/` folder.

## Needs

- Node.js 18 or newer for the word-timing script (no packages to install).
- Word-level timestamps for your voice-over, from Whisper or any transcriber that gives word times (JSON), or a simple tab-separated list of word and start time.
- The clip itself and an image editor or video tool to render real frames for the board.

## First run

```bash
cd ~/.claude/skills/hook-options-board
node scripts/word_beats.mjs examples/words.json --beats "Meet the|Forest|Friends|blanket"
```

You should see four beats with their times: "Meet the" 0.00-0.32 s, "Forest" 0.32-0.78 s, "Friends" 0.78-1.30 s, "blanket" 1.30-2.60 s (the last word ends at 1.80 s plus a 0.8 s hold), and "Total: 2.60s". In Claude Code, say "give me 3 options for the name reveal on this clip" and share the clip and its word timings.

## Inside

- `SKILL.md`: the method and the rules, with the reason for each.
- `scripts/`: helper scripts. Run any of them with `--help` first.

- `examples/`: sample data to try the scripts on.

## Use with care

Read the rules in SKILL.md and check what Claude produces before you use it. Example numbers are labelled as examples. Nothing here promises a result.

## Licence

MIT. See [LICENSE](LICENSE).
