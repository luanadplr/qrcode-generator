export default async function handlePASSWORD() {
  let characters = [];
  let password = "";
  const passwordLength = process.env.PASSWORD_LENGTH;

  if (process.env.UPPERCASE_LETTER === "true")
    characters.push(..."ABCDEFGHIJKLMNOPQRSTUVXWYZ");
  if (process.env.LOWERCASE_LETTERS === "true")
    characters.push(..."abcdefghijklmnopqrstuvxwyz");
  if (process.env.NUMBERS === "true") characters.push(..."0123456789");
  if (process.env.SPECIAL_CHARACTERS === "true")
    characters.push(..."!@#$%&*()-_{}[]^~;");

  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * characters.length);
    password += characters[index];
  }

  return password;
}

// Insights: Adicionar funcionalidades de escolhas do tipo da senha
