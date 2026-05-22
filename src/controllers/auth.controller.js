import prisma from "../../config/prisma.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../config/jwt.js";

/* 🔐 REGISTER */
export const register = async (req, res) => {
  try {
    const { username, password } = req.body;

    // validar si existe usuario
    const exist = await prisma.user.findUnique({
      where: { username },
    });

    if (exist) {
      return res.status(400).json({ error: "Usuario ya existe" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // crear usuario
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        color: "#FF5733",
      },
    });

    // token
    const token = generateToken(user);

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        color: user.color,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al registrar" });
  }
};

/* 🔑 LOGIN */
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // buscar usuario
    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      return res.status(404).json({ error: "Usuario no existe" });
    }

    // validar password
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    // token
    const token = generateToken(user);

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        color: user.color,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error en login" });
  }
};