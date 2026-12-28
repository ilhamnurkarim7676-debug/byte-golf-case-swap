import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const input = readFileSync(`${inputDir}/${inputName}`);
const outputName = inputName.replace(/\.in$/, ".out");

const output = Buffer.from(input);

for (let i = 0; i < output.length; i++) {
  const byte = output[i];
  const isUppercase = byte >= 65 && byte <= 90;
  const isLowercase = byte >= 97 && byte <= 122;
  if (isUppercase || isLowercase) output[i] = byte ^ 32;
}

writeFileSync(`${outputDir}/${outputName}`, output);
