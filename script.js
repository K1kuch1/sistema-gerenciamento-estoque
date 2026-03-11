let produtos = [];

function addProduto() {
    let nome = document.getElementById("nome").value;
    let quantidade = document.getElementById("quantidade").value;
    let valor = document.getElementById("valor").value;
    console.log(nome, quantidade, valor);

    let produto = {
        nome: nome, quantidade: quantidade, valor: valor
    };
    produtos.push(produto);
    atualizarLista();
}
function atualizarLista() {
    let lista = document.getElementById("listaDeProdutos");
    lista.innerHTML = "";
    produtos.forEach((produto, index) => {
        let item = document.createElement("li");
        item.innerHTML = produto.nome + " - Quantidade: " + produto.quantidade + " - Valor: R$: " + produto.valor;
        lista.appendChild(item);
    });
}