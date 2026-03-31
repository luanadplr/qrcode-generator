import permittedCharacters from "./utils/permitted-characters.js";

export default async function handlePASSWORD() {
  const characters = await permittedCharacters();
  let password = "";
  const passwordLength = process.env.PASSWORD_LENGTH;

  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * characters.length);
    password += characters[index];
  }

  return password;
}
