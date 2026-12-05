# The last chair (about 75 seconds)

A ski lift operator on the last night shift, from the second of the eight premises in ViewGum's
[rules horror ideas](https://viewgum.com/guides/rules-horror-ideas). The script is ours, written for this repository; use it to
learn the beats, and write your own.

- **Setting and keeper:** the first night running a ski lift; the old operator's rules taped in the booth.
- **Rules:** three; the third given a time.
- **The problem:** rule one makes the narrator count, and the count says one chair is missing; rule two says keep the lift running.
- **The rule broken:** rule two, by pulling the lever.
- **The turn:** the missing chair holds the night groomer, gone since the storm, whom nobody ever stopped the lift for.

## Narration

```text
My first night running the ski lift, the old operator taped three rules inside the booth.
1. Count every chair that goes up and every chair that comes down.
2. If the counts differ, do not stop the lift.
3. After 10:00, never ride the last chair.
The last run ended at nine. I counted. Sixty chairs up. Sixty chairs down.
At ten, I counted again, to be sure. Sixty up. Fifty-nine down.
Rule two said keep it running. So I did.
At eleven, fifty-nine again. One chair went up the mountain and never came back.
I read rule two for a long time.
Then I pulled the lever.
The cable groaned and stopped.
Far up in the dark, a chair swayed, and a man in an orange coat waved his hat at me.
It was the night groomer. Nobody had seen him since the February storm.
Nobody had ever stopped the lift for him.
I walked up the slope and brought him down.
The next night, I taped a new rule under the others.
4. If the count is one short, stop the lift.
```

## Beats

| Beat | Lines |
|---|---|
| The setting and the warning | "My first night running the ski lift..." |
| The rules, one a line | Rules 1 to 3, then the counts at nine and ten as the glimpse that rule one matters |
| The problem | Fifty-nine down, and rule two says keep it running |
| The rule broken | "Then I pulled the lever." |
| The turn and the last line | The groomer on the stopped chair, then rule 4 |

## On screen

1. Count every chair that goes up and every chair that comes down.
2. If the counts differ, do not stop the lift.
3. After 10:00, never ride the last chair.
4. If the count is one short, stop the lift. (stays to the last frame)

## Checker

`node skills/rules-horror-story/check.mjs --seconds 75 the-last-chair.txt`

```text
PASS  setting and warning: "My first night running the ski lift, the old operator taped three rules inside the booth."
PASS  numbered rules: 3 rules handed out (a short holds three to five; a minute about four)
PASS  rules early: the first rule starts at 9% of the words (the one-minute template reads them from about 5 to 30 seconds)
PASS  specific rules: 1 of 3 name a time, a number or a color; every rule should name a time, a number, an object or a place
PASS  unexplained rules: no rule says why it exists
PASS  length: 185 words, about 78 seconds at 143 words a minute
PASS  length vs target: aimed at 75 s, about 179 words; this is 3% over
PASS  first person: told as "I"
PASS  new rule last: "4. If the count is one short, stop the lift."
PASS  implied, not shown: no gore words

0 FAIL, 0 WARN
```
