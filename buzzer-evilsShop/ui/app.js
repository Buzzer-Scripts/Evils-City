let cart = [];

$(function () {

    toggle(false);

    window.addEventListener('message', function (e) {
        let data = e.data

        switch (data.type) {
            case "toggle":
                if (data.show) {
                    cart = [];
                    
                    createItemShop(data.itemList)

                    toggle(true);
                }
                break;
            case "info":
                loadInfo(data.name, data.cash, data.bank)
                break;
        }
    });

    $(".shop__cart--list").on("click", "#cart-remove", function () {
        const itemName = $(this).closest(".shop__cart--item").find(".shop__cart--item-name p").attr('data-items');
        updateCartItem(itemName, -1);
    });
    
    $(".shop__cart--list").on("click", "#cart-add", function () {
        const itemName = $(this).closest(".shop__cart--item").find(".shop__cart--item-name p").attr('data-items');
        updateCartItem(itemName, 1);
    });
    
    $("#cash-btn").on("click", function () {
        BuyItem('money', cart)
    });

    $("#bank-btn").on("click", function () {
        BuyItem('bank', cart)
    });

    function createClickBuy(row) {
        $(row).on("click", function (e) {
            e.preventDefault();
        
            if ($(this).data("added")) {
                return;
            };
        
            $(this).data("added", true);
            $(this).text("đã thêm");
        
            const itemName = $(this).siblings(".shop__product--header").find(".shop__product--name").attr('data-items');
            const itemLabel = $(this).siblings(".shop__product--header").find(".shop__product--name").text();
            const itemPrice = parseInt($(this).siblings(".shop__product--price").data("price"));
            const itemImg = $(this).siblings(".shop__product--preview").find(".product__preview").attr("src");
        
            const item = {
                id: itemName,
                label: itemLabel,
                name: itemName,
                price: itemPrice,
                count: 1,
                imgUrl: itemImg
            };
        
            const productImage = $(this).siblings(".shop__product--preview").find(".product__preview");
            const productImageOffset = productImage.offset();
            const cartListOffset = $(".shop__cart--list").offset();
        
            const flyingImage = productImage.clone().appendTo('body');
            flyingImage.css({
                'position': 'absolute',
                'top': productImageOffset.top,
                'left': productImageOffset.left,
                'width': productImage.width(),
                'height': productImage.height()
            }).addClass('flying-image');
        
            setTimeout(() => {
                flyingImage.css({
                    'top': cartListOffset.top,
                    'left': cartListOffset.left,
                    'width': '50px',
                    'height': '50px'
                });
            }, 100);
        

            setTimeout(() => {
                flyingImage.remove();
                addItemToCart(item);
            }, 800);
            
        })
    }

    function loadInfo(name, cash, bank) {
        $('.user__name').html(name)
        $('#user-cash').html(MoneyFormat(cash))
        $('#user-bank').html(MoneyFormat(bank))
    }

    function BuyItem(moneyType, itemBuy) {
        $(".shop__cart--list").empty();
        $('.shop__cart--total').text('$0')

        let total = 0

        for (let i = 0;i<cart.length;i++) {
            let itemData = cart[i]

            total = total + (itemData.count * itemData.price)
        }

        $.post("https://buzzer-evilsShop/BuyItem", JSON.stringify({
            itemBuy: itemBuy,
            moneyType: moneyType,
            totalMoney: total
        }));

        $(".shop__cart--list").empty();
        $('.shop__cart--total').text('$0')
        cart = []

        $(".shop__product--btn").each(function() {
            $(this).text("thêm vào giỏ").data("added", false);
        });
    }

    function addItemToCart(item) {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
        if (!existingItem) {
            cart.push(item);
            updateCart();
        };
    };

    function updateCartItem(itemName, change) {
        const item = cart.find(cartItem => cartItem.id === itemName);
    
        if (item) {
            item.count += change;
    
            if (item.count <= 0) {
                cart = cart.filter(cartItem => cartItem.id !== itemName);
                resetAddToCartButton(itemName);
            }
    
            updateCart();
        }
    };

    function resetAddToCartButton(itemName) {
        const addToCartButton = $(`.shop__product--item`).filter(function() {
            return $(this).find(".shop__product--name").text() === itemName;
        }).find(".shop__product--btn");
        
        if (addToCartButton.text() === "đã thêm") {
            addToCartButton.text("thêm vào giỏ").data("added", false);
        };
    };

    function updateCart() {
        $(".shop__cart--list").empty();

        cart.forEach(item => {
            const cartItem = `
                <div class="shop__cart--item">
                    <div class="shop__cart--item-preview">
                        <img src="${item.imgUrl}" alt="" class="cart__item--preview">
                    </div>
                    <div class="shop__cart--item-name">
                        <p data-items="${item.name}">${item.label}</p>
                    </div>
                    <div class="shop__cart--item-action">
                        <div class="shop__cart--item-count">x${item.count}</div>
                        <div class="shop__cart--item-price">${MoneyFormat(item.price)}</div>
                        <div class="shop__cart--item-btn">
                            <div class="shop__cart--btn" id="cart-remove">
                                <img src="./imgs/remove.png" alt="">
                            </div>
                            <div class="shop__cart--btn" id="cart-add">
                                <img src="./imgs/add.png" alt="">
                            </div>
                        </div>
                    </div>
                </div>
            `;

            $(".shop__cart--list").append(cartItem);
        });

        updateTotalMoney()
    };

    function updateTotalMoney() {
        $('.shop__cart--total').text('$0')

        let total = 0

        for (let i = 0;i<cart.length;i++) {
            let itemData = cart[i]

            total = total + (itemData.count * itemData.price)
        }

        $('.shop__cart--total').text(`${MoneyFormat(total)}`)

    };

    function createItemShop(data) {
        $('.shop__list--wrapper').empty();
        $('.shop__cart--total').text('$0')

        let rowId = 0;
        let rowFull = 0;
        let itemCreated = 0;

        for (let i = 0; i < data.length; i++) {
            if (i % 3 === 0) {
                rowId = i % 3 + i / 3;
                $(".shop__list--wrapper").append(`<div class="row row-${rowId}">`);
            }
        };

        for (let i = 0; i < data.length; i++) {
            let itemData = data[i];
            $(`.row-${rowFull}`).append(`
                <div class="shop__product--item animate__animated animate__fadeIn animate__delay-${i}s">
                    <div class="shop__product--header">
                        <div class="shop__product--name" data-items="${itemData.name}">${itemData.label}</div>
                        <div class="shop__product--weight-info">
                            <div class="weight__count"><span>1.0</span> kg</div>
                            <img src="./imgs/bag.png" alt="" class="weight__icon">
                        </div>
                    </div>
                    <div class="shop__product--preview">
                        <img src="https://cfx-nui-buzzer-cusInventory/ui/imgs/items/${itemData.name}.png" alt="" class="product__preview">
                    </div>
                    <div class="shop__product--price" data-price="${itemData.price}">${MoneyFormat(itemData.price)}</div>
                    <div class="shop__product--btn itemid-${rowFull}">thêm vào giỏ</div>
                </div>
            `)

            createClickBuy(`.itemid-${rowFull}`)

            itemCreated++;

            if (itemCreated == 3) {
                itemCreated = 0;
                rowFull++;
            };
        };
    };

    $("body").on("keyup", function (event) {
        if (event.which == 27) {
            toggle(false);
        };
    });

    function MoneyFormat(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$" + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    }; 

    function toggle(bool) {
        if (bool) {
            $('body').fadeIn("100");
        } else {
            $('body').fadeOut("100");

            $.post("https://buzzer-evilsShop/close");
        };
    };
})