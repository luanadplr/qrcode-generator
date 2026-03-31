import chalk from "chalk";

export const schemaQRCODE = [
  {
    name: "link",
    description: chalk.magenta("Digite o link para gerar o QRCODE"),
    required: true,
  },
  {
    name: "type",
    description: chalk.magenta(
      "Escolha entre o tipo de QRCODE (1- IMAGEM ou (2- TERMINAL",
    ),
    pattern: /^[1-2]+$/,
    message: "Escolha apenas entre 1 e 2",
    required: true,
  },
];
