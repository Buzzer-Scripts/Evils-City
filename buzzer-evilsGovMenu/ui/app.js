var menu = [
    {
        icon: 'interactIcon',
        content: 'Báo án',
        subMenu: [
            { 
                icon: 'interactIcon',
                content: 'Xem thông tin',
                subMenu: [
                    { 
                        icon: 'interactIcon',
                        content: 'Thông tin chi tiết'
                    }
                ]
            }
        ]
    },
    {
        icon: 'interactIcon',
        content: 'Tương tác người chơi',
        subMenu: [
            { 
                icon: 'interactIcon',
                content: 'Họ Tên',
                subMenu: [
                    { 
                        icon: 'interactIcon',
                        content: 'Tên'
                    }
                ]
            }
        ]
    },
    {
        icon: 'vatCanIcon',
        content: 'Đặt vật cản'
    },
];

var menuContextStack = [{ menu: menu, header: "cảnh sát" }];
var currentIndex = 0;
var numItems = $(".menu__item").length;

$(function() {

    $(document).keydown(function(e) {
        switch(e.which) {
            case 38: // up
                e.preventDefault();
                $(".menu__item").removeClass('highlight');
                currentIndex--;
                if(currentIndex < 0) {
                    currentIndex = numItems - 1;
                }
                $(".menu__item").eq(currentIndex).addClass('highlight');
                break;

            case 40: // down
                e.preventDefault();
                $(".menu__item").removeClass('highlight');
                currentIndex++;
                if(currentIndex >= numItems) {
                    currentIndex = 0;
                }
                $(".menu__item").eq(currentIndex).addClass('highlight');
                break;

            case 13: // enter
                e.preventDefault();
                var currentMenuContext = menuContextStack[menuContextStack.length - 1];
                var selectedItem = currentMenuContext.menu[currentIndex];
                if(selectedItem.subMenu) {
                    // Khi chuyển sang submenu, giữ nguyên header
                    menuContextStack.push({ menu: selectedItem.subMenu, header: currentMenuContext.header });
                    createMenuItems(selectedItem.subMenu, currentMenuContext.header);
                } else {
                    console.log(selectedItem.content);
                }
                break;

            case 8: // backspace
                e.preventDefault();
                if(menuContextStack.length > 1) {
                    menuContextStack.pop();
                    var parentMenuContext = menuContextStack[menuContextStack.length - 1]; 
                    createMenuItems(parentMenuContext.menu, parentMenuContext.header);
                }
                break;

            default: return;
        }
    });

    function setHeaderMenu(content) {
        $('.headerMenu').text(content);
    }

    function createMenuItems(data, header) {
        var menuList = $('.menu__list');
        menuList.empty();
        setHeaderMenu(header);

        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            var menuItem = $(
                '<div class="menu__item menu__list--item">' +
                    '<img src="./imgs/icons/' + item.icon + '.png" alt="" class="menu__icon">' +
                    '<div class="menu__item--content">' + item.content + '</div>' +
                '</div>'
            );
            menuList.append(menuItem);
        }

        numItems = $(".menu__item").length;
        currentIndex = 0;
        $(".menu__item").first().addClass('highlight');
    };

    var rootMenuContext = menuContextStack[0];
    createMenuItems(rootMenuContext.menu, rootMenuContext.header);
});
