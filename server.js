const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB Atlas"))
  .catch(error => console.log("Error al conectar:", error));

const VideojuegoSchema = new mongoose.Schema({
  nombre: String,
  desarrollador: String,
  genero: String,
  plataforma: String,
  precio: Number,
  anio: Number,
  clasificacion: String,
  stock: Number,
  imagen: String,
  descripcion: String
});

const Videojuego = mongoose.model("Videojuego", VideojuegoSchema);

// MOSTRAR
app.get("/videojuegos", async (req, res) => {
  const videojuegos = await Videojuego.find();
  res.json(videojuegos);
});

// AGREGAR
app.post("/videojuegos", async (req, res) => {
  const nuevoVideojuego = new Videojuego(req.body);
  await nuevoVideojuego.save();
  res.json(nuevoVideojuego);
});

// EDITAR
app.put("/videojuegos/:id", async (req, res) => {
  const videojuego = await Videojuego.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(videojuego);
});

// ELIMINAR
app.delete("/videojuegos/:id", async (req, res) => {
  await Videojuego.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Videojuego eliminado" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});