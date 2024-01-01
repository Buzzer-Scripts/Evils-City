var dataSelling = [
    {
        name: 'bread',
        label: 'Bánh Mì',
        price: 130,
    },
    {
        name: 'water',
        label: 'Chai Nước',
        price: 130,
    }
];

var currentItem = {};
var inputOpen = false;

$(function() {
    toggle(false);

    window.addEventListener('message', function(e) {
        let data = e.data

        switch(data.action) {
            case 'open':
                createItemList(data.items);
                createItemPrice(data.items);

                toggle(true)
                break;
            case 'close':
                toggle(false)
                break;
            case 'update':
                createItemPrice(data.items);

                if (inputOpen) {
                    var infoBox = $("info .info__wrapper");
    
                    infoBox.removeClass("animate__bounceIn").addClass("animate__bounceOut");
    
                    infoBox.one("animationend", function() {
                        // Hide the info box
                        $("info").css({display: "none"});
            
                        inputOpen = false
                        infoBox.removeClass("animate__bounceOut").addClass("animate__bounceIn");
                    });
                }
                break
        };
    });

    $(document).click(function(e) {
        if (!$(e.target).is("info, info *")) {
            var infoBox = $("info .info__wrapper");
    
            infoBox.removeClass("animate__bounceIn").addClass("animate__bounceOut");
    
            infoBox.one("animationend", function() {
                // Hide the info box
                $("info").css({display: "none"});
    
                inputOpen = false
                infoBox.removeClass("animate__bounceOut").addClass("animate__bounceIn");
            });

        }
    });

    function createItemList(data) {
        let rowSize = 4;
        let sellList = $('.market__list');

        sellList.empty();

        for (var i = 0; i < data.length; i++) {
            if (i % rowSize === 0) {
                sellList.append('<div class="row">');
            }

            var sellLastRow = sellList.find(".row").last();

            var newItem = $(`
                <div class="market__list--item ${data[i].name}" data-items='${JSON.stringify(data[i])}'>
                    <img src="https://cfx-nui-inventory/html/build/assets/items/${data[i].name}.png" alt="" onerror="this.src=\'imgs/no-pictures.png\'" class="market__product--img">
                    <div class="market__list--itemContent">${data[i].label}</div>
                </div>
            `)

            sellLastRow.append(newItem);

            $(`.${data[i].name}`).contextmenu(function(e) {
                e.preventDefault();
                inputOpen = true
        
                var position = $(this).position();
        
                var infoBoxTop = position.top - 122.8;
                var infoBoxLeft = position.left + $(this).outerWidth() - 32; 
                currentItem = $(this).data('items');
                $("info").css({top: infoBoxTop, left: infoBoxLeft, display: "block"});
            });
        }
    }

    function createItemPrice(data) {
        $('.bienDongThiTruong__list').empty()
        for (var i = 0; i < data.length; i++) {
            $('.bienDongThiTruong__list').append(`
                <div class="bienDongThiTruong__item">
                    <div class="bienDongThiTruong__itemEles">
                        <div class="bienDongThiTruong__imgWrapper">
                            <img src="https://cfx-nui-inventory/html/build/assets/items/${data[i].name}.png" alt="" onerror="this.src=\'imgs/no-pictures.png\'" class="product__img">
                        </div>
                    </div>
                    <div class="bienDongThiTruong__itemEles">
                        <div class="bienDongThiTruong__itemContent">${data[i].label}</div>
                    </div>
                    <div class="bienDongThiTruong__itemEles">
                        <div class="bienDongThiTruong__priceContent">${MoneyFormat(data[i].price)}</div>
                    </div>
                </div>
            `)
        }
    }

    function MoneyFormat(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$" + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    };

    function toggle(bool) {
        if (bool) {
            $('body').fadeIn(100);
        } else {
            $('body').fadeOut(100);
        };
    };

    $('#sell').click(function(e) {
        var infoBox = $("info .info__wrapper");
        var amount = parseInt($('#itemAmount').val())

        if (!amount || amount <= 0) {
            Swal.fire({
                icon: 'error',
                title: 'Thất Bại',
                text: 'Vui Lòng Nhập Số Lượng Lớn Hơn 0',
                background: '#09272d',
                heightAuto: false,
            })
            return;
        };

        let price = amount * currentItem.price

        Swal.fire({
            title: 'Bạn chắc chứ ?',
            text: `Bạn có muốn bán x${amount} ${currentItem.label} với giá ${MoneyFormat(price)} không ?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Bán Ngay',
            cancelButtonText: "Hủy Bỏ",
            background: '#09272d',
            heightAuto: false,
        }).then((result) => {
            if (result.isConfirmed) {
                $.post(`https://${GetParentResourceName()}/SellItems`, JSON.stringify({
                    amount: amount,
                    price: price,
                    item: currentItem.name
                }), (retVal) => {
                    if (retVal) {
                        Swal.fire({
                            icon: 'success',
                            title: 'Thành Công',
                            text: 'Đã Bán Vật Phẩm',
                            background: '#09272d',
                            heightAuto: false,
                        })
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: 'Thất Bại',
                            text: 'Không đủ số lượng để bán',
                            background: '#09272d',
                            heightAuto: false,
                        })
                    }
                })
            }
        })

        infoBox.removeClass("animate__bounceIn").addClass("animate__bounceOut");

        infoBox.one("animationend", function() {
            // Hide the info box
            $("info").css({display: "none"});

            inputOpen = false
            infoBox.removeClass("animate__bounceOut").addClass("animate__bounceIn");
        });

    });

    document.onkeyup = function (data) {
        if (data.which == 27) {
            if (inputOpen) {
                var infoBox = $("info .info__wrapper");

                infoBox.removeClass("animate__bounceIn").addClass("animate__bounceOut");

                infoBox.one("animationend", function() {
                    // Hide the info box
                    $("info").css({display: "none"});
        
                    inputOpen = false
                    infoBox.removeClass("animate__bounceOut").addClass("animate__bounceIn");
                });
            } else {
                $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
            }
        }
    };
});