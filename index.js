import express from 'express';
import { prisma } from './s';

const app = express();

// Middlewares
app.use(express.json())

// Rotas
app.get("/", (req, res) => {
    res.send("Olá mundo")
});

app.get("/motoristas", async (req, res) => {
    res.json( await prisma.motoristas.findMany() )
});

// Ouvinte
app.listen(8000, () => {
    console.log("Servidor on: http://localhost:8000");
});

