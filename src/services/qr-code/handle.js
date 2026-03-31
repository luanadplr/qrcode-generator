import chalk from "chalk";
import qr from "qrcode-terminal";

export default async function handleQRCODE(err, result) {
  if (err) {
    console.log(chalk.red.bold("❌ ERRO NA APLICAÇÃO"));
    return;
  }

  const isSmall = result.type == 2;
  qr.generate(result.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("✅ QRCODE Gerado com sucesso!\n"));
    console.log(qrcode);
  });
}
