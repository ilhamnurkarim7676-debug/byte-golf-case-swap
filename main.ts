const fs = require("node:fs");
const { MAKEFUN_INPUT_DIR: inputDir = "/input", MAKEFUN_OUTPUT_DIR: outputDir = "/output" } = process.env;
const fileName = fs.readdirSync(inputDir)[0];
const output = Buffer.from(fs.readFileSync(inputDir + "/" + fileName));
for (let i = 0; i < output.length; i++) {
  const byte = output[i];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) output[i] = byte ^ 32;
}
fs.writeFileSync(outputDir + "/" + fileName.replace(".in", ".out"), output);
