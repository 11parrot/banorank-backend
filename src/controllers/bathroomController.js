import prisma from "../../config/prisma.js";

export const getBathrooms = async (req, res) => {
  try {
    const bathrooms = await prisma.bathroom.findMany();

    res.json(bathrooms);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo baños",
      error,
    });
  }
};

export const createBathroom = async (req, res) => {
  try {
    const { name, tower } = req.body;

    const bathroom = await prisma.bathroom.create({
      data: {
        name,
        tower,
      },
    });

    res.status(201).json(bathroom);
  } catch (error) {
    res.status(500).json({
      message: "Error creando baño",
      error,
    });
  }
};