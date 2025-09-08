function calcularPrecoFinal(nomeCliente, valorCompra) {
    if (valorCompra < 0) {
        console.log('Valor inválido')
    } else if (valorCompra <= 500) {
        console.log(`O(a) cliente ${nomeCliente} fez uma compra de R$ ${valorCompra}. Desconto aplicado: 5%. Preço final: R$ ${valorCompra - (valorCompra * 0.05)}`);
    }else if (valorCompra <= 1000) {
        console.log(`O(a) cliente ${nomeCliente} fez uma compra de R$ ${valorCompra}. Desconto aplicado: 10%. Preço final: R$ ${valorCompra - (valorCompra * 0.10)}`);
    }else if (valorCompra > 1000) {
        console.log(`O(a) cliente ${nomeCliente} fez uma compra de R$ ${valorCompra}. Desconto aplicado: 15%. Preço final: R$ ${valorCompra - (valorCompra * 0.15)}`);
    }
}

calcularPrecoFinal('Maria', 450)
calcularPrecoFinal('Nicoly', 600)
calcularPrecoFinal('Felipe', 1200)