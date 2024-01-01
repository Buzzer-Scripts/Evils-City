var rowSize = 5;
var currentItemId = null;
var dialogsellopen = false;
var currentCategory = '';
var allProduct = [];
var cart = [];

$(function() {
    toggle(false)
    $("#info-wrapper").hide();
    $('#giaoDiCaNhan-wrapper').hide();

    $('#tatCaGiaoDich-wrapper').show();
    $('.tradingMarket__header--content').attr('src', './imgs/tatCaGiaoDichHeader.png');


    window.addEventListener('message', function(e) {
        let data = e.data

        switch(data.action) {
            case 'open':
                toggle(true)

                getAllSellingItems()
                break;
            case 'close':
                toggle(false)
                break;
            case 'profile':
                loadProfile(data)
                break;
        }
    })

    $('#tatCa-btn').click(function() {
        $('.tradingMarket__header--content').removeClass("animate__fadeIn");
        $('#tatCaGiaoDich-wrapper').show();
        $('#giaoDiCaNhan-wrapper').hide();

        $('.tradingMarket__header--content').addClass("animate__fadeIn");
        $('.tradingMarket__header--content').attr('src', './imgs/tatCaGiaoDichHeader.png');
        getAllSellingItems()

        cart = []
        updateCart()
        if ($('.tradingMarket__action--btn').hasClass('active')) {
            $('.tradingMarket__action--btn').removeClass('active');
            currentCategory = ''
        }
    });

    $('#caNhan-btn').click(function() {
        $('.tradingMarket__header--content').removeClass("animate__fadeIn");
        $('#tatCaGiaoDich-wrapper').hide();
        $('#giaoDiCaNhan-wrapper').show();

        $('.tradingMarket__header--content').addClass("animate__fadeIn");
        $('.tradingMarket__header--content').attr('src', './imgs/giaoDichCaNhanHeader.png');

        loadInventory();
        loadSellList();
    });
    
    function renderUserInventory(inventory) {
        var userInventoryList = $("#user-inventory");
        userInventoryList.empty();
        
        for (var i = 0; i < inventory.length; i++) {
            if (i % rowSize === 0) {
                userInventoryList.append('<div class="inventory__row"></div>');
            }
            
            var userLastRow = userInventoryList.find(".inventory__row").last();
            var newItem = 
            $('<div class="tradingMarket__inventory--item tradingMarket__sell__' + i + '" data-items="' + i + '">' +
                '<div class="tradingMarket__inventory--header">' +
                    '<div class="tradingMarket__inventory--content" id="inventory-weight">' + inventory[i].weight/1000 + ' KG</div>' +
                    '<div class="tradingMarket__inventory--content" id="inventory-count">' + inventory[i].count + '</div>' +
                '</div>' +
                '<div class="tradingMarket__inventory--imgWrapper">' +
                    '<img src="https://cfx-nui-inventory/html/build/assets/items/' + inventory[i].name + '.png" onerror="this.src=\'imgs/no-pictures.png\'" alt="" class="inventory__img">' +
                '</div>' +
                '<div class="tradingMarket__inventory--content" id="inventory-name">' + inventory[i].label + '</div>' +
            '</div>');
            
            userLastRow.append(newItem);

            showItemInfo(inventory, i)
        }

    };

    function loadInventory() {
        $.post(`https://${GetParentResourceName()}/myInventory`, JSON.stringify({}), (inventory) => {
            renderUserInventory(inventory)
        })
    }

    function loadSellList() {
        $.post(`https://${GetParentResourceName()}/mySelling`, JSON.stringify({}), (data) => {
            renderSellList(data)
        })
    }
    
    function renderSellList(data) {
        var sellList = $("#sell-list");
        sellList.empty();
        
        for (var i = 0; i < data.length; i++) {
            if (i % rowSize === 0) {
                sellList.append('<div class="inventory__row"></div>');
            }
            
            var sellLastRow = sellList.find(".inventory__row").last();
            var newItem =    
            $('<div class="tradingMarket__inventory--item tradingMarket__remove__' + i + '" data-items="' + data[i].id + '">' +
                '<div class="tradingMarket__inventory--header">' +
                    '<div class="tradingMarket__inventory--content" id="inventory-weight">' + data[i].weight/1000 + ' KG</div>' +
                    '<div class="tradingMarket__inventory--content" id="inventory-count">' + data[i].count + '</div>' +
                '</div>' +
                '<div class="tradingMarket__inventory--imgWrapper">' +
                    '<img src="https://cfx-nui-inventory/html/build/assets/items/' + data[i].name + '.png" onerror="this.src=\'imgs/no-pictures.png\'" alt="" class="inventory__img">' +
                '</div>' +
                '<div class="tradingMarket__inventory--content" id="inventory-name">' + data[i].label + '</div>' +
            '</div>');
            
            sellLastRow.append(newItem);

            showRemoveItemInfo(data[i], i)
        }
    };

    function calculatePrice() {
        var info = $(".inventory__info");
        var priceInput = info.find("#product-price");
        var count = parseInt(info.find(".inventory__info--count").text().slice(1));
        var tax = 5; 
        var price = parseFloat(priceInput.val());

        if (!isNaN(price)) {
            var totalPrice = Math.floor((count * price) + ((count * price) * (tax / 100)));

            $('#product-tax').text("$ " + ((count * price) * (tax / 100)).toFixed(2))
            info.find("#product-totalPrice").text("$ " + totalPrice.toFixed(2));
        } else {
            $('#product-tax').text("$ " + 0)
            info.find("#product-totalPrice").text("$ " + 0);
        }
    };
    
    function showItemInfo(inventory, i) {
        $(".tradingMarket__sell__" + i + "").click(function(e) {
            dialogsellopen = true;
            count = 0
            var itemId = $(this).data("items");
            var info = $(".inventory__info");

            if (inventory[itemId] && inventory[itemId].name.startsWith("WEAPON_")) {
                Swal.fire({
                    title: 'Cảnh Báo',
                    text: `Nếu Bạn Đăng Bán Vũ Khí Thì Hãy Gỡ Skin Và Cất Toàn Bộ Vũ Khí Khác Ở Một Kho Khác!`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Đã Thực Hiện',
                    cancelButtonText: "Hủy Bỏ",
                    background: '#09272d',
                    heightAuto: false,
                }).then((result) => {
                    if (result.isConfirmed) {
                        info.find(".inventory__info--name").attr('items', inventory[itemId].name)
                        info.find(".inventory__info--name").text(inventory[itemId].label);
                        info.find(".inventory__info--img").attr("src", "https://cfx-nui-inventory/html/build/assets/items/" + inventory[itemId].name + ".png");
                        info.find(".inventory__info--count").text('x1');
                
                        e.stopPropagation();
                            
                        if (currentItemId === itemId) {
                            info.removeClass('animate__zoomIn').addClass('animate__zoomOut');
                            setTimeout(() => {
                                info.hide();
                                info.removeClass('animate__zoomOut');
                            }, 1000); 
                            currentItemId = null;
                        } else {
                            info.show();
                            info.removeClass('animate__zoomOut').addClass('animate__zoomIn');
                            $("#info-wrapper").fadeIn("100");
                            currentItemId = itemId;
                        }
                
                        info.find("#product-price").on('input', function(e) {
                            calculatePrice();
                        });
                    }
                })
            } else {
                info.find(".inventory__info--name").attr('items', inventory[itemId].name)
                info.find(".inventory__info--name").text(inventory[itemId].label);
                info.find(".inventory__info--img").attr("src", "https://cfx-nui-inventory/html/build/assets/items/" + inventory[itemId].name + ".png");
                info.find(".inventory__info--count").text('x1');
        
                e.stopPropagation();
                    
                if (currentItemId === itemId) {
                    info.removeClass('animate__zoomIn').addClass('animate__zoomOut');
                    setTimeout(() => {
                        info.hide();
                        info.removeClass('animate__zoomOut');
                    }, 1000); 
                    currentItemId = null;
                } else {
                    info.show();
                    info.removeClass('animate__zoomOut').addClass('animate__zoomIn');
                    $("#info-wrapper").fadeIn("100");
                    currentItemId = itemId;
                }
        
                info.find("#product-price").on('input', function(e) {
                    calculatePrice();
                });
            }

        });
    };

    function showRemoveItemInfo(data, i) {
        $(".tradingMarket__remove__" + i + "").click(function(e) {
            Swal.fire({
                title: 'Gỡ Vật Phẩm !',
                text: `Bạn Đang Bán Vật Phẩm Này Với Giá ${MoneyFormat(data.price)}, Bạn Có Muốn Gỡ Vật Phẩm Này Không ?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Gỡ Xuống',
                cancelButtonText: "Từ chối",
                background: '#09272d',
                heightAuto: false,
            }).then((result) => {
                if (result.isConfirmed) {
                    $.post(`https://${GetParentResourceName()}/removeItem`, JSON.stringify({id: data.id}), (status) => {
                        if (status) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Gỡ Thành Công',
                                text: 'Vật phẩm đã về kho đồ của bạn!',
                                background: '#09272d',
                                heightAuto: false,
                            })

                            setTimeout(() => {
                                loadInventory();
                                loadSellList();
                                currentItemId = null; // Reset current item ID
                            }, 500);
                        } else {
                            Swal.fire({
                                icon: 'error',
                                title: 'Thất Bại',
                                text: 'Có Vẻ Kho Đồ Của Bạn Đã Đầy',
                                background: '#09272d',
                                heightAuto: false,
                            })
                        }
                    })
                }
            })
        })
    };

    async function getAllSellingItems() {
        var Dataproducts = [];
        var hasData = false; // Biến trạng thái kiểm tra có dữ liệu hay không
        
        $('.trandingMarket__item--list').html('<div class="no-product-message animate__animated animate__fadeIn">Đang tải dữ liệu</div>');
        
        await new Promise((resolve) => {
          $.post(`https://${GetParentResourceName()}/GetAllSellingItems`, JSON.stringify({}), (data) => {
            Dataproducts = data;
            hasData = true; // Đã có dữ liệu
            
            resolve();
          });
        });
      
        allProduct = Dataproducts
      
        updateProductList(allProduct);
        
        return Dataproducts;
    };

    function loadProfile(data) {
        $('.user__name').text(data.name)
        $('#user-cash').text(MoneyFormat2(data.money))
        $('#user-bank').text(MoneyFormat2(data.bank))

    }

    $('#buy-item').click(function(e) {
        e.preventDefault();

        if (cart.length <= 0) {
            Swal.fire({
                icon: 'error',
                title: 'Không Thành Công...',
                text: 'Bạn chưa chọn món đồ nào !',
                background: '#09272d',
                heightAuto: false,
            })
            return;
        };

        $.post(`https://${GetParentResourceName()}/BuyItems`, JSON.stringify({
            cart: cart,
        }), (retVal) => {
            if (retVal) {
                Swal.fire({
                    icon: 'success',
                    title: 'Mua Thành Công !',
                    text: 'Chúc bạn một ngày tốt lành !',
                    background: '#09272d',
                    heightAuto: false,
                })

                getAllSellingItems()

                cart = []
                updateCart()
                if ($('.tradingMarket__action--btn').hasClass('active')) {
                    $('.tradingMarket__action--btn').removeClass('active');
                    currentCategory = ''
                }
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Hết Hàng !',
                    text: 'Có Vẻ Như Ai Đó Đã Mua Hết Hàng Bạn Đã Chọn !',
                    background: '#09272d',
                    heightAuto: false,
                })

                getAllSellingItems()

                cart = []
                updateCart()
                if ($('.tradingMarket__action--btn').hasClass('active')) {
                    $('.tradingMarket__action--btn').removeClass('active');
                    currentCategory = ''
                }
            }
        })

        //reset sau khi mua
        cart = []
        updateCart()

    });

    $("#inventory-add").click(function(e) {
        e.preventDefault()
        let info = $(".inventory__info");
        let countText = info.find(".inventory__info--count").text();
        let count = parseInt(countText.slice(1));
        count += 1;
        info.find(".inventory__info--count").text("x" + count);
        e.stopPropagation();
        calculatePrice();
    });

    $("#inventory-remove").click(function(e) {
        e.preventDefault()
        let info = $(".inventory__info");
        let countText = info.find(".inventory__info--count").text();
        let count = parseInt(countText.slice(1));
        if (count > 1) {
            count -= 1;
            info.find(".inventory__info--count").text("x" + count);
        }
        e.stopPropagation();
        calculatePrice();
    });

    $("#accept-sell").click(function(e) {
        e.preventDefault()
        var info = $(".inventory__info");
        
        let name = $('.inventory__info--name').attr('items')
        let amountsell = parseInt($('.inventory__info--count').text().match(/\d+/))
        let price = parseInt($('#product-totalPrice').text().match(/\d+/))

        if (price <= 0) {
            Swal.fire({
                icon: 'error',
                title: 'Không Thành Công...',
                text: 'Có vẻ như bạn chưa nhập giá tiền!',
                background: '#09272d',
                heightAuto: false,
            })
            return;
        }

        info.removeClass('animate__zoomIn').addClass('animate__zoomOut');

        setTimeout(() => {
            info.hide();
            info.removeClass('animate__zoomOut');
            $("#info-wrapper").fadeOut("100", function() {
                loadInventory();
                loadSellList();
                currentItemId = null; // Reset current item ID
                dialogsellopen = false
            });
        }, 500); 

        $.post(`https://${GetParentResourceName()}/SellItems`, JSON.stringify({
            name: name,
            amountsell: amountsell,
            price: price,
        }), (retVal) => {

            if (retVal) {
                if (retVal.status) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Thành Công !',
                        text: 'Vật phẩm của bạ đã được đăng bán',
                        background: '#09272d',
                        heightAuto: false,
                    })

                    loadInventory();
                    loadSellList();
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Thất Bại..!',
                        text: retVal.error,
                        background: '#09272d',
                        heightAuto: false,
                    })
                }
            }
        })

    });

    $('.tradingMarket__action--btn').click(function() {
        var action = $(this).attr('data-action');
        var filteredProducts;

        if (currentCategory == action) {
            return;
        }

        if ($(this).hasClass('active')) {

            $(this).removeClass('active');
            filteredProducts = getAllSellingItems();
        } else {
            $('.tradingMarket__action--btn.active').removeClass('active');
        
            $(this).addClass('active');
                        
            currentCategory = action;
    
            // thực hiện bộ lọc
            
            if (action === 'allproduct') {
                filteredProducts = allProduct;
            } else if (action === 'favoriteList') {
                filteredProducts = allProduct.filter(product => product.liked);
            } else if (action === 'weapons') {
                filteredProducts = allProduct.filter(product => product.type === action);
            } else if (action === 'components') {
                filteredProducts = allProduct.filter(product => product.type === action);
            } else {
                filteredProducts = allProduct.filter(product => product.type === action);
            }
        }
    
        if (filteredProducts.length === 0) {
            $('.trandingMarket__item--list').html('<div class="no-product-message animate__animated animate__fadeIn">Không có sản phẩm nào tồn tại</div>');
        } else {
            updateProductList(filteredProducts);
        }
    });       

    function updateProductList(productList) {
        var listElem = $('.trandingMarket__item--list');
        listElem.empty();
        var rowElem;

        productList.forEach((product, index) => {
            if (index % 3 === 0) {
                rowElem = $('<div class="row"></div>');
                listElem.append(rowElem);
            }
        
            var favoriteImgSrc = product.liked ? './imgs/favoriteActiveBtn.png' : './imgs/favoriteBtn.png';
            var delay = index * 2;
            var productElem = $(
                '<div class="tradingMarket___product--item animate__animated animate__fadeInUp animate__delay-' + delay + 's">' +
                    '<div class="tradingMarket___product--header">' +
                        '<div class="tradingMarket___product--name">' + product.label + '</div>' +
                        '<div class="tradingMarket___product--weight-info">' +
                            '<img src="' + favoriteImgSrc + '" onerror="this.src=\'imgs/no-pictures.png\'" alt="" class="favorite__btn" data-id="' + product.id + '">' +
                        '</div>' +
                    '</div>' +
                    '<div class="tradingMarket___product--preview">' +
                        '<img src="https://cfx-nui-inventory/html/build/assets/items/' + product.name + '.png" onerror="this.src=\'imgs/no-pictures.png\'" alt="" class="product__preview">' +
                    '</div>' +
                    '<div class="tradingMarket___product--price">giá bán: <span>' + MoneyFormat(product.price) + '</span> | số lượng: <span>' + product.count + '</span></div>' +
                    '<div class="tradingMarket___product--btn">thêm vào giỏ</div>' +
                '</div>'
            );

            productElem.find('.tradingMarket___product--btn').click(function(e) {
                e.preventDefault();

                if ($(this).data("added")) {
                    cart = cart.filter(item => item.id !== product.id);

                    $(this).data("added", false);
                    $(this).text("thêm vào giỏ");

                    updateCart()
                    return;
                };

                $(this).data("added", true);
                $(this).text("đã thêm");

                cart.push(product)

                updateCart()
            });

            productElem.find('.favorite__btn').click(function() {
                var id = $(this).data('id');
                var prod = allProduct.find(p => p.id === id);
                prod.liked = !prod.liked;
                $(this).attr('src', prod.liked ? './imgs/favoriteActiveBtn.png' : './imgs/favoriteBtn.png');

                $(this).addClass('animate__animated animate__bounceIn');
            
                setTimeout(() => {
                    $(this).removeClass('animate__animated animate__bounceIn');
                }, 1000);
            
                $.post(`http://${GetParentResourceName()}/LikeItem`, JSON.stringify({
                    id: id,
                    status: prod.liked
                }))

                if ($('.tradingMarket__action--btn[data-action="favoriteList"]').hasClass('active')) {
                    var filteredProducts = allProduct.filter(product => product.liked);
                    if (filteredProducts.length === 0) {
                        $('.trandingMarket__item--list').html('<div class="no-product-message animate__animated animate__fadeIn">Không có sản phẩm nào tồn tại</div>');
                    } else {
                        updateProductList(filteredProducts);
                    }
                }

            });   
            rowElem.append(productElem);
        });
    };
    
    function toggle(bool) {
        if (bool) {
            $('body').fadeIn(100);

            $("#info-wrapper").hide();
            $('#giaoDiCaNhan-wrapper').hide();
        
            $('#tatCaGiaoDich-wrapper').show();

            var info = $(".inventory__info");
            info.hide();
            info.removeClass('animate__zoomOut');
            $("#info-wrapper").fadeOut("100", function() {
                currentItemId = null; // Reset current item ID
                dialogsellopen = false;
            });

        } else {
            $('body').fadeOut(100);

            if (dialogsellopen) {
                $("#info-wrapper").hide();
                $('#giaoDiCaNhan-wrapper').hide();
            
                $('#tatCaGiaoDich-wrapper').show();

                var info = $(".inventory__info");
                info.hide();
                info.removeClass('animate__zoomOut');
                $("#info-wrapper").fadeOut("100", function() {
                    loadInventory();
                    loadSellList();
                    currentItemId = null; // Reset current item ID
                    dialogsellopen = false;
                });
            }
        }
    };

    function updateCart() {
        $(".tradingMarket__cart--list").empty();
        
        cart.forEach(item => {
            const cartItem = `
                <div class="tradingMarket__cart--item">
                    <div class="tradingMarket__cart--item-preview">
                        <img src="https://cfx-nui-inventory/html/build/assets/items/${item.name}.png" alt="" class="cart__item--preview">
                    </div>
                    <div class="tradingMarket__cart--item-name">
                        <p>${item.label}</p>
                    </div>
                    <div class="tradingMarket__cart--item-action">
                        <div class="tradingMarket__cart--item-count">x${item.count}</div>
                        <div class="tradingMarket__cart--item-price">${MoneyFormat2(item.price)}</div>
                        <div class="tradingMarket__cart--item-btn"></div>
                    </div>
                </div>
            `;

            $(".tradingMarket__cart--list").append(cartItem);
        });

        $('.tradingMarket__cart--total').text('$0')
        let total = 0
        for (let i = 0;i<cart.length;i++) {
            let itemData = cart[i]
            total = total + itemData.price
        }

        $('.tradingMarket__cart--total').text(`${MoneyFormat2(total)}`)
    };

    function MoneyFormat(number, n, x) {
        if (number >= 10000) {
            return "$" + (parseFloat(number) / 1000).toFixed(1) + "K";
        }
    
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$" + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,');
    };

    function MoneyFormat2(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$" + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    };
    
    document.onkeyup = function (data) {
        if (data.which == 27) {
            if (dialogsellopen) {
                var info = $(".inventory__info");
                info.hide();
                info.removeClass('animate__zoomOut');
                $("#info-wrapper").fadeOut("100", function() {
                    currentItemId = null; // Reset current item ID
                });
                dialogsellopen = false;
                return;
            } else {
                $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
                count = 1
                return;
            }
        }
    };
});