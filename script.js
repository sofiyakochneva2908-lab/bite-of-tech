var products = [
    {
        id: 1,
        name: "iPhone 13",
        price: 49990,
        image: "https://50.img.avito.st/image/1/1.w3zoPra4b5Xel62Q4gHBFtyebZNWn-2dnpptl1iXZ59e.DFKWvRuBW4eX1QmWGFvQTKd3rRwvWCTVfg6I696J-To",
        shortSpec: "6.1″ OLED, A15, 12MP",
        specs: {
            "Дисплей": "6.1″ Super Retina XDR, 60Hz",
            "Процессор": "A15 Bionic (6‑ядерный)",
            "Память": "4 ГБ RAM, 128 ГБ ROM",
            "Камера": "12 МП + 12 МП",
            "Батарея": "3240 мАч, до 19 ч видео",
            "Защита": "IP68",
            "Вес": "173 г",
            "Разъём": "Lightning"
        },
        reviews: [
            { name: "Антон", rating: 5, text: "Отличный телефон для повседневных задач." },
            { name: "Мария", rating: 4, text: "Хороший баланс цена/качество." }
        ]
    },
    {
        id: 2,
        name: "iPhone 13 Pro",
        price: 69990,
        image: "https://70.img.avito.st/image/1/1.bL-vI7a4wFaZigJT-3Y4y-eCwlARgkJe2YfCVB-KyFwZ.69vVUUM83_6Uiex1wDkL0fYX1D-7Doi5QJUQLSAAqYc",
        shortSpec: "6.1″ ProMotion, A15, 3x зум",
        specs: {
            "Дисплей": "6.1″ LTPO OLED, 120Hz ProMotion",
            "Процессор": "A15 Bionic (5‑ядерная графика)",
            "Память": "6 ГБ RAM, 256 ГБ ROM",
            "Камера": "12 МП + 12 МП телефото 3x + 12 МП",
            "Батарея": "3095 мАч, до 22 ч видео",
            "Защита": "IP68",
            "Вес": "203 г",
            "Особенности": "LiDAR"
        },
        reviews: [
            { name: "Денис", rating: 5, text: "120 Гц – космос. Камера шикарная." },
            { name: "Дарья", rating: 5, text: "Лучший компактный флагман." }
        ]
    },
    {
        id: 3,
        name: "iPhone 13 Pro Max",
        price: 79990,
        image: "https://30.img.avito.st/image/1/1.keC7iba4PQmNIP8MlYfW4fIoPw8FKL8BzS0_CwsgNQMN.CmHMREns0KMIuRFgdw1qyjHVDjHGYzX0lGTr-QB0sbM?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
        shortSpec: "6.7″ ProMotion, A15, батарея 28ч",
        specs: {
            "Дисплей": "6.7″ LTPO OLED, 120Hz",
            "Процессор": "A15 Bionic",
            "Память": "6 ГБ RAM, 512 ГБ ROM",
            "Камера": "12 МП + 12 МП телефото 3x + 12 МП",
            "Батарея": "4352 мАч, до 28 ч видео",
            "Защита": "IP68",
            "Вес": "238 г",
            "Разъём": "Lightning"
        },
        reviews: [
            { name: "Сергей", rating: 5, text: "Лучшая батарея в линейке 13." },
            { name: "Елена", rating: 5, text: "Экран огромный, удобно смотреть видео." }
        ]
    },
    {
        id: 4,
        name: "iPhone 14",
        price: 59990,
        image: "https://60.img.avito.st/image/1/1.GdhWfba4tTFg1Hc0aDUd52Tdtzfo3Dc5INm3M-bUvTvg.rEEeqHof3vBf45XmNMXwSgjpEc3E0cp-O19bDF-cPYM",
        shortSpec: "6.1″ OLED, A15, 12MP",
        specs: {
            "Дисплей": "6.1″ Super Retina XDR",
            "Процессор": "A15 Bionic (5‑ядерная графика)",
            "Память": "6 ГБ RAM, 128 ГБ ROM",
            "Камера": "12 МП + 12 МП",
            "Батарея": "3279 мАч, до 20 ч видео",
            "Защита": "IP68",
            "Вес": "172 г",
            "Аварийная связь": "спутниковая SOS"
        },
        reviews: [
            { name: "Владимир", rating: 5, text: "Надёжный телефон. Батарея лучше чем у 13." },
            { name: "Ольга", rating: 4, text: "Хороший, но без 120 Гц грустно." }
        ]
    },
    {
        id: 5,
        name: "iPhone 14 Pro",
        price: 84990,
        image: "https://w40.img.avito.st/image/1/1.3Wbld7a4cY_T3rOK02TuZdrXc4lb1vOHk9NzjVXeeYVT.boBQiWr9eJ5FqCc2GR02-gRCD9RoONZEpPJ7iswT70U",
        shortSpec: "6.1″ ProMotion, A16, 48MP",
        specs: {
            "Дисплей": "6.1″ LTPO OLED, 120Hz, Always-On",
            "Процессор": "A16 Bionic",
            "Память": "6 ГБ RAM, 256 ГБ ROM",
            "Камера": "48 МП + 12 МП телефото 3x + 12 МП",
            "Батарея": "3200 мАч, до 23 ч видео",
            "Динамический остров": "Да",
            "Вес": "206 г"
        },
        reviews: [
            { name: "Дмитрий", rating: 5, text: "Динамический остров удобен." },
            { name: "Анна", rating: 5, text: "48 МП камера – огонь." }
        ]
    },
    {
        id: 6,
        name: "iPhone 14 Pro Max",
        price: 94990,
        image: "https://20.img.avito.st/image/1/1.HDiUcra4sNGi23LUoAZdW6jSstcq0zLZ4tay0yTbuNsi.dvRdA3ROgWVJHYkkQecEPwrgrRQx8IDHshXWUIncqI4?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
        shortSpec: "6.7″ ProMotion, A16, 48MP",
        specs: {
            "Дисплей": "6.7″ LTPO OLED, 120Hz, Always-On",
            "Процессор": "A16 Bionic",
            "Память": "6 ГБ RAM, 512 ГБ ROM",
            "Камера": "48 МП + 12 МП телефото 3x + 12 МП",
            "Батарея": "4323 мАч, до 29 ч видео",
            "Вес": "240 г",
            "Динамический остров": "Да"
        },
        reviews: [
            { name: "Сергей", rating: 5, text: "Огромный экран и батарея." },
            { name: "Юлия", rating: 5, text: "Камера 48 МП – детализация супер." }
        ]
    },
    {
        id: 7,
        name: "iPhone 15",
        price: 69990,
        image: "https://00.img.avito.st/image/1/1.kbBoQra4PVle6_9cRkjjyFXiP1_W479RHuY_W9jrNVPe.JLnbbEma6P4DGXOrJM4oMFdlMH5I0sh23gHws2tC0VQ?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
        shortSpec: "6.1″ OLED, A16, 48MP, USB-C",
        specs: {
            "Дисплей": "6.1″ Super Retina XDR",
            "Процессор": "A16 Bionic",
            "Память": "6 ГБ RAM, 128 ГБ ROM",
            "Камера": "48 МП + 12 МП",
            "Батарея": "3349 мАч, до 20 ч видео",
            "Порт": "USB-C",
            "Динамический остров": "Да",
            "Вес": "171 г"
        },
        reviews: [
            { name: "Алексей", rating: 5, text: "USB-C – наконец-то!" },
            { name: "Екатерина", rating: 5, text: "Камера 48 МП отличная." }
        ]
    },
    {
        id: 8,
        name: "iPhone 15 Pro",
        price: 89990,
        image: "https://20.img.avito.st/image/1/1.33bsDba4c5_apLGa3mKCB9OtcZlSrPGXmqlxnVyke5Va.AqpPtwSkTsihKo50Twf1r7ypuhaGcAU-_GSSD3XtNkE?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
        shortSpec: "6.1″ ProMotion, A17 Pro, титан",
        specs: {
            "Дисплей": "6.1″ LTPO OLED, 120Hz",
            "Процессор": "A17 Pro (3нм)",
            "Память": "8 ГБ RAM, 256 ГБ ROM",
            "Камера": "48 МП + 12 МП телефото 3x + 12 МП",
            "Батарея": "3274 мАч, до 23 ч видео",
            "Материал": "Титан",
            "Вес": "187 г",
            "Порт": "USB-C 3.0"
        },
        reviews: [
            { name: "Денис", rating: 5, text: "Титан намного легче." },
            { name: "Виктория", rating: 5, text: "Кнопка действия – удобно." }
        ]
    },
    {
        id: 9,
        name: "iPhone 15 Pro Max",
        price: 109990,
        image: "https://10.img.avito.st/image/1/1.XUU5jra48awPOXOhD881PAUu86qHL3O6DyLzrokn-aaP.TNHz6NdavJJrzxxNaDAddJnvKRRNzjgCazk1P22Gzn0?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
        shortSpec: "6.7″ ProMotion, A17 Pro, 5x зум",
        specs: {
            "Дисплей": "6.7″ LTPO OLED, 120Hz",
            "Процессор": "A17 Pro",
            "Память": "8 ГБ RAM, 512 ГБ ROM",
            "Камера": "48 МП + 12 МП телефото 5x + 12 МП",
            "Батарея": "4422 мАч, до 29 ч видео",
            "Титан": "Да",
            "Вес": "221 г",
            "Порт": "USB-C 3.0"
        },
        reviews: [
            { name: "Илья", rating: 5, text: "5‑кратный зум – бомба!" },
            { name: "Светлана", rating: 5, text: "Лучший для видео." }
        ]
    },
    {
        id: 10,
        name: "iPhone 16",
        price: 79990,
        image: "https://e50.img.avito.st/image/1/1.N0X7yba4m6zNYFmpmYVpNMdpmapFaBmkjW2Zrktgk6ZN.DxH6egp5-ex16Zkh_UrU44xII10u3ex3Tqzj6G5nHBY",
        shortSpec: "6.1″ OLED, A18, 48MP",
        specs: {
            "Дисплей": "6.1″ Super Retina XDR",
            "Процессор": "A18 Bionic",
            "Память": "8 ГБ RAM, 128 ГБ ROM",
            "Камера": "48 МП + 12 МП",
            "Батарея": "3561 мАч, до 22 ч видео",
            "Кнопка действия": "Да",
            "Порт": "USB-C",
            "Вес": "170 г"
        },
        reviews: [
            { name: "Павел", rating: 5, text: "Кнопка действия удобна." },
            { name: "Людмила", rating: 4, text: "Жаль, не ProMotion." }
        ]
    },
    {
        id: 11,
        name: "iPhone 16 Pro",
        price: 99990,
        image: "https://40.img.avito.st/image/1/1.5ZUUjra4SXwiJ4t5Us2gzCsuS3qqL8t0YipLfqQnQXai.EcKV7MmXKLouO_Jcti3i0KbLfdJM6qyGLCzaCWA26hM",
        shortSpec: "6.3″ ProMotion, A18 Pro, титан, 5x зум",
        specs: {
            "Дисплей": "6.3″ LTPO OLED, 120Hz",
            "Процессор": "A18 Pro",
            "Память": "8 ГБ RAM, 256 ГБ ROM",
            "Камера": "48 МП + 12 МП телефото 5x + 12 МП",
            "Батарея": "3355 мАч, до 27 ч видео",
            "Титан": "Да",
            "Вес": "194 г"
        },
        reviews: [
            { name: "Артём", rating: 5, text: "5x зум теперь на Pro." },
            { name: "Кристина", rating: 5, text: "Экран 6.3″ – золотая середина." }
        ]
    },
    {
        id: 12,
        name: "iPhone 16 Pro Max",
        price: 119990,
        image: "https://m70.img.avito.st/image/1/1.9ODUzba4WAniZJoMsJLPzeVtWg9qbNoBomlaC2RkUANi.RZ4y9h4m9ACWqH5sw7A11DLgDRo2YrlzfwwRVYWK8Is",
        shortSpec: "6.9″ ProMotion, A18 Pro, батарея 33ч",
        specs: {
            "Дисплей": "6.9″ LTPO OLED, 120Hz",
            "Процессор": "A18 Pro",
            "Память": "8 ГБ RAM, 512 ГБ ROM",
            "Камера": "48 МП + 12 МП телефото 5x + 12 МП",
            "Батарея": "4676 мАч, до 33 ч видео",
            "Титан": "Да",
            "Вес": "225 г"
        },
        reviews: [
            { name: "Максим", rating: 5, text: "Аккумулятор – зверь! Два дня." },
            { name: "Евгения", rating: 5, text: "Лучший для монтажа видео." }
        ]
    },
    {
        id: 13,
        name: "iPhone 17",
        price: 89990,
        image: "https://80.img.avito.st/image/1/1.CkEelLa4pqgoPWStBqh2TSE0pK6gNSSgaDCkqq49rqKo.jjsWQQh7P-nGn3SsDx4oaGbvjZ6sddWb-nFlqDgaueQ",
        shortSpec: "6.1″ OLED, A19, 48MP",
        specs: {
            "Дисплей": "6.1″ Super Retina XDR",
            "Процессор": "A19 Bionic",
            "Память": "8 ГБ RAM, 256 ГБ ROM",
            "Камера": "48 МП + 12 МП",
            "Батарея": "3700 мАч, до 24 ч видео",
            "ИИ": "Apple Intelligence",
            "Порт": "USB-C",
            "Вес": "172 г"
        },
        reviews: [
            { name: "Никита", rating: 5, text: "Apple Intelligence полезен." },
            { name: "Алина", rating: 4, text: "Опять 60 Гц." }
        ]
    },
    {
        id: 14,
        name: "iPhone 17 Pro",
        price: 109990,
        image: "https://40.img.avito.st/image/1/1.HtIpFba4sjsfvHA-GT01lRW1sD2XtDAzX7GwOZm8ujGf.kURUE8cUmtm-Tp1pM5b74xHuwGShheSd3rOmY_ejx8s",
        shortSpec: "6.3″ ProMotion, A19 Pro, титан, 6x зум",
        specs: {
            "Дисплей": "6.3″ LTPO OLED, 120Hz",
            "Процессор": "A19 Pro",
            "Память": "12 ГБ RAM, 512 ГБ ROM",
            "Камера": "48 МП + 12 МП телефото 6x + 12 МП + LiDAR",
            "Батарея": "3800 мАч, до 29 ч видео",
            "Титан": "Да",
            "Вес": "198 г",
            "ИИ": "Apple Intelligence Pro"
        },
        reviews: [
            { name: "Константин", rating: 5, text: "6‑кратный зум – космос!" },
            { name: "Полина", rating: 5, text: "Титан стал легче." }
        ]
    },
    {
        id: 15,
        name: "iPhone 17 Pro Max",
        price: 129990,
        image: "https://00.img.avito.st/image/1/1.Na0Lora4mUQ9C1tBbaoUizUCm0K1AxtMfQabRrsLkU69.t_x1Sw0ZNs15Fvo122gHZtZsAeaM6-Iv-NGmmmGD0aA?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
        shortSpec: "6.9″ ProMotion, A19 Pro, батарея 38ч",
        specs: {
            "Дисплей": "6.9″ LTPO OLED, 120Hz",
            "Процессор": "A19 Pro",
            "Память": "12 ГБ RAM, 1 ТБ ROM",
            "Камера": "48 МП + 12 МП телефото 6x + 12 МП + LiDAR",
            "Батарея": "5000 мАч, до 38 ч видео",
            "Титан": "Да",
            "ИИ": "Apple Intelligence Pro+",
            "Вес": "231 г"
        },
        reviews: [
            { name: "Роман", rating: 5, text: "Абсолютный флагман." },
            { name: "Татьяна", rating: 5, text: "Экран огромный." },
            { name: "Сергей", rating: 5, text: "Лучший смартфон в мире." }
        ]
    }
];

