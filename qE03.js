const formProduto = document.querySelector("#produto")
const divLucro = document.querySelector("#div-lucro")

formProduto.addEventListener('submit', (evt) => {
    evt.preventDefault()
    const dadosForm = new FormData(formProduto)

    const nomeP = dadosForm.get('nome');
    const preco = dadosForm.get('preco');

    if(preco < 10){
        const lucro = preco * 0.7
        divLucro.innerHTML = `O lucro é de vender o produto ${nomeP} é de: R$${lucro.toFixed(2)}`
    }else if(preco >= 10 && preco <= 30){
        const lucro = preco * 0.5
        divLucro.innerHTML = `O lucro é de vender o produto ${nomeP} é de: R$${lucro.toFixed(2)}`
    }else if(preco > 30 && preco <= 50){
        const lucro = preco * 0.4
        divLucro.innerHTML = `O lucro é de vender o produto ${nomeP} é de: R$${lucro.toFixed(2)}`
    }else if(preco > 50){
        const lucro = preco * 0.3
        divLucro.innerHTML = `O lucro é de vender o produto ${nomeP} é de: R$${lucro.toFixed(2)}`
    }
})