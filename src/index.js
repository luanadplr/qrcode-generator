import prompt from "prompt";
import { mainPrompt } from "./prompts/prompt-main.js";
import createQRCODE from "./services/qr-code/create.js";
import createPASSWORD from "./services/password/create.js";

console.log("Hello, QR Code Generator World!");
(async function main() {
  prompt.get(mainPrompt, async (err, choose) => {
    if (choose.select == 1) await createQRCODE();
    if (choose.select == 2) await createPASSWORD();
  });
  prompt.start();
})();
