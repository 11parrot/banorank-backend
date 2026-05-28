import app from "./app.js";
import { createServer } from "http";
import { Server } from "socket.io";
import prisma from "../config/prisma.js";

const httpServer = createServer(app);

// Configuración avanzada de CORS para que Vercel y tu celular se conecten sin bloqueos
const io = new Server(httpServer, {
  cors: { 
    origin: [
      "https://banorank.vercel.app", 
      "http://localhost:5173" // Para que puedas seguir probando en tu PC local
    ],
    methods: ["GET", "POST"],
    credentials: true
  },
});

let onlineUsers = new Map();

const colors = [
  "#EA580C", // Naranja
  "#16A34A", // Verde
  "#2563EB", // Azul
  "#D946EF", // Magenta
  "#CA8A04", // Amarillo
  "#0D9488", // Teal
  "#9333EA", // Morado
];

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

async function sendUpdatedRanking() {
  try {
    const ranking = await prisma.bathroom.findMany({
      orderBy: [
        { rating: "desc" },
        { name: "asc" }
      ],
    });
    io.emit("ranking_updated", ranking);
  } catch (err) {
    console.log("Error al calcular ranking:", err.message);
  }
}

io.on("connection", async (socket) => {
  // 🔐 Extraemos el nombre directamente desde la autenticación del socket inicial (Handshake)
  const username = socket.handshake.auth?.username;
  
  console.log(`Usuario conectado: ${socket.id} (${username || "Sin Nombre"})`);

  // Si viene con un nombre de usuario válido, lo registramos de inmediato sin esperar el "join"
  if (username) {
    onlineUsers.set(socket.id, {
      username,
      color: getRandomColor(),
    });
    
    // Forzar emisión inmediata a todos los conectados
    io.emit("users_online", onlineUsers.size);
    io.emit("users_list", Array.from(onlineUsers.values()));
  }

  // 1. Carga inicial de baños
  try {
    const bathrooms = await prisma.bathroom.findMany({
      orderBy: [
        { rating: "desc" },
        { name: "asc" }
      ],
    });
    socket.emit("load_bathrooms", bathrooms);
  } catch (err) {
    console.log("Error cargando baños:", err.message);
  }

  // 2. Carga inicial de reportes
  try {
    const reports = await prisma.report.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { username: true } },
        bathroom: { select: { name: true, tower: true } }
      }
    });
    socket.emit("load_reports", reports);
  } catch (err) {
    console.log("Error cargando reportes:", err.message);
  }

  // 3. Carga inicial de mensajes (Historial persistente)
  try {
    const chatHistory = await prisma.chatMessage.findMany({
      take: 30,
      orderBy: { createdAt: "asc" },
    });
    socket.emit("load_chat_history", chatHistory);
  } catch (err) {
    console.log("Error cargando historial de chat:", err.message);
  }

  // 👤 Registro al entrar (Respaldo por si el frontend antiguo insiste con el evento)
  socket.on("join", (explicitUsername) => {
    const activeName = explicitUsername || username;
    if (!activeName) return;

    if (!onlineUsers.has(socket.id)) {
      onlineUsers.set(socket.id, {
        username: activeName,
        color: getRandomColor(),
      });
      io.emit("users_online", onlineUsers.size);
      io.emit("users_list", Array.from(onlineUsers.values()));
    }
  });

  // 💬 Chat global en tiempo real (Persistente)
  socket.on("send_message", async (data) => {
    try {
      const userSession = onlineUsers.get(socket.id);
      const usernameActual = userSession?.username || "Anónimo";
      const userColor = userSession?.color || "#EA580C";

      if (!data.mensaje || !data.mensaje.trim()) return;

      const savedMessage = await prisma.chatMessage.create({
        data: {
          username: usernameActual,
          message: data.mensaje.trim(),
          color: userColor
        }
      });

      io.emit("receive_message", {
        id: savedMessage.id,
        usuario: savedMessage.username,
        mensaje: savedMessage.message,
        color: savedMessage.color,
        createdAt: savedMessage.createdAt
      });

    } catch (err) {
      console.log("Error procesando o guardando mensaje:", err.message);
    }
  });

  // 📡 Reportes de baños
  socket.on("send_report", async (data) => {
    try {
      const userSession = onlineUsers.get(socket.id);
      if (!userSession) return;

      const dbUser = await prisma.user.findUnique({
        where: { username: userSession.username }
      });

      if (!dbUser) return;

      const newReport = await prisma.report.create({
        data: {
          bathroomId: parseInt(data.bathroomId),
          userId: dbUser.id,
          status: data.status,
          comment: data.comment || ""
        },
        include: {
          user: { select: { username: true } },
          bathroom: { select: { name: true, tower: true } }
        }
      });

      await prisma.bathroom.update({
        where: { id: parseInt(data.bathroomId) },
        data: { status: data.status }
      });

      io.emit("new_report_received", newReport);
      await sendUpdatedRanking();

    } catch (err) {
      console.log("Error procesando reporte:", err.message);
    }
  });

  // ❌ Desconexión (Actualiza contadores al salir)
  socket.on("disconnect", () => {
    onlineUsers.delete(socket.id);
    io.emit("users_online", onlineUsers.size);
    io.emit("users_list", Array.from(onlineUsers.values()));
  });
});

httpServer.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});