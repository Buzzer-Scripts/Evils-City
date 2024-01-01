let cart = [];
let currentShop = 'ecoin'; // weekly , normal
let labelByStore = { // không chỉnh sửa gì hết
    ['ecoin']: 'E-COIN Shop',
    ['weekly']: 'WEEKLY Shop',
    ['normal']: 'INGAME Shop',
}

let dataItems = {
    ['ecoin']: [],
    ['weekly']: [],
    ['normal']: [],
}

$(function() {
    // createItemShop('ecoin')
    toggle(false)
    ResetDescription()
    window.addEventListener('message', function(event) {
        let data = event.data

        switch (data.action) {
            case 'open':
                dataItems = data.dataItem
                createItemShop('ecoin')
                toggle(true)
                break;
            case 'close':
                toggle(false)
                break;
            case 'update':
                updateInfo(data.info)
                break;
        }
    })

    function createItemShop(store) {
        currentShop = store
        let data = dataItems[store]
        cart = []
        $('.itemShop__right--header').text(labelByStore[currentShop])
        $('.itemShop__cart--list').empty();
        $('.itemShop__cart--total').text('$0');
        $('.itemShop__right--list').empty();

        let rowId = 0;
        let rowFull = 0;
        let itemCreated = 0;

        for (let i = 0; i < data.length; i++) {
            if (i % 4 === 0) {
                rowId = i % 4 + i / 4;
                $(".itemShop__right--list").append(`<div class="row row-${rowId}">`);
            }
        };

        for (let i = 0; i < data.length; i++) {
            let itemData = data[i];

            $(`.row-${rowFull}`).append(`
                <div class="itemShop__item itemShop__item-${itemData.name}">
                    <div class="itemShop__product--header">
                        <div class="itemShop__product--name">${itemData.label}</div>
                        <div class="itemShop__product--weight-info">
                            <div class="weight__count"><span>${itemData.weight}</span> kg</div>
                            <img src="./imgs/bag.png" alt="" class="weight__icon">
                        </div>
                    </div>
                    <div class="itemShop__product--preview">
                        <img src="https://cfx-nui-inventory/html/build/assets/items/${itemData.name}.png" alt="" class="product__preview">
                    </div>
                    <div class="itemShop__product--price">${MoneyFormat(itemData.price)}</div>
                    <div class="itemShop__product--btn choose__product--${itemData.name}" data-items='${JSON.stringify(itemData)}'>thêm vào giỏ</div>
                </div>
            `)

            if (itemData.sale > 0) {
                $(`.itemShop__item-${itemData.name}`).append(`
                    <div class="itemShop__product--discountWrapper">
                        <div class="itemShop__product--discountContent">${itemData.sale}%</div>
                    </div>
                `)
            }

            $(`.itemShop__item-${itemData.name}`).on("click", function () {
                $('.itemShop__desc--header').text(itemData.label)
                $('.itemShop__desc--subContent').text(itemData.description)

            });

            $(`.choose__product--${itemData.name}`).on("click", function (e) {
                e.preventDefault();
        
                if ($(this).data("added")) {
                    return;
                };

                $(this).data("added", true);
                $(this).text("đã thêm");

                let itemData = $(this).data("items");

                if (itemData) {
                    const item = {
                        id: itemData.name,
                        label: itemData.label,
                        name: itemData.name,
                        price: itemData.price,
                        count: 1,
                    };

                    setTimeout(() => {
                        addItemToCart(item, e);
                    }, 300);
                }
            });


            itemCreated++;

            if (itemCreated == 4) {
                itemCreated = 0;
                rowFull++;
            };
        };
    };

    function ResetDescription() {
        $('.itemShop__desc--header').text('...')
        $('.itemShop__desc--subContent').text('Ấn vào vật phẩm để xem thông tin !')
    }

    function MoneyFormat(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$" + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    }; 

    function resetAddToCartButton(itemName) {
        let row = $(`.choose__product--${itemName}`)

        $(row).data("added", false);
        $(row).text("thêm vào giỏ");
    };

    function addItemToCart(item, e) {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
        if (!existingItem) {
            cart.push(item);
            createFlyingImage(e, item);
            setTimeout(() => {
                updateCart();
            }, 800);  // Sau khi hình ảnh bay đến giỏ hàng thì mới cập nhật giỏ hàng
        }
    }

    function createFlyingImage(e, item) {
        const productImage = $(`img[src="https://cfx-nui-inventory/html/build/assets/items/${item.name}.png"]`); 
        const cartIcon = $(".itemShop__cart--list");
    
        if (productImage && cartIcon) {
            const flyingImage = productImage.clone().appendTo("body");
            flyingImage.addClass("flying-image");
            flyingImage.css({
                "top": productImage.offset().top,
                "left": productImage.offset().left,
            });
    
            // Tạo hình ảnh "bay" đến giỏ hàng
            setTimeout(() => {
                flyingImage.css({
                    "top": cartIcon.offset().top,
                    "left": cartIcon.offset().left,
                });
            }, 10);
    
            // Sau khi hình ảnh bay đến giỏ hàng thì xóa nó khỏi trang
            setTimeout(() => {
                flyingImage.remove();
            }, 800);
        }
    }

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

    function updateCart() {
        $(".itemShop__cart--list").empty();

        cart.forEach(item => {
            const cartItem = `
                <div class="itemShop__cart--item">
                    <div class="itemShop__cart--item-preview">
                        <img src="https://cfx-nui-inventory/html/build/assets/items/${item.name}.png" alt="" class="cart__item--preview">
                    </div>
                    <div class="itemShop__cart--item-name">
                        <p data-items="${item.name}">${item.label}</p>
                    </div>
                    <div class="itemShop__cart--item-action">
                        <div class="itemShop__cart--item-count">x${item.count}</div>
                        <div class="itemShop__cart--item-price">${MoneyFormat(item.price * item.count)}</div>
                        <div class="itemShop__cart--item-btn">
                            <div class="itemShop__cart--btn" id="cart-remove">
                                <img src="./imgs/remove.png" alt="">
                            </div>
                            <div class="itemShop__cart--btn" id="cart-add">
                                <img src="./imgs/add.png" alt="">
                            </div>
                        </div>
                    </div>
                </div>
            `;

            $(".itemShop__cart--list").append(cartItem);
        });

        updateTotalMoney()
    };

    function updateTotalMoney() {
        $('.itemShop__cart--total').text('$0')

        let total = 0

        for (let i = 0;i<cart.length;i++) {
            let itemData = cart[i]

            total = total + (itemData.count * itemData.price)
        }

        $('.itemShop__cart--total').text(`${MoneyFormat(total)}`)

    };

    function updateInfo(data) {
        $('.user__name').text(data.name)
        $('#user-cash').text(MoneyFormat(data.coin))
        $('#user-bank').text(MoneyFormat(data.bank))

    }

    function toggle(bool) {
        if (bool) {
            $('#container').fadeIn(100)
        } else {
            $('#container').fadeOut(100)
        }
    }

    $(".itemShop__cart--list").on("click", "#cart-remove", function () {
        const itemName = $(this).closest(".itemShop__cart--item").find(".itemShop__cart--item-name p").attr('data-items');
        updateCartItem(itemName, -1);
    });
    
    $(".itemShop__cart--list").on("click", "#cart-add", function () {
        const itemName = $(this).closest(".itemShop__cart--item").find(".itemShop__cart--item-name p").attr('data-items');
        updateCartItem(itemName, 1);
    });

    $('#buy-item').on("click", function () {
        if (cart.length != 0) {
            Swal.fire({
                title: 'Bạn chắc chứ ?',
                text: `Bạn đang mua các sản phẩm này tại ${labelByStore[currentShop]}!`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Mua hàng',
                cancelButtonText: "Từ chối",
                background: '#09272d',
            }).then((result) => {
                if (result.isConfirmed) {

                    $.post(`https://${GetParentResourceName()}/buyAction`, JSON.stringify({
                        typeShop: currentShop,
                        itemsBuy: cart
                    }), (retVal) => {
                        if (retVal) {
                            Swal.fire({
                                background: '#09272d',
                                title: 'Đã Mua!',
                                text: 'Chúc bạn một ngày tốt lành:).',
                                icon: 'success',
                            })
            
                            ResetDescription()
                            cart.forEach(item => {
                                resetAddToCartButton(item.name)
                            });
                            cart = []
                            updateCart()
                        } else {
                            Swal.fire({
                                icon: 'error',
                                title: 'Không đủ tiền...',
                                text: 'Bạn không đủ tiền để mua hàng!',
                                background: '#09272d',
                            })
                        }
                    });
                }
            })
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Chưa chọn hàng...',
                text: 'Hãy chọn món hàng mà bạn muốn mua!',
                background: '#09272d',
            })
        }
    });

    $('#ecoin-btn').on("click", function () {
        createItemShop('ecoin')
    });

    $('#weekly-btn').on("click", function () {
        createItemShop('weekly')
    });

    $('#ingame-btn').on("click", function () {
        createItemShop('normal')
    });

    document.onkeyup = function (data) {
        if (data.which == 27) {
            $.post(`http://${GetParentResourceName()}/exit`, JSON.stringify({}))
            return
        }
    };
})