var cart = [];
var discountPercent = 0;
var SHIPPING_COST = 300;

function updateCartCount() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].quantity;
    }
    var countSpan = document.getElementById("cartCount");
    if (countSpan) countSpan.innerText = total;
}

function refreshCartDisplay() {
    var container = document.getElementById("cartItems");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "<p style='padding:20px;text-align:center;'>Корзина пуста</p>";
        document.getElementById("subtotal").innerText = "0";
        document.getElementById("totalPrice").innerText = "300";
        document.getElementById("discountRow").style.display = "none";
        updateCartCount();
        return;
    }

    var html = "";
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        html += "<div class='cart-item'>" +
            "<div class='cart-item-info'>" +
            "<h4>" + item.name + "</h4>" +
            "<div class='cart-item-price'>" + item.price.toLocaleString() + " ₽</div>" +
            "</div>" +
            "<div class='cart-item-actions'>" +
            "<button onclick='changeQuantity(" + item.id + ",-1)'>-</button>" +
            "<span>" + item.quantity + "</span>" +
            "<button onclick='changeQuantity(" + item.id + ",1)'>+</button>" +
            "<button onclick='removeFromCart(" + item.id + ")'><i class='fas fa-trash-alt'></i></button>" +
            "</div>" +
            "</div>";
    }
    container.innerHTML = html;

    var discount = subtotal * discountPercent / 100;
    var total = subtotal - discount + SHIPPING_COST;

    document.getElementById("subtotal").innerText = subtotal.toLocaleString();
    if (discountPercent > 0) {
        document.getElementById("discountRow").style.display = "flex";
        document.getElementById("discountAmount").innerText = Math.round(discount).toLocaleString();
    } else {
        document.getElementById("discountRow").style.display = "none";
    }
    document.getElementById("totalPrice").innerText = total.toLocaleString();
    updateCartCount();
}

