let cart = JSON.parse(localStorage.getItem("foodCart")) || [];

function saveCart(){

    localStorage.setItem(
        "foodCart",
        JSON.stringify(cart)
    );
}

function addToCart(name, price){

    const existing =
    cart.find(item => item.name === name);

    if(existing){

        existing.quantity += 1;
    }

    else{

        cart.push({

            name:name,
            price:price,
            quantity:1
        });
    }

    saveCart();

    renderCart();

    renderReviewCart();

    alert(name + " added to cart");
}

function renderCart(){

    const cartContainer =
    document.getElementById("cart-items");

    if(!cartContainer) return;

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        cartContainer.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${item.name}</h3>

                <p>$${item.price}</p>

            </div>

            <div class="quantity-controls">

                <button
                class="qty-btn"
                onclick="decreaseQty(${index})"
                >
                    -
                </button>

                <span>${item.quantity}</span>

                <button
                class="qty-btn"
                onclick="increaseQty(${index})"
                >
                    +
                </button>

            </div>

        </div>
        `;
    });

    const totalElement =
    document.getElementById("total");

    if(totalElement){

        totalElement.innerText =
        total.toFixed(2);
    }
}

function renderReviewCart(){

    const container =
    document.getElementById(
        "review-cart-items"
    );

    if(!container) return;

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        container.innerHTML += `

        <div class="order-cart-item">

            <div>

                <h3>${item.name}</h3>

                <p>$${item.price}</p>

            </div>

            <div class="order-cart-controls">

                <button
                onclick="decreaseQty(${index})"
                >
                    -
                </button>

                <span>${item.quantity}</span>

                <button
                onclick="increaseQty(${index})"
                >
                    +
                </button>

                <button
                onclick="removeCartItem(${index})"
                >
                    🗑
                </button>

            </div>

        </div>
        `;
    });

    const totalElement =
    document.getElementById(
        "review-total"
    );

    if(totalElement){

        totalElement.innerText =
        total.toFixed(2);
    }
}

function increaseQty(index){

    cart[index].quantity++;

    saveCart();

    renderCart();

    renderReviewCart();
}

function decreaseQty(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;
    }

    else{

        cart.splice(index,1);
    }

    saveCart();

    renderCart();

    renderReviewCart();
}

function removeCartItem(index){

    cart.splice(index,1);

    saveCart();

    renderCart();

    renderReviewCart();
}

function clearCart(){

    cart = [];

    saveCart();

    renderCart();

    renderReviewCart();
}

function validateOrder(event){

    event.preventDefault();

    if(cart.length === 0){

        alert(
            "Your cart is empty. Please add items before placing order."
        );

        return false;
    }

    window.location.href = "tq.html";

    return false;
}

function openMenuDialog(dialogId,element){

    const dialogs =
    document.querySelectorAll(".menu-dialog");

    dialogs.forEach(dialog=>{

        dialog.style.display = "none";
    });

    const dialog =
    document.getElementById(dialogId);

    dialog.style.display = "block";

    const rect =
    element.getBoundingClientRect();

    let left =
    rect.right + 25;

    let top =
    rect.top;

    if(left + 340 > window.innerWidth){

        left =
        rect.left - 340;
    }

    if(top + 320 > window.innerHeight){

        top =
        window.innerHeight - 340;
    }

    dialog.style.left =
    left + "px";

    dialog.style.top =
    top + "px";
}

function closeDialog(){

    document
    .querySelectorAll(".menu-dialog")
    .forEach(dialog=>{

        dialog.style.display = "none";
    });
}

window.onload = function(){

    renderCart();

    renderReviewCart();
};