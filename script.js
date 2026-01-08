let cart=document.querySelector(".cart")
let shop=document.querySelector("#menu-shop")
let close=document.getElementById("close")

shop.addEventListener("click",()=>cart.classList.add("active"))
close.addEventListener("click",()=>cart.classList.remove("active"))

const addCardButton =document.querySelectorAll(".add_cart")


addCardButton.forEach(button=>{
    button.addEventListener("click",event=>{
        const productBox = event.target.closest(".shop-box");
        addToCard(productBox )
    })
})


const CartContainer=document.querySelector(".cart-container");

const addToCard = productBox =>{
    const productImg=productBox.querySelector("img").src;
    const productPrice=productBox.querySelector(".prezzo").textContent;
    const productName=productBox.querySelector(".product-name").textContent;
     
    const cartIems=document.querySelectorAll(".cart-product-name");
      for(let item of cartIems){
       if(item.textContent === productName){/* 
         alert("Questo articolo esite già.") */
         window.confirm("Questo articolo esite già.")
         return
       }
       }

    const cartBox=document.createElement("div");
    cartBox.classList.add("cart-box");
    cartBox.innerHTML=`
           <img src="${productImg}"  class="cart-img">
            <div class="cart-detail">
                <h2 class="cart-product-name">${productName}</h2>
                <span class="cart-prezzo">${productPrice}</span>
                <div class="quantita">
                <button class="decrement">-</button>
                <span class="number">1</span>
                <button class="increment">+</button>
                </div>
            </div>
            <i class="fa-solid fa-trash cart-remove"></i>
     
      `;
      
      CartContainer.appendChild(cartBox);

      cartBox.querySelector(".cart-remove").addEventListener("click",()=>{
        cartBox.remove();
         updateCount(-1)
         UpdateToprice();
      });

      cartBox.querySelector(".quantita").addEventListener("click", event => {
    const NumeroElemento = cartBox.querySelector(".number");
    const decrement = cartBox.querySelector(".decrement");
    const increment = cartBox.querySelector(".increment");

    let quantita = parseInt(NumeroElemento.textContent);

    if (event.target.classList.contains("decrement") && quantita > 1) {
        quantita--;
        decrement.style.color = quantita === 1 ? "#ff2323" : "";
    } 
    else if (event.target.classList.contains("increment")) {
        quantita++;
        increment.style.color = "rgba(1, 132, 60, 1)";
    }

    NumeroElemento.textContent = quantita;
    UpdateToprice();
});

     updateCount(1)
    UpdateToprice()
}

const UpdateToprice= () =>{
    const totalePrice=document.querySelector(".totale-prezzo")
    const totalebox=document.querySelectorAll(".cart-box")

    let tot=0;
  totalebox.forEach(box =>{
    const priceElement=box.querySelector(".cart-prezzo");
    const numeroElement=box.querySelector(".number");
    const price=priceElement.textContent.replace("€","")
    const quantita =numeroElement.textContent;
    tot += price * quantita;

  })
  totalePrice.textContent=`€${tot}`

}
let countCard=0;

const updateCount = change =>{
    const cardBade=document.querySelector(".card-shop")

      countCard +=change;
       if(countCard > 0){
        cardBade.style.visibility="visible";
        cardBade.textContent=countCard;

       }
       else{
        cardBade.style.visibility="hidden";
        cardBade.textContent="";
       }
}

const byButton=document.querySelector(".btn-compra");
  byButton.addEventListener("click",() =>{
    const cardbox=document.querySelectorAll(".cart-box");
    if(cardbox.length === 0){
        alert("il tuo carello è vuoto. ")
        return
    }
    cardbox.forEach(box=>box.remove() )
    countCard=0;
    updateCount(0)
    UpdateToprice();
    alert("grazie per aver scelto noi !")
  })