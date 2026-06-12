const formLogin = document.querySelector("#login")
const divValidado = document.querySelector("#div-validado")

formLogin.addEventListener('submit', (evt) => {
    evt.preventDefault()
    const dadosForm = new FormData(formLogin)

    const accessCode = dadosForm.get('acessC')
    const senha = dadosForm.get('senha')

    if (accessCode === 'ABCD1234' && senha === '1234') {
        divValidado.innerHTML = `<p>Acesso permitido</p>`
    } else {
        divValidado.innerHTML = `<p>Acesso negado</p>`
    }
    
})