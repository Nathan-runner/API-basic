import express from "express";
import produtoRoutes from "./Routes/produtoRoutes.js";

const app = express();
const PORT = 3000;
app.use(express.json());
app.use("/API", produtoRoutes);

app.listen(PORT, () => {
    console.log("Servidor rodando");
});

app.use("/", (req, res) => {
    res.send("Bem-vidno à API do catálogo!");
});

export default app;