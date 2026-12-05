# Unit 41 (about a minute)

A night shift at a self-storage lot, from the first of the eight premises in ViewGum's
[rules horror ideas](https://viewgum.com/guides/rules-horror-ideas). The script is ours, written for this repository; use it to
learn the beats, and write your own.

- **Setting and keeper:** the first night at a storage lot; the manager's card.
- **Rules:** three, each with a number or a time.
- **The problem:** a missing rule (the card says nothing about the humming inside).
- **The rule broken:** rule one, to see who is in there.
- **The turn:** the unit holds a life boxed for a daughter, and the buzzer that rings twice is her.

## Narration

```text
My first night at the storage lot, the manager left me three rules on a card.
1. Unit 41 is always locked. If you find it open, close it without looking in.
2. Never take the lift to the third floor after midnight.
3. If the gate buzzer rings twice, let them in.
At midnight, the lift went up to the third floor on its own.
At one, unit 41 stood open.
Rule one said close it. The card had no rule for the humming inside.
So I looked.
Just boxes, stacked with care, all labeled in the same hand.
For Ellie, age six. For Ellie, graduation.
At three, the buzzer rang twice.
A woman at the gate was trying an old code.
"My dad kept a unit here," she said.
I let her in and walked her to 41.
In the morning, I added a rule to the card.
4. If Ellie comes, walk her to her unit.
```

## Beats

| Beat | Lines |
|---|---|
| The setting and the warning | "My first night at the storage lot..." |
| The rules, one a line | Rules 1 to 3, then the lift going up on its own as the glimpse that rule two is real |
| The problem | Unit 41 open, and no rule for the humming inside |
| The rule broken | "So I looked." |
| The turn and the last line | The boxes for Ellie, the buzzer twice, then rule 4 |

## On screen

1. Unit 41 is always locked. If you find it open, close it without looking in.
2. Never take the lift to the third floor after midnight.
3. If the gate buzzer rings twice, let them in.
4. If Ellie comes, walk her to her unit. (stays to the last frame)

## Checker

`node skills/rules-horror-story/check.mjs --seconds 60 unit-41.txt`

```text
PASS  setting and warning: "My first night at the storage lot, the manager left me three rules on a card."
PASS  numbered rules: 3 rules handed out (a short holds three to five; a minute about four)
PASS  rules early: the first rule starts at 10% of the words (the one-minute template reads them from about 5 to 30 seconds)
PASS  specific rules: 3 of 3 name a time, a number or a color; every rule should name a time, a number, an object or a place
PASS  unexplained rules: no rule says why it exists
PASS  length: 159 words, about 67 seconds at 143 words a minute
PASS  length vs target: aimed at 60 s, about 143 words; this is 11% over
PASS  first person: told as "I"
PASS  new rule last: "4. If Ellie comes, walk her to her unit."
PASS  implied, not shown: no gore words

0 FAIL, 0 WARN
```
