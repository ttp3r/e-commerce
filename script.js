let total = 0;
function comprar (nome, preco) {
    total += preco;
    document.getElementById("total").textContent = "Total: R$ " + total;
}