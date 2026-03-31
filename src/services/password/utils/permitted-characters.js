export default async function permittedCharacters() {
  const permited = [];

  if (process.env.UPPERCASE_LETTER === "true")
    permited.push(..."ABCDEFGHIJKLMNOPQRSTUVXWYZ");

  if (process.env.LOWERCASE_LETTERS === "true")
    permited.push(..."abcdefghijklmnopqrstuvxwyz");

  if (process.env.NUMBERS === "true") permited.push(..."0123456789");

  if (process.env.SPECIAL_CHARACTERS === "true")
    permited.push(..."!@#$%&*()-_{}[]^~;");

  return permited;
}