function addToCart(productId) {
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }
    if (!product) return;

    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }
    if (!found) {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    refreshCartDisplay();

    var badge = document.getElementById("cartCount");
    if (badge) {
        badge.style.transform = "scale(1.2)";
        setTimeout(function() {
            badge.style.transform = "";
        }, 200);
    }
}

function changeQuantity(id, delta) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            var newQty = cart[i].quantity + delta;
            if (newQty <= 0) {
                cart.splice(i, 1);
            } else {
                cart[i].quantity = newQty;
            }
            break;
        }
    }
    refreshCartDisplay();
}

function removeFromCart(id) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            cart.splice(i, 1);
            break;
        }
    }
    refreshCartDisplay();
}

function clearCart() {
    if (cart.length > 0 && confirm("Очистить корзину?")) {
        cart = [];
        discountPercent = 0;
        document.getElementById("couponInput").value = "";
        refreshCartDisplay();
        closeCart();
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Корзина пуста");
        return;
    }
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].quantity;
    }
    var discount = subtotal * discountPercent / 100;
    var total = subtotal - discount + SHIPPING_COST;
    alert("✅ Заказ оформлен! Сумма к оплате: " + total.toLocaleString() + " ₽\nСпасибо за покупку!");
    cart = [];
    discountPercent = 0;
    document.getElementById("couponInput").value = "";
    refreshCartDisplay();
    closeCart();
}

