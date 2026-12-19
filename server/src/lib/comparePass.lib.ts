import bcrypt from "bcryptjs";

const comparePass = async ({
  pass,
  hashPass,
}: {
  pass: string;
  hashPass: string;
}) => {
  const isUserAuth = await bcrypt.compare(pass, hashPass);
  return isUserAuth;
};
export default comparePass;
