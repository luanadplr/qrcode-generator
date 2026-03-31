import prompt from "prompt";
import { schemaQRCODE } from "../../prompts-schema/schema-qrcode.js";
import handleQRCODE from "./handle.js";

export default async function createQRCODE() {
  prompt.get(schemaQRCODE, handleQRCODE);
  prompt.start();
}
