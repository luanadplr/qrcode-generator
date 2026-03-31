import prompt from "prompt";
import chalk from "chalk";
import { mainPrompt } from "./prompts/prompt-main.js";

console.log("Hello, QR Code Generator World!");
(async function main() {
  prompt.get(mainPrompt, async (err, choose) => {
    if (choose.select == 1) console.log("Escolheu o QRCODE");
    if (choose.select == 2) console.log("Escolheu o PASSWORD");
  });

  prompt.start();
})();
