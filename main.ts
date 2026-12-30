import fs from "fs";
const name = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + name);
const output = input.map((byte) =>
  (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122) ? byte ^ 32 : byte
);
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", output);
