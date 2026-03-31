import prompt from "prompt";
import { schemaMAIN } from "./prompts-schema/schema-main.js";
import createQRCODE from "./services/qr-code/create.js";
import createPASSWORD from "./services/password/create.js";

console.log("Hello, QR Code Generator World!");
(async function main() {
  prompt.get(schemaMAIN, async (err, choose) => {
    if (err) {
      console.log(err);
      return;
    }

    if (choose.select == 1) await createQRCODE();
    if (choose.select == 2) await createPASSWORD();
  });
  prompt.start();
})();
