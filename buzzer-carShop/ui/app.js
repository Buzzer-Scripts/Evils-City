let dataStore = [
    {
        name: 't20',
        label: 'T20',
        price: 1500,
        stock: 4,
        maxstock: 10,
        maxspeed: 222,
        timeboost: 3,
        fuelmax: 80,
        category: 'super',
        imgurl: 'https://cdn.discordapp.com/attachments/1101392998228566122/1114879796707594250/T20-GTAV-front-removebg-preview.png'
    },
    {
        name: 'vectre',
        label: 'VECTRE',
        price: 1200,
        stock: 4,
        maxstock: 10,
        maxspeed: 350,
        timeboost: 3,
        fuelmax: 80,
        category: 'premium',
        imgurl: 'https://cdn.discordapp.com/attachments/1101392998228566122/1114912001454522499/Vectre-GTAO-front-removebg-preview.png'
    },
]

let dataCategory = {
    [1]: {
        name: 'all',
        label: 'Tất Cả'
    },
    [2]: {
        name: 'super',
        label: 'Siêu Xe'
    },
    [3]: {
        name: 'premium',
        label: 'Xe Premium'
    }
}

let currentCategory = 'all';
let currentSearchInput = '';

const $carShopRequestContainer = $('#carShop-request');

$(function() {
    $carShopRequestContainer.hide();
    window.addEventListener("message", function(e) {
        var item = e.data;

        if (item.open) {
            dataCategory = JSON.parse(item.category)
            dataStore = item.dataStore

            if (!dataCategory) return;
            loadCategory();
            loadPlayerInfo(item.myInfo);
            setTimeout(() => {
                toggleUI(true);
            }, 100);
        } else {
            toggleUI(false);
        }
    });

    function loadCategory() {
        $('.carShop__type--list').empty()
        let timeout = 28
        for (const [key, value] of Object.entries(dataCategory)) {
            $('.carShop__type--list').append(`
                <div class="category-${value.name} carShop__type--item animate__animated animate__fadeInRight animate__delay-${timeout}s">${value.label}</div>
            `)
            timeout -= 2
        }

        $('.category-all').addClass('active');
        loadVehicleList('all', '');
        for (const [key, value] of Object.entries(dataCategory)) {
            $(`.category-${value.name}`).on("click", function(e) {
                e.preventDefault();
                $('.carShop__type--item').removeClass('active');
                $(this).addClass('active');
                currentCategory = value.name;
                loadVehicleList(value.name, currentSearchInput);
            })
        }
        $('#ecoin-btn').click(function(e) {
            loadVehicleList('all', currentSearchInput);
        })
    };
    
    loadCategory();
    
    function loadVehicleList(category, searchInput) {
        let filteredCars = dataStore;
        if (category != "all") {
            filteredCars = filteredCars.filter(d => d.category == category);
        };
        swiper.removeAllSlides();
        if (searchInput.trim() !== '') { 
            filteredCars = filteredCars.filter(d => d.name.toLowerCase().indexOf(searchInput.toLowerCase()) != -1 );
        }
        if (filteredCars.length == 0 && searchInput.trim() !== '') { 
            swiper.appendSlide('<div class="no-result">Tên xe không tồn tại</div>');
        } else {
            let rowId = 0;
            for (let i = 0; i < filteredCars.length; i++) {
                if (i % 5 === 0) {
                    rowId += 1;
                    swiper.appendSlide(`<div class="swiper-slide swiper-slide-${rowId}"></div>`); 
                }
                let carItem = $(`
                    <div class="carShop__item carShop__item--select--${filteredCars[i].name}">
                        <div class="carShop__top--content">
                            <div class="carShop__top--name">${filteredCars[i].label}</div>
                            <div class="carShop__top--price">${MoneyFormat(filteredCars[i].price)}</div>
                        </div>
                        <div class="carShop__preview">
                            <img src="${filteredCars[i].imgurl}" alt="" class="carShop__preview--img">
                        </div>
                        <div class="carShop__exchange--wrapper">
                            <div class="carShop__exchange--content">02</div>
                            <img src="./imgs/exchangeIcon.png" alt="">
                        </div>
                        <div class="carShop__try--btn" data-vehicle='${JSON.stringify(filteredCars[i])}'>thử xe</div>
                    </div>
                `)
                $(`.swiper-slide-${rowId}`).append(carItem);

                $(`.carShop__item--select--${filteredCars[i].name}`).on("click", function (e) {
                    e.preventDefault();
                    const data = $(this).find('.carShop__try--btn').attr('data-vehicle');
                    ShowMainVehicle(JSON.parse(data));
                    $('.carShop__item').removeClass('active');
                    $(this).addClass('active');
                    // post here
                });
                
                // click test rdiver //

                $(`.carShop__item--select--${filteredCars[i].name} .carShop__try--btn`).on("click", function (e) {
                    e.preventDefault();
                    const data = $(this).attr('data-vehicle');
                    ShowMainVehicle(JSON.parse(data))

                    console.log(JSON.parse(data))

                    $.post(`http://${GetParentResourceName()}/testVehicle`, JSON.stringify({vehicle: JSON.parse(data)}));
                });
            };

            ShowMainVehicle(filteredCars[0])
        }
        $('.carShop__item').eq(0).click();
        swiper.update();
    };

    function ShowMainVehicle(data) { // truyền data để cập nhật lại khi tìm kiếm theo tên hoặc category
        $('.car__preview').removeClass('show').attr('src', `${data.imgurl}`);
        $('.car__preview--maxspeed').text(data.maxspeed);
        $('.car__preview--fuelmax').text(data.fuelmax);
        $('.car__preview--stock').text(data.stock);
        $('.car__preview--maxstock').text(`/${data.maxstock}`);
        $('.car__preview--timeboost').text(data.timeboost);
        $('.carShop__buy--price').text(`${MoneyFormat(data.price)}`);
        $('.carShop__buy--btn').attr('data-vehicle', JSON.stringify(data));
        setTimeout(function() {
            $('.car__preview').addClass('show');
        }, 100);
    }

    $('.carShop__buy--btn').on("click", function(e) {
        e.preventDefault();
        const vehicleData = JSON.parse($(this).attr('data-vehicle'));  // Parse the vehicle data to an object
        
        openRequest(
            `bạn có chắc muốn mua <span>${vehicleData.label}</span> không?`,  // Now you can access vehicleData.label
            `Bạn không thể hoàn trả xe trong 24 giờ sau khi mua`,
            [
              {
                type: "btn__danger",
                content: "hủy",
              },
              {
                type: "btn__success",
                content: "mua xe",
                callback: function () {
                    // Now vehicleData is an object, you can directly stringify it
                    $.post(`http://${GetParentResourceName()}/buyVehicle`, JSON.stringify({vehicle: vehicleData}));
                },
              },
            ]
        );
    });    
    
    $('input[name="carInput"]').on('input', function() {
        currentSearchInput = $(this).val();
        loadVehicleList(currentCategory, currentSearchInput);
        if(currentSearchInput.trim() === '') {
            $('.no-result').remove();
        };
    });  

    function MoneyFormat(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$" + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&.' );
    };

    function MoneyFormat2(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$ " + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    };
    
    function toggleUI(status) {
        if (status) {
            $('body').fadeIn(100);
        } else {
            $('body').fadeOut(100);
        }
    };

    function loadPlayerInfo(data) {
        $('.user__name').text(data.name);
        $('#user-cash').text(MoneyFormat2(data.money));
        $('#user-bank').text(MoneyFormat2(data.bank));
        $('.avatar__user').attr('src', data.avatar);
    };
    
    function openRequest(title, message, buttonCallback) {
        title = title || "Thông báo";
        message = message || "123";
        buttonCallback = buttonCallback || [];

        $carShopRequestContainer.find("h3").html(title);
        $carShopRequestContainer.find(".carShop__request--content").html(message);

        let buttonDiv = $carShopRequestContainer.find(".carShop__request--btnAction");
        buttonDiv.empty();

        for (let i = 0; i < buttonCallback.length; i++) {
            
            let button = $('<button class="carShop__request--btn"></button>');
            button.addClass(buttonCallback[i].type || "");
            button.html(buttonCallback[i].content || "123");

            button.click(() => {
                if (button.hasClass("btn__success")) {
                    $carShopRequestContainer.find(".carShop__request--wrapper").removeClass("animate__fadeInDown").addClass("animate__zoomOut");
                    $carShopRequestContainer.fadeOut("100");
                    if (buttonCallback[i].callback) {
                        buttonCallback[i].callback();
                    }
                } else {
                    $carShopRequestContainer.find(".carShop__request--wrapper").removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
                    setTimeout(() => {
                        $carShopRequestContainer.fadeOut("100");
                        if (buttonCallback[i].callback) {
                            buttonCallback[i].callback();
                        }
                    }, 500);
                }
            });
            buttonDiv.append(button);
        };

        $carShopRequestContainer.find(".carShop__request--wrapper").removeClass("animate__fadeOutUp animate__zoomOut").addClass("animate__fadeInDown");
        $carShopRequestContainer.fadeIn("100");
    };

    $("body").on("keyup", function (e) {
        if (e.which == 27) {
            $.post(`http://${GetParentResourceName()}/exit`, JSON.stringify({}))
            return;
        }
    });
});