function applyCoupon() {
    var input = document.getElementById("couponInput");
    var code = input.value.trim().toUpperCase();
    if (code === "IWANTIPHONE") {
        discountPercent = 15;
        alert("Промокод IWantIphone активирован! Скидка 15%");
    } else if (code === "") {
        discountPercent = 0;
        alert("Купон удалён");
    } else {
        alert("Неверный код. Единственный промокод: IWantIphone");
        return;
    }
    input.value = "";
    refreshCartDisplay();
}

function renderProducts() {
    var container = document.getElementById("productsList");
    if (!container) return;
    container.innerHTML = "";
    for (var i = 0; i < products.length; i++) {
        var p = products[i];
        var card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = '<img src="' + p.image + '" alt="' + p.name + '" onerror="this.src=\'https://placehold.co/400x300/1e293b/white?text=' + p.name + '\'">' +
            '<h3>' + p.name + '</h3>' +
            '<div class="price">' + p.price.toLocaleString() + ' ₽</div>' +
            '<div class="spec">' + p.shortSpec + '</div>' +
            '<div>' +
            '<button onclick="addToCart(' + p.id + ')">В корзину</button>' +
            '<button onclick="openModal(' + p.id + ')">Подробнее</button>' +
            '</div>';
        container.appendChild(card);
    }
}

