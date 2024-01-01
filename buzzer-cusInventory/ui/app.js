var playerInventory = null;
var originItem = null;
var draggingItem = null;
var holdingItem = null;
var itemInfo = null;
var docWidth = document.documentElement.clientWidth;
var docHeight = document.documentElement.clientHeight;
var offset = [76, 81];
var cursorX = docWidth / 2;
var cursorY = docHeight / 2;
var dragging = false;

let openMenu;
let menuDiv = $(".modal__notify--wrapper");
let infoItem = $("#itemInfo");
let pkSungWrap = $("#pkSungInfo");
let modalAction = $("#modalAction");
let fastSlotOutSide = $("#fastSlot-outside");
let fastSlotVisible = false;

let draggedFromEquipSlot = false;
// let isMouseUp = true;

/* var item = {
    dataInv: {
        Items: {
            inventory: [
                {
                    "label": "Bánh Mì",
                    "slot": 1,
                    "name": "bread",
                    "amount": 20,
                    "canUse": true,
                    "weight": 1,
                    "desc": "Bánh mì VN",
                    "quality": 40,
                    "metadata": {}
                },
                {
                    "label": "Pistol",
                    "slot": 2,
                    "name": "WEAPON_ASSAULTRIFLE",
                    "amount": 1,
                    "canUse": true,
                    "weight": 1,
                    "desc": "Đồ chơi dân chủ",
                    "quality": 1,
                    "metadata": {
                        "ammo": 0,
                        "inclip": 0,
                        "components": [],
                        "serinumber": 14124129312
                    }
                },
                {
                    "label": "Nước",
                    "slot": 3,
                    "name": "water",
                    "amount": 20,
                    "canUse": true,
                    "weight": 1,
                    "desc": "Đồ chơi dân chủ",
                    "quality": 1,
                    "metadata": {}
                },
                {
                    "label": "Bánh Mì",
                    "slot": 10,
                    "name": "bread",
                    "amount": 19,
                    "canUse": true,
                    "weight": 1,
                    "desc": "Bánh mì VN",
                    "quality": 80,
                    "metadata": {}
                },
                {
                    "label": "Skin",
                    "slot": 11,
                    "name": "luxary_finish",
                    "amount": 1,
                    "canUse": true,
                    "weight": 1,
                    "desc": "skin",
                    "quality": 80,
                    "metadata": {
                        skin: true
                    }
                },
                {
                    "label": "Bang dan",
                    "slot": 12,
                    "name": "clip_extended",
                    "amount": 1,
                    "canUse": true,
                    "weight": 1,
                    "desc": "skin",
                    "quality": 80,
                    "metadata": {
                        component: true
                    }
                },
            ],

            hotbar: [
                {
                    "label": "Bánh Mì",
                    "slot": 1,
                    "name": "bread",
                    "amount": 19,
                    "canUse": true,
                    "weight": 1,
                    "desc": "Bánh mì VN",
                    "quality": 100,
                    "metadata": {}
                },
            ]
        },
        OtherItems: {
            inventory: [
                {
                    "label": "Bánh Mì",
                    "slot": 1,
                    "name": "bread",
                    "amount": 19,
                    "canUse": true,
                    "weight": 1,
                    "desc": "Bánh mì VN",
                    "quality": 100,
                    "metadata": {}
                },
            ],

            hotbar: [] 
        },
        Inventory : {
            slot: 50,
            weight: 100
        }
    },
    other: {
        id: "drop",
        label: "Mặt Đất",
        slot: 10,
        weight: 50,
    }
}

var SharedItemsTest = {
    ['bread']: {
        ['name']: 'bread',
        ['label']: 'Bánh Mì',
        ['weight']: 1,
        ['limit']: 10,
        ['canUse']: true,
        ['shouldClose']: true,
        ['description']: 'Bánh mì VN',
        ['quality']: 100,
        ['metadata']: {},
    },
    ['water']: {
        ['name']: 'water',
        ['label']: 'Nước Lọc',
        ['weight']: 1,
        ['limit']: 10,
        ['canUse']: true,
        ['shouldClose']: true,
        ['description']: 'Nước Lọc',
        ['quality']: 100,
        ['metadata']: {},
    },
    ['WEAPON_PISTOL']: {
        ['name']: 'WEAPON_PISTOL',
        ['label']: 'PISTOL',
        ['weight']: 1,
        ['limit']: 1,
        ['canUse']: true,
        ['shouldClose']: true,
        ['description']: 'PISTOL xxx',
        ['quality']: 100,
        ['metadata']: {},
    },
    ['WEAPON_ASSAULTRIFLE']: {
        ['name']: 'WEAPON_ASSAULTRIFLE',
        ['label']: 'ASSAULTRIFLE',
        ['weight']: 1,
        ['limit']: 1,
        ['canUse']: true,
        ['shouldClose']: true,
        ['description']: 'ASSAULTRIFLE xxx',
        ['quality']: 100,
        ['metadata']: {},
    },
    ['luxary_finish']: {
        ['name']: 'luxary_finish',
        ['label']: 'Skin',
        ['weight']: 1,
        ['limit']: 1,
        ['canUse']: true,
        ['shouldClose']: true,
        ['description']: 'skin',
        ['quality']: 100,
        ['metadata']: {
            skin: true
        },
    },
    ['clip_extended']: {
        ['name']: 'clip_extended',
        ['label']: 'Bang dan',
        ['weight']: 1,
        ['limit']: 1,
        ['canUse']: true,
        ['shouldClose']: true,
        ['description']: 'skin',
        ['quality']: 100,
        ['metadata']: {
            component: true
        },
    },
}

var SharedComponentsTest = {
    ['WEAPON_ASSAULTRIFLE']: {
		components: {
            ['clip_extended']: 'COMPONENT_ASSAULTRIFLE_CLIP_02',
            ['luxary_finish']: 'COMPONENT_ASSAULTRIFLE_VARMOD_LUXE',
		}
    },
} 

var CurrentWeaponTest = {
    "label": "Pistol",
    "slot": 2,
    "name": "WEAPON_ASSAULTRIFLE",
    "amount": 1,
    "canUse": true,
    "weight": 1,
    "desc": "Đồ chơi dân chủ",
    "quality": 1,
    "metadata": {
        "ammo": 0,
        "inclip": 0,
        "components": [
            'luxary_finish',
            'clip_extended',
        ],
        "serinumber": 14124129312
    }
} */

