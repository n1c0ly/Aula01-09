


// function assarPizza(){
//     setTimeout(() => {
// console.log("Pizza pronta!")
//     },3000)
// }
// console.log("Preparando a pizza")
// assarPizza();
// console.log("Comendo a pizza")


// console.log("1. Iniciado")
// setTimeout(() => {
// console.log("2. Executando")
// }, 3000);
// console.log("3. Finalizando")


//-------------------callbacks-----------------------------


const buscarUsuario =  new Promise((resolve, reject)=> {
console.log("Buscando usuário no banco de dados...")
setTimeout(()=>{
const encontrado = true

if(encontrado){
    resolve({nome : "Nicoly", idade: 19})
}else{
    reject("Usuário não encontrado")
}
}, 3000)
})

buscarUsuario
    .then((res)=>console.log(res.nome))
    

// const verificarResultado = new Promise((resolve, reject) => {
//     let result = 1 + 2
//     if (result == 2) {
//         resolve("Uhuuuul! Número 2")

//     } else {
//         reject("Oops! O número não é 2")
//     }
// })

// verificarResultado
//     .then((res)=> console.log(res))
//     .catch((err)=> console.log(err))


// function verificarResultado(callbackSucesso, callbackErro) {
//     let result = 1 + 2

//     if (result == 2) {
//         callbackSucesso()
//     } else {
//         callbackErro()
//     }
// }

// function sucesso() {
//     console.log("Uhuuuul! Número 2")
// }

// function erro() {
//     console.log("Oops! O número não é 2")
// }

// verificarResultado(sucesso, erro)

// function pedirComida(callBack){
//     setTimeout(()=>{
//         console.log("Pedido pronto")
//         callBack()
//     }, 3000)
// }

// function comerComida(){
// console.log("Comendo a comida")

// }

// pedirComida(comerComida)


// function assarPizza(callBack){
//     setTimeout(()=> {
//         console.log("Pizza pronta!")
//         callBack()
//     }, 3000)
// }

// function comerPizza(){
// console.log("Comendo pizza ")
// }

// assarPizza(comerPizza)

// function suco(parametro){
//     console.log(`Suco com sabor de ${parametro}`)
// }

// function suco2(){

// }

// suco(suco2)