function openModal(productId) {
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }
    if (!product) return;

    document.getElementById("modalTitle").innerHTML = product.name;

    var specsHtml = "<table class='specs-table'>";
    for (var key in product.specs) {
        specsHtml += "<tr><td style='padding:10px 8px;'><strong>" + key + "</strong></td><td>" + product.specs[key] + "</td></tr>";
    }
    specsHtml += "</table>";
    document.getElementById("modalSpecs").innerHTML = specsHtml;

    var reviewsHtml = "";
    for (var i = 0; i < product.reviews.length; i++) {
        var r = product.reviews[i];
        var stars = "";
        for (var s = 0; s < r.rating; s++) stars += "★";
        for (var s = r.rating; s < 5; s++) stars += "☆";
        reviewsHtml += "<div class='review'><strong>" + r.name + "</strong> <span style='color:#fbbf24;'>" + stars + "</span><br>" + r.text + "</div>";
    }
    document.getElementById("modalReviews").innerHTML = reviewsHtml;

    document.getElementById("modalSpecs").style.display = "block";
    document.getElementById("modalReviews").style.display = "none";
    document.getElementById("tabSpecsBtn").classList.add("active-tab");
    document.getElementById("tabReviewsBtn").classList.remove("active-tab");

    var modalBtn = document.getElementById("modalAddBtn");
    modalBtn.onclick = function() {
        addToCart(productId);
        closeModal();
    };

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function showTab(tab) {
    var specsDiv = document.getElementById("modalSpecs");
    var reviewsDiv = document.getElementById("modalReviews");
    var specsBtn = document.getElementById("tabSpecsBtn");
    var reviewsBtn = document.getElementById("tabReviewsBtn");

    if (tab === "specs") {
        specsDiv.style.display = "block";
        reviewsDiv.style.display = "none";
        specsBtn.classList.add("active-tab");
        reviewsBtn.classList.remove("active-tab");
    } else {
        specsDiv.style.display = "none";
        reviewsDiv.style.display = "block";
        specsBtn.classList.remove("active-tab");
        reviewsBtn.classList.add("active-tab");
    }
}

function openCart() {
    document.getElementById("cartSidebar").classList.add("open");
    document.getElementById("overlay").classList.add("show");
}

function closeCart() {
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("overlay").classList.remove("show");
}

renderProducts();
refreshCartDisplay();
document.getElementById("openCartBtn").onclick = openCart;