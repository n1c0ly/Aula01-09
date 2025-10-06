let id = document.getElementById("id")
let nome = document.getElementById("nome")
let username = document.getElementById("username")
let email = document.getElementById("username")
let phone = document.getElementById("username")
let adress = document.getElementById("username")
let street = document.getElementById("username")
let zipcode = document.getElementById("username")
let company = document.getElementById("username")


fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {
        id.textContent = data[0].id
        nome.textContent = data[0].name
        username.textContent = data[0].username
        email.textContent = data[0].email
        phone.textContent = data[0].phone
        adress.textContent = data[0].adress
        street.textContent = data[0].street
        zipcode.textContent = data[0].zipcode
        company.textContent = data[0].compay
      
    })
