import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import mocksRouter from "./routes/mocks.router.js";
import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB
connectDB();

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Backend III funcionando con ES Modules");
});

// Rutas
app.use("/api/mocks", mocksRouter);
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);

// Puerto
const PORT = 8080;

app.listen(PORT, () => {
  console.log(`🟢 Servidor escuchando en puerto ${PORT}`);
});