$(function() {
    BZ.Inventory.Functions.ToggleUI(false, true);
    menuDiv.hide();
    pkSungWrap.hide();
    fastSlotOutSide.hide();
    modalAction.hide();
    $('.pkSung__btn').prop('disabled', true).css('cursor', 'default').addClass('disabled').removeClass('active');
    $("html").show();

    // test without lua
    // BZ.Inventory.SharedItems = SharedItemsTest;
    // BZ.Inventory.SharedComponents = SharedComponentsTest;
    // BZ.Inventory.Functions.ToggleUI(true, item.dataInv, item.other);
    // BZ.Inventory.CurrentWeapon = CurrentWeaponTest;

    // BZ.Inventory.Functions.LoadWeaponUI();
    // test without lua
    
    window.addEventListener('message', function(e) {
        var item = e.data;
        switch (item.action) {
            case 'open':
                // item thi` no o? day hoac ben duoi
                BZ.Inventory.Functions.ToggleUI(true, item.dataInv, item.other);
                break;
            case 'refresh':
                BZ.Inventory.Functions.refreshInventory(item.dataInv, item.other);
                break;
            case 'refreshOther':
                BZ.Inventory.otherData = item.dataInv;

                BZ.Inventory.Functions.LoadOtherInventoryData(BZ.Inventory.otherData, item.other)
                break;
            case 'close':
                BZ.Inventory.Functions.ToggleUI(false);
                break;
            case 'loadshared':
                // SharedItemsTest load 1 lan khi vao server
                BZ.Inventory.SharedItems = item.Items;
                BZ.Inventory.SharedComponents = item.Components;
                break;
            case 'itembox':
                BZ.Inventory.Functions.itemNotify(item.itemName, item.itemAction, item.itemAmount);
                break;
            case 'hotbar':
                BZ.Inventory.Functions.toggleFastSlot();
                break;
            case 'currentWeapon':
                BZ.Inventory.CurrentWeapon = item.data;
                BZ.Inventory.Functions.LoadWeaponUI()
                break;
        };
    });

    $(document).bind("mouseup", function(e) {
        if (dragging) {
            BZ.Inventory.Functions.EndDragging();
            dragging = false;
        }
    });

    $(document).on("keydown", function (e) {
        if (e.keyCode === 9) {
            e.preventDefault();
            BZ.Inventory.Functions.toggleFastSlot();
        };
    });    
    
    document.addEventListener('mousemove', function (e) {
        e.preventDefault();
        cursorX = e.clientX;
        cursorY = e.clientY;
        if (dragging) {
            if (draggingItem !== undefined && draggingItem !== null) {
                draggingItem.css('left', (cursorX - offset[0]) + 'px');
                draggingItem.css('top', (cursorY - offset[1]) + 'px');
            }
        }
    }, true);

    $(".inventory, .pkSung__inventory").on("mouseup", ".inventory__slot", function (e) {
        if (e.which != 1) return;
        if (draggingItem) {

            let targetSlot = $(this).data("slot");
            let targetParentElem = $(this).parent().parent().parent();
            let targetParent = targetParentElem.hasClass('inventory__user') ? 'inventory__user' : (targetParentElem.hasClass('inventory__fastSlot') ? 'inventory__fastSlot' : 'inventory__other');
            let itemData = draggingItem.find(".item").data("items");
    
            if (itemData && itemData.targetSlot !== targetSlot || itemData.targetParent !== targetParent) {
                // Swap items
                let originSlot = originItem.data("slot");
                let targetItem = $(this);
    

                if (originItem.hasClass("inventory__pkSung--item") && targetItem.hasClass("pkSung__equip--slot")) {
                    let itemName = originItem.find(".item").data("items").itemData.name;

                    if (!BZ.Inventory.Functions.isItemNameDuplicatedInEquipSlots(itemName)) {
                        // Cho phép Swap lại bthg
                    } else {
                        BZ.Inventory.Functions.EndDragging();
                        return;
                    }

                    if (!BZ.Inventory.Functions.AcceptComponent(itemName)) {
                        BZ.Inventory.Functions.EndDragging();
                        return;
                    }

                    if (BZ.Inventory.Functions.FoundSkin(itemName)) {
                        BZ.Inventory.Functions.EndDragging();
                        return;
                    }
                };  
                
                originItem.data("slot", targetSlot);
                targetItem.data("slot", originSlot);
    
                let originContent = originItem.children().detach();
                let targetContent = targetItem.children().detach();
    
                let originClass = originItem.hasClass("weapons__item") ? "weapons__item" : (originContent.length > 0 ? "has__item" : "");
                let targetClass = targetItem.hasClass("weapons__item") ? "weapons__item" : (targetContent.length > 0 ? "has__item" : "");
    
                // Swap the content and keep the original classes for both origin and target
                originItem.empty().append(targetContent).removeClass(originClass).addClass(targetClass);
                targetItem.empty().append(originContent).removeClass(targetClass).addClass(originClass);
    
                // Update item name and quantity
                let originItemData = originItem.find(".item").data("items") || {};
                let targetItemData = targetItem.find(".item").data("items") || {};
    
                let originItemName = originItemData.name || originItem.find('.inventory__fastSlot--name').text();
                let originItemQuantity = originItemData.quantity || originItem.find('.inventory__fastSlot--countItem').text();
                let targetItemName = targetItemData.name || targetItem.find('.inventory__fastSlot--name').text();
                let targetItemQuantity = targetItemData.quantity || targetItem.find('.inventory__fastSlot--countItem').text();
    
                // Update fast slot info
                originItem.find('.inventory__fastSlot--name').text(targetItemName);
                originItem.find('.inventory__fastSlot--countItem').text(targetItemQuantity);
                targetItem.find('.inventory__fastSlot--name').text(originItemName);
                targetItem.find('.inventory__fastSlot--countItem').text(originItemQuantity);
    
                // Update data attributes for both items
                originItem.find(".item").data("items", targetItemData);
                targetItem.find(".item").data("items", originItemData);


                // Update data item type for both originItem and targetItem
                let originItemType = originItem.data("item-type");
                let targetItemType = targetItem.data("item-type");
                originItem.attr("data-item-type", targetItemType).data("item-type", targetItemType);
                targetItem.attr("data-item-type", originItemType).data("item-type", originItemType); 
                
                if (originItem.hasClass("pkSung__equip--slot")) {
                    BZ.Inventory.Functions.toggleAccessoryInfo(originItem, false);
                } else if (originItem.hasClass("inventory__pkSung--item")) {
                    BZ.Inventory.Functions.toggleAccessoryInfo(originItem, true);
                }

                if (targetItem.hasClass("pkSung__equip--slot")) {
                    BZ.Inventory.Functions.toggleAccessoryInfo(targetItem, false);
                } else if (targetItem.hasClass("inventory__pkSung--item")) {
                    BZ.Inventory.Functions.toggleAccessoryInfo(targetItem, true);
                };

                if (originItem.hasClass("pkSung__equip--slot") && targetItem.hasClass("inventory__pkSung--item")) {
                    const itemDataJSON = targetItem.find(".item").attr("data-items");

                    if (itemDataJSON) {
                        const data = JSON.parse(itemDataJSON);
                        $.post("https://buzzer-cusInventory/removeComponent", JSON.stringify({
                            itemData: data.itemData
                        }));
                    }

                    BZ.Inventory.Functions.toggleAccessoryInfo($('.pkSung__equip--slot'), false);
                } else if (originItem.hasClass("inventory__pkSung--item") && targetItem.hasClass("pkSung__equip--slot")) {

                    const itemDataJSON = targetItem.find(".item").attr("data-items");
                
                    if (itemDataJSON) {
                        const data = JSON.parse(itemDataJSON);
                        $.post("https://buzzer-cusInventory/addComponent", JSON.stringify({
                            itemData: data.itemData
                        }));
                    };

                    BZ.Inventory.Functions.toggleAccessoryInfo($('.inventory__pkSung--item'), true);
                };

            };
    
            BZ.Inventory.Functions.EndDragging();
        };
    });
    
    // $(".inventory").on("mouseup", ".inventory__slot", function (e) {
    //     if (e.which != 1) return;
    //     if (draggingItem) {
    
    //         let targetSlot = $(this).data("slot");
    //         let targetParentElem = $(this).parent().parent().parent();
    //         let targetParent = targetParentElem.hasClass('inventory__user') ? 'inventory__user' : (targetParentElem.hasClass('inventory__fastSlot') ? 'inventory__fastSlot' : 'inventory__other');
    //         let itemData = draggingItem.find(".item").data("items");
    
    //         if (itemData.targetSlot !== targetSlot || itemData.targetParent !== targetParent) {
    //             // Swap items
    //             let originSlot = originItem.data("slot");
    //             let targetItem = $(this);
    
    //             originItem.data("slot", targetSlot);
    //             targetItem.data("slot", originSlot);
    
    //             let originContent = originItem.children().detach();
    //             let targetContent = targetItem.children().detach();
    
    //             let originClass = originItem.hasClass("weapons__item") ? "weapons__item" : (originContent.length > 0 ? "has__item" : "");
    //             let targetClass = targetItem.hasClass("weapons__item") ? "weapons__item" : (targetContent.length > 0 ? "has__item" : "");
    
    //             // Check if items can be stacked
    //             let targetItemData = targetItem.find(".item").length > 0 ? targetItem.find(".item").data("items") : {};

    //             if (itemData.name && targetItemData.name && itemData.name === targetItemData.name && SharedItemsTest[itemData.name]) {              
    //                 const itemLimit = SharedItemsTest[itemData.name].limit;
    //                 const totalAmount = itemData.amount + targetItemData.amount;
    //                 const remainingAmount = totalAmount > itemLimit ? totalAmount - itemLimit : 0;                
    
    //                 // Update target item amount
    //                 if (remainingAmount > 0) {
    //                     // Update target item amount
    //                     targetItemData.amount = itemLimit;
    //                     targetItem.find('.inventory__item--count').text(itemLimit);
                
    //                     // Update origin item amount
    //                     itemData.amount = remainingAmount;
    //                     originItem.find('.inventory__item--count').text(remainingAmount);
    //                 } else {
    //                     // Update target item amount
    //                     targetItemData.amount = totalAmount;
    //                     targetItem.find('.inventory__item--count').text(totalAmount);
                
    //                     // Remove origin item
    //                     originItem.empty().removeClass('has__item');
    //                     originItem.find(".item").data("items", {});
    //                 }
    //             } else {
    //                 // Swap the content and keep the original classes for both origin and target
    //                 originItem.empty().append(targetContent).removeClass(originClass).addClass(targetClass);
    //                 targetItem.empty().append(originContent).removeClass(targetClass).addClass(originClass);
    //             }
    //             // Update item name and quantity
    //             let originItemData = originItem.find(".item").data("items") || {};
    //             let originItemName = originItemData.name || originItem.find('.inventory__fastSlot--name').text();
    //             let originItemQuantity = originItemData.quantity || originItem.find('.inventory__fastSlot--quantity').text();

    //             let targetItemName = targetItemData.name || targetItem.find('.inventory__fastSlot--name').text();
    //             let targetItemQuantity = targetItemData.quantity || targetItem.find('.inventory__fastSlot--quantity').text();

    //             originItem.find('.inventory__fastSlot--name').text(targetItemName);
    //             originItem.find('.inventory__fastSlot--quantity').text(targetItemQuantity);

    //             targetItem.find('.inventory__fastSlot--name').text(originItemName);
    //             targetItem.find('.inventory__fastSlot--quantity').text(originItemQuantity);

    //             // Swap item data
    //             originItem.find(".item").data("items", {
    //                 ...targetItemData,
    //                 targetSlot: parseInt(originItem.data("slot")),
    //                 targetParent: originItem.parents('.inventory__slots').attr('data-inventory')
    //             });

    //             targetItem.find(".item").data("items", {
    //                 ...itemData,
    //                 targetSlot: parseInt(targetItem.data("slot")),
    //                 targetParent: targetItem.parents('.inventory__slots').attr('data-inventory')
    //             });

    //             const fromSlot = parseInt(originItem.attr("data-slot"));
    //             const toSlot = parseInt(targetItem.attr("data-slot"));
    //             const type = "player";
    
    //             BZ.Inventory.Functions.moveItem(fromSlot, toSlot, type);
    //             console.log(BZ.Inventory.Functions.moveItem(fromSlot, toSlot, type))
    //         }
    //         BZ.Inventory.Functions.EndDragging();
    //     }
    // });
    
    $(".inventory, .pkSung__inventory").on("mousedown", ".inventory__slot", function (e) {
        infoItem.fadeOut("100");
        if (e.which != 1) return;
    
        let itemData = $(this).find(".item").data("items");
        if (itemData == null) return;
        if (!draggingItem) {
            BZ.Inventory.Functions.StartDragging($(this), e);
        };
    
    });
    
    $(".inventory").on("mouseenter", ".inventory__slot", function (e) {
        if (draggingItem) return;
        if (!$(this).find(".item").data("items")) return;
        holdingItem = $(this);
    });
    
    $(".inventory").on("mouseleave", ".inventory__slot", function (e) {
        if (!$(this).find(".item").data("items")) return;
        holdingItem = null;
    });
  
    // $(".pkSung__equip--slot").on("mouseup", function (e) {
    //     if (draggingItem && e.which === 1) {
    //         const slot = holdingItem.find(".item[data-items]");
    //         const itemDataJSON = slot.attr("data-items")
    
    //         if (!itemDataJSON) {
    //             return;
    //         }
    
    //         const data = JSON.parse(itemDataJSON);
            
    //         $.post("https://buzzer-cusInventory/addComponent", JSON.stringify({
    //             itemData: data.itemData
    //         }))
    //     }
    // });
    
    // $(".inventory__pkSung--item").on("mouseup", function (e) {
    //     if (draggingItem && e.which === 1) {
    //         const slot = holdingItem.find(".item[data-items]");
    //         const itemDataJSON = slot.attr("data-items");
    
    //         if (!itemDataJSON) {
    //             return;
    //         }
    
    //         const data = JSON.parse(itemDataJSON);
            
    //         $.post("https://buzzer-cusInventory/removeComponent", JSON.stringify({
    //             itemData: data.itemData
    //         }));
    //     }
    // });
    
    $(".inventory__wrapper").on("mouseup", ".drop__btn", function(e) { 
        if (draggingItem) {
            BZ.Inventory.Functions.RemoveSlot(draggingItem, false);
        };
    });

    // Modal Popup
    $(".inventory, .pkSung__inventory").on("contextmenu", ".inventory__slot", function(e) {
        e.preventDefault();

        const slot = $(e.target).closest(e.currentTarget);
        let itemData = undefined;
        
        if (!slot.length) return;
    
        const slotIndex = parseInt(slot.attr("data-slot"));
        let classSlot = undefined;

        if (slot.hasClass(`playerslot-${slotIndex}`)) {
            itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex)
            classSlot = `playerslot-${slotIndex}`
        } else if (slot.hasClass(`otherslot-${slotIndex}`)) {
            itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, 'other')
            classSlot = `otherslot-${slotIndex}`
        } else if (slot.hasClass(`fast__${slotIndex}`)) {
            itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, 'hotbar')
            classSlot = `fast__${slotIndex}`
        }

        if (!itemData) return; // Kiểm tra xem slot có trống hay không
        if (!itemData.name) return; // kiểm tra slot có item chính xác không

        // In thông tin của item hiện tại
    
        const padding = -32; // Khoảng cách giữa item và infoItem
        const slotPosition = slot.position();
        const slotWidth = slot.outerWidth();
        const slotHeight = slot.outerHeight();
    
        infoItem.css("bottom", '');
        infoItem.css("top", (slotPosition.top + (slotHeight / 2)) + 'px');
        infoItem.css("left", (slotPosition.left + slotWidth + padding) + 'px');
    
        BZ.Inventory.Functions.updateItemsInfo(itemData, slotIndex, classSlot);

    });       
    
    $(".inventory div").on("scroll", function() {
        infoItem.fadeOut("100");
        itemInfo = null;
    });

    $(infoItem).on("click", ".item__use", function(e) {
        e.preventDefault();
        if (!itemInfo) return;
        const slot = $(e.target);
        const slotClass = slot.attr("data-slot");

        BZ.Inventory.Functions.useItem(slotClass);
        infoItem.fadeOut("100");
        itemInfo = null;
    });

    $(infoItem).on("click", ".item__split", function(e) {
        e.preventDefault();
        if (!infoItem) return;
    
        const classSlot = $(this).attr("data-slot");
        const slotIndex = parseInt($(this).attr('data-slotnumber'));
        const typeItem = classSlot.startsWith('fast__') ? 'hotbar' : classSlot.startsWith('otherslot-') ? 'other' : 'player';
        const itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, typeItem);
    
        if (!itemData) return;
        
        BZ.Inventory.Functions.openAction('split', itemData, classSlot);
        
        infoItem.fadeOut("100");
        itemInfo = null;
    });

    $(infoItem).on("click", ".item__trans", function(e) {
        e.preventDefault();
        if (!itemInfo) return;

        const classSlot = $(this).attr("data-slot");
        const typeItem = classSlot.startsWith('fast__') ? 'hotbar' : classSlot.startsWith('otherslot-') ? 'other' : 'player';
        const itemData = BZ.Inventory.Functions.GetDataSlot(itemInfo, typeItem);

        if (!itemData) return;

        BZ.Inventory.Functions.openAction('send', itemData, classSlot);
        infoItem.fadeOut("100");
        itemInfo = null;
    });
          
    $(document).bind("click", function(e) {
        if (!infoItem.is(e.target) && (infoItem.has(e.target).length == 0)) {
            infoItem.fadeOut("100");
            itemInfo = null;
        };
    });

    $(document).on("click", ".pkSung__btn", function(e) {
        // Kiểm tra nếu nút pkSung__btn không bị vô hiệu hóa
        if (!$(this).prop('disabled')) {
            BZ.Inventory.Functions.LoadWeaponUI();
            e.preventDefault();
            pkSungWrap.find(".pkSung__container")
                .removeClass("animate__fadeOutLeft")
                .addClass("animate__fadeInLeft");
            pkSungWrap.fadeIn("100");
        };
    });
    
    $("#close-pkSung").on("click", function(e) {
        e.preventDefault();
        pkSungWrap.find(".pkSung__container")
                .removeClass("animate__fadeInLeft")
                .addClass("animate__fadeOutLeft");
    
        setTimeout(function() {
            pkSungWrap.fadeOut("100");
        }, 500);
    });

    $("body").on("keyup", function (event) {
        if (event.which == 27) {
            $.post('https://buzzer-cusInventory/closeinv', JSON.stringify({}), (retVal) => {
                if (retVal) {
                    BZ.Inventory.Functions.ToggleUI(false);
                }
            });
        };
    });

    $("#close-inventory").on("click", function() {
        $.post('https://buzzer-cusInventory/closeinv', JSON.stringify({}), (retVal) => {
            if (retVal) {
                BZ.Inventory.Functions.ToggleUI(false);
            };
        });
    });
});