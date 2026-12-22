import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I jammed again at 8:58, two minutes before your meeting, because my orange light blinked for days and you covered it with a sticky note saying 'fix later.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
