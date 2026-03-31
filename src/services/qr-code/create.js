import prompt from "prompt";
import { qrCodePrompt } from "../../prompts/prompt-qrcode.js";
import handleQRCODE from "./handle.js";

export default async function createQRCODE() {
  prompt.get(qrCodePrompt, handleQRCODE);
  prompt.start();
}
