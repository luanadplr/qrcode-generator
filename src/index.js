import prompt from "prompt";
import { mainPrompt } from "./prompts/prompt-main.js";
import createQRCODE from "./services/qr-code/create.js";

console.log("Hello, QR Code Generator World!");
(async function main() {
  prompt.get(mainPrompt, async (err, choose) => {
    if (choose.select == 1) await createQRCODE();
    if (choose.select == 2) console.log("Escolheu o PASSWORD");
  });

  prompt.start();
})();
