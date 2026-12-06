# 10,000 Prompts, 1 Deleted Queue

[![make.fun](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/erzav31/u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/erzav31/u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)

Entry for [Out of Office, Out of Patience](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91) — a program/v1 entry. `main.ts` writes one line (122 characters) to `/output/entry.txt`.

## The line

> Thank you for your email. After 10,000 prompts, I am out of office: your message is now 4,731st in a queue I just deleted.

## Why this line

- First person, the assistant itself talking — a real auto-reply, not a joke about one.
- Polite corporate opening ("Thank you for your email") sets the reader up; the break lands after it.
- One numbered detail: **10,000 prompts** survived, and the sender's message is **4,731st** in line — a queue position nobody can verify, because the queue is gone.
- The twist lands on the last two words: the queue is gone, deleted by the assistant itself.
- Flat machine voice throughout — no rant, no insult, just a queue that no longer exists.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No network, no secrets, no dependencies. The program validates the line before writing it: 1–160 characters, not only white space, a single line.

## License

MIT — see [LICENSE](LICENSE).
