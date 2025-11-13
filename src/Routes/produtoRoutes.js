import express from "express";
import produtoController from "../Controllers/produtoController.js";

const routes = express.Router();

routes.get("/produtos", produtoController.listarProdutos.bind(produtoController));
routes.get("/produtos/:id", produtoController.buscarProdutoPorId.bind(produtoController));
routes.post("/produtos", produtoController.cadastrarProduto.bind(produtoController));
routes.put("/produtos/:id", produtoController.atualizarProduto.bind(produtoController));
routes.delete("/produtos/:id", produtoController.deletarProduto.bind(produtoController));

export default routes;
