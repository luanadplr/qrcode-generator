import chalk from "chalk";
import handlePASSWORD from "./handle.js";

export default async function createPASSWORD() {
  console.log(chalk.green("✅ PASSWORD Gerado com sucesso!\n"));
  console.log("PASSWORD: ", await handlePASSWORD());
}
