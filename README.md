# Rules horror story skill

An agent skill that writes rules horror stories for vertical shorts: a setting with someone who hands out the rules, three to five
specific rules that never explain themselves, the problem, the rule the narrator breaks to help someone, and the turn that shows what
it protected. It lays the story on a one-minute template, writes the narration at the form's pace and checks it with a script
checker.

It works in Claude Code, Codex, Gemini CLI, Cursor and other agents that read skills, and in any chat assistant you paste
[SKILL.md](skills/rules-horror-story/SKILL.md) into.

## What rules horror is

A horror story told through a list of rules: a new job, a house or a camp hands the narrator the rules, and the rules themselves say
what is out there. "At 2:10, the radio will say your name. Do not answer." Nothing has to be shown. The turn comes when a rule is
broken, two rules contradict each other, or a rule turns out to be a lie.

The form grew up as long narrations. Of 71 found by YouTube search on November 26, 2026 and measured from their captions:

| What | What was found |
|---|---|
| Length | A median of about 22 minutes; 10 of 71 ran three minutes or less |
| Rules | A median of 6 numbered rules, 2 to 20, in the 49 that numbered them |
| Pace | A median of 143 words a minute (49 to 212) |
| Narrator | First person in 45 of the 67 with captions to read |
| Setting | A job in 42 of the 71 titles; a night shift in 28 |

The counts come from automatic captions, so word counts and paces are close, not exact. A short has room for far fewer rules: a
minute holds about four.

## What is in it

- **The method**: the setting and its keeper, how to write a rule, a five-question test for an idea, how to read it and how to end
  it: [SKILL.md](skills/rules-horror-story/SKILL.md).
- **The one-minute template**, beat by beat, and a prompt that keeps a chat model to the form:
  [template.md](skills/rules-horror-story/template.md).
- **A script checker**: the setting and its rules up front, three to five numbered rules, rules that name a time or a number and
  never say why, the length at 143 words a minute, first person, an ending on one new rule, and no gore. Node 18 or newer, nothing
  to install: [check.mjs](skills/rules-horror-story/check.mjs).
- **Two worked scripts**, with their beats, on-screen rules and checker report: [Unit 41](examples/unit-41.md) (about a minute)
  and [The last chair](examples/the-last-chair.md) (about 75 seconds). Both are ours; use them to learn the beats, and post your own.

## Install

Claude Code:

```bash
claude plugin marketplace add viewgum/rules-horror-story-skill
claude plugin install rules-horror-story-skill@viewgum-rules-horror
```

Other agents that read skills:

```bash
npx skills add viewgum/rules-horror-story-skill
```

Or copy `skills/rules-horror-story` into your agent's skills folder.

## Use the checker on its own

Write each rule on its own line, starting `1.` or `Rule one:`.

```bash
node skills/rules-horror-story/check.mjs --seconds 60 my-script.txt
node skills/rules-horror-story/check.mjs --json my-script.txt
cat my-script.txt | node skills/rules-horror-story/check.mjs
```

Each line is PASS, WARN or FAIL. It exits 0 when nothing fails (WARN lines are advice), 1 when something fails and 2 on bad input.
FAIL covers only a script with no numbered rules and the endings the form never uses (a part two, a moral said out loud, an ask to
follow). The rest are WARN: the thresholds come from the measure above and the template, and the word lists (a reason given in a
rule, gore words) are this repository's own reading, so read each WARN before you change the line.

## Where the numbers come from

From ViewGum's three rules horror guides: [what rules horror is](https://viewgum.com/guides/what-is-rules-horror), with the
measure of 71 narrations, [how to make a rules horror video](https://viewgum.com/guides/how-to-make-a-rules-horror-video), with
the one-minute template, and [rules horror ideas](https://viewgum.com/guides/rules-horror-ideas), with eight original premises
and the five-question test. The two example scripts are written from two of those premises. The form is crowded, so search your
own setting and rules before you post: a list too close to a known story reads as a copy.

For stories built on one impossible rule of a whole town, see
[viewgum/in-this-town-story-skill](https://github.com/viewgum/in-this-town-story-skill). More skills with a template and a
checker: [stickman history videos](https://github.com/viewgum/stickman-history-video-skill) and
[quiz shorts](https://github.com/viewgum/quiz-shorts-skill).

## License

[CC BY 4.0](LICENSE). Credit "ViewGum" with a link to this repository.

ViewGum has no format for a list of rules. For a story on one eerie rule, its In this town format makes a narrated short from the
rule typed as one line: https://viewgum.com/formats/in-this-town-story-maker
