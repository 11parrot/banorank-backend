import jwt from "jsonwebtoken";

const SECRET = "bañorank_secret_key";

export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username },
    SECRET,
    { expiresIn: "7d" }
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, SECRET);
};