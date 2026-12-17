// Writes the submitted text: a reusable cold-email formula (<= 1000 chars).
const { writeFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const FORMULA = `Subject (pick one): {{first}}, quick question about {{pain}} | How {{company}} handles {{pain}} | {{trigger}} -> one idea for {{team}}

Hi {{first}},

Opener: saw {{trigger}} ({{detail}}) - guessing {{pain}} just got louder for {{role}}.

We help teams like {{company}} get {{outcome}} without {{cost}}. {{proof_one_liner}}.

CTA: open to a 15-minute call this week? Reply "yes" and I'll send two times that work.

Follow-up (3 days later): {{first}}, bumping this - if {{pain}} isn't a priority right now, when should I check back? One word ("later", "never", a month) is all I need.

{{your_name}} | {{product}} | {{link}}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), FORMULA);
