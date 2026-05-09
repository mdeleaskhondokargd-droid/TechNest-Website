let products = [
  {
    name:"Headphone",
    price:120,
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  }
]

function renderProducts(){

  let list = document.getElementById("productList")

  list.innerHTML = ""

  products.forEach(p=>{

    list.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
      </div>
    `
  })

}

function addProduct(){

  let name = document.getElementById("pName").value
  let price = document.getElementById("pPrice").value
  let image = document.getElementById("pImage").value

  products.push({name,price,image})

  renderProducts()

}

/* HERO SLIDER */

let slides = document.querySelectorAll(".slide")
let index = 0

setInterval(()=>{

  slides[index].classList.remove("active")

  index = (index + 1) % slides.length

  slides[index].classList.add("active")

},3000)

renderProducts()