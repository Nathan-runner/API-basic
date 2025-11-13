

class Produto {
    constructor(id, nome, categoria, preco) {
        this.id = id;
        this.nome = nome;
        this.categoria = categoria;
        this.preco = preco;
    }
}

export const produtos = [
    new Produto(1, "Smartphone XYZ", "Eletrônicos", 1999.99),
    new Produto(2, "Notebook ABC", "Eletrônicos", 3499.49),
];

export default Produto;
