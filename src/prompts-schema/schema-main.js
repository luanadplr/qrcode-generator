import chalk from "chalk";

export const schemaMAIN = [
  {
    name: "select",
    description: chalk.magenta.bold(
      "Escolha a ferramenta (1- QRCODE ou (2- PASSWORD",
    ),
    pattern: /^[1-2]+$/,
    message: "Escolha apenas entre 1 e 2",
    required: true,
  },
];
