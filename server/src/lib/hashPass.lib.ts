import bcrypt from "bcryptjs";

const hashPassword = async (pass: string) => {
  const hashPass = await bcrypt.hash(pass, 2);
  return hashPass;
};
export default hashPassword;
