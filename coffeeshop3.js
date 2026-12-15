// سبد خرید
let cart = [];

// 1. اضافه کردن محصول به سبد خرید
function addToCart(name, price) {

let product = cart.find(item => item.name === name);

if (product) {

    product.quantity++;

} else {

    cart.push({
        name: name,
        price: price,
        quantity: 1
    });

}

updateCart();

alert(name + " به سبد خرید اضافه شد!");
}

// 2. نمایش محصولات و محاسبه قیمت
function updateCart() {

let items = document.getElementById("cartItems");

let count = 0;
let total = 0;

items.innerHTML = "";

cart.forEach((item, index) => {

    count += item.quantity;

    total += item.price * item.quantity;

    items.innerHTML += `

        <div class="cart-item">

            <span>${item.name}</span>

            <span>${item.quantity} عدد</span>

            <span>${item.price * item.quantity} افغانی</span>

            <button
                class="remove-item"
                onclick="removeItem(${index})">

                حذف

            </button>

        </div>

    `;

});

if (cart.length === 0) {

    items.innerHTML = "سبد خرید شما خالی است.";

}

document.getElementById("cartCount").innerText = count;

document.getElementById("totalCount").innerText = count;

document.getElementById("totalPrice").innerText = total;
}

// 3. حذف محصول
function removeItem(index) {

cart.splice(index, 1);

updateCart();
}

// 4. باز کردن پنجره سبد خرید
document.getElementById("cartIcon").onclick = function(e) {

e.preventDefault();

document.getElementById("cartModal").style.display = "flex";
};

// 5. بستن پنجره سبد خرید
document.getElementById("closeCart").onclick = function() {

document.getElementById("cartModal").style.display = "none";
};

// 6. بستن پنجره با کلیک بیرون
document.getElementById("cartModal").onclick = function(e) {

if (e.target === this) {

    this.style.display = "none";

}
};

// 7. نمایش اولیه سبد خرید
// دکمه خریداری
document.getElementById("purchaseBtn").onclick = function() {

if (cart.length === 0) {

    alert("سبد خرید شما خالی است!");

    return;

}

alert("از خرید شما متشکریم ❤️");

cart = [];

updateCart();
};
updateCart();
document.getElementById("cartIcon").onclick = function(e) {

e.preventDefault();

document.getElementById("cartModal").style.display = "flex";
};