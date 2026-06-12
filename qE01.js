const formNumeros = document.querySelector("#numeros")
const divDivisivel = document.querySelector("#div-divisivel")

formNumeros.addEventListener('submit',(evt)=>{
    evt.preventDefault()
    const dadosForm = new FormData(formNumeros)

    const num = dadosForm.get('num')

    if(num % 3 === 0 && num % 7 === 0){
        divDivisivel.innerHTML = `<p>${num} é divisível por 3 e por 7</p>`
    }else if(num % 3 === 0){
        divDivisivel.innerHTML = `<p>${num} é divisível por 3</p>`
    }else if(num % 7 === 0){
        divDivisivel.innerHTML = `<p>${num} é divisível por 7</p>`
    }else{
        divDivisivel.innerHTML = `<p>${num} não é divisível por 3 nem por 7</p>`
    }
})