import { produtos } from "../Models/produtos.js";

class produtoController {
    listarProdutos(req, res) {
        try {
            res.status(200).json(produtos);
        } catch (error) {
            res.status(500).json({message: `${error.message} - falha ao listar os produtos`});
        }
    }

    buscarProdutoPorId(req, res) {
        try {
            const id = req.params.id;
            const produtoEncontrado = produtos.find(p => p.id == id);
            
            if (produtoEncontrado) {
                res.status(200).json(produtoEncontrado);
            } else {
                res.status(404).json({ message: "Produto não encontrado" });
            }
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }

    cadastrarProduto(req, res) {
        try {
            const produtoNovo = req.body;
            produtos.push(produtoNovo);
            res.status(201).json({message: "Produto cadastrado com sucesso", produto: produtoNovo});
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao cadastrar o produto` });
        }
    }

    atualizarProduto(req, res) {
        try {
            const id = req.params.id;
            const index = produtos.findIndex(p => p.id == id);
            
            if (index !== -1) {
                produtos[index] = { ...produtos[index], ...req.body };
                res.status(200).json({message: "Produto atualizado com sucesso", produto: produtos[index]});
            } else {
                res.status(404).json({message: "Produto não encontrado"});
            }
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao atualizar o produto`});
        }
    }

    deletarProduto(req, res) {
        try {
            const id = req.params.id;
            const index = produtos.findIndex(p => p.id == id);
            
            if (index !== -1) {
                produtos.splice(index, 1);
                res.status(200).json({message: "Produto deletado com sucesso"});
            } else {
                res.status(404).json({message: "Produto não encontrado"});
            }
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao deletar o produto`});
        }
    }
}

export default new produtoController();
