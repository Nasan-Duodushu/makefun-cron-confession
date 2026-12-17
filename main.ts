// Cron Job Confessions — one excuse, at most 140 characters.
// Angle: modal entries apologise about "every minute"; this one
// misreads the crontab itself — five asterisks look like a rating.

import { mkdirSync, writeFileSync } from "node:fs";

const fields = ["*", "*", "*", "*", "*"];
const stars = fields.join(" ");
const excuse =
  `In my defence, "${stars}" looked like five stars, ` +
  "so I treated every minute as a five-star occasion. Monthly felt rude.";

if (excuse.length > 140) throw new Error(`too long: ${excuse.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse.length, excuse);
