let BZ = {};
BZ.Inventory = {};
BZ.Inventory.Functions = {};
BZ.Inventory.SharedItems = {};
BZ.Inventory.SharedComponents = {};
BZ.Inventory.playerItemsData = {};
BZ.Inventory.playerItemsHotbar = {};
BZ.Inventory.otherData = {};
BZ.Inventory.CurrentWeapon = null;

let lastClass = null;
let playerSlot = 0;
let otherSlot = 0;

let currentNotifications = 0;
const maxNotifications = 1;
const notifyQueue = [];

const defaultImage = "boxItem";
// let isProcessingQueue = false;

BZ.Animations = {
    "fadeInUp": (elem, dura) => {
        elem.css({
            "display": "block",
            "opacity": "0",
            "transform": "translateY(10%)"
          });
        
          setTimeout(() => {
            elem.css({
              "opacity": "1",
              "transform": "translateY(0)"
            });
        }, 10);
    },
    "fadeOutDown": (elem, dura) => {
        elem.css({
            "display": "block",
            "opacity": "1",
            "transform": "translateY(0)"
        });
        
        setTimeout(() => {
            elem.css({
              
              "opacity": "0",
              "transform": "translateY(10%)"
            });
        }, 10, function() {
            elem.css("display", "none");
        });
    }
};

BZ.Inventory.Functions.ToggleUI = (bool, data, other) => {
    if (bool) {
        BZ.Inventory.Functions.LoadInventoryData(data, other);
        $("#container").fadeIn("100");
    } else {
        infoItem.hide();
        menuDiv.hide();
        modalAction.hide();
        pkSungWrap.hide();

        if (!data) {
            BZ.Inventory.Functions.EndDragging();
            BZ.Inventory.Functions.saveInventoryData(other);
        };
        
        $("#container").fadeOut("100");
    };
};

BZ.Inventory.Functions.updateSlot = (slotSelector, itemData) => {
    const isWeapon = itemData.name.match('^WEAPON_');
    const itemType = isWeapon ? "weapon" : "normal";
    const itemClass = isWeapon ? "weapons__item" : "has__item";

    const currentItemSlot = $(slotSelector);
    currentItemSlot.addClass(itemClass);
    currentItemSlot.attr("data-item-type", itemType);

    // Nếu không có itemData.name, sử dụng hình ảnh mặc định
    const itemImage = itemData.name;

    currentItemSlot.html(`
    <img src="./imgs/items/${itemImage}.png" alt="" class="item item__image" onerror="this.onerror=null;this.src='./imgs/items/${defaultImage}.png';">
        <div class="inventory__info" id="${itemData.name}">
            <div class="inventory__item--name">${itemData.label}</div>
            <div class="inventory__item--count">${itemData.amount}</div>
        </div>
    `);

    currentItemSlot.find(".item").attr("data-items", JSON.stringify({
        itemData: itemData
    }));
};

BZ.Inventory.Functions.updateItems = (data) => {
    data.Items.inventory.forEach((itemData) => BZ.Inventory.Functions.updateSlot(`.playerslot-${itemData.slot}`, itemData));
    data.OtherItems.inventory.forEach((itemData) => BZ.Inventory.Functions.updateSlot(`.otherslot-${itemData.slot}`, itemData));
    data.Items.hotbar.forEach((itemData) => BZ.Inventory.Functions.updateSlot(`.fast__${itemData.slot}`, itemData));

    let currentPlayerWeight = 0;
    let otherPlayerWeight = 0;

    for (let i = 0; i < data.Items.inventory.length; i++) {
        currentPlayerWeight += (data.Items.inventory[i]?.weight || 0) * (data.Items.inventory[i]?.amount || 0);
    };
    
    for (let i = 0; i < data.Items.hotbar.length; i++) {
        currentPlayerWeight += (data.Items.hotbar[i]?.weight || 0) * (data.Items.hotbar[i]?.amount || 0);
    };
    
    for (let i = 0; i < data.OtherItems.inventory.length; i++) {
        otherPlayerWeight += (data.OtherItems.inventory[i]?.weight || 0) * (data.OtherItems.inventory[i]?.amount || 0);
    };    
    
    // Player Inventory Weight
    $('.inventory__user--count').html(`${currentPlayerWeight}/`);
    $('.inventory__user--max').html(`${data.Inventory.weight} Kg`);

    // Other Inventory Weight
    $('.inventory__other--count').html(`${otherPlayerWeight}/`);

    BZ.Inventory.playerItemsHotbar = BZ.Inventory.Functions.convertItemsData(data.Items.hotbar, 'hotbar');
    BZ.Inventory.playerItemsData = BZ.Inventory.Functions.convertItemsData(data.Items.inventory, 'player');

    if (data.OtherItems) {
        // $('.inventory__other--count').html(`${otherPlayerWeight}/`);
        // $('.inventory__other--max').html(`${data.OtherItems.weight}`);
        BZ.Inventory.otherData = BZ.Inventory.Functions.convertItemsData(data.OtherItems.inventory, 'other');
    };
};

BZ.Inventory.Functions.calculateWeight = () => {
    const calculate = (itemsData) => {
        let weight = 0;

        for (let i = 0; i < itemsData.length;i++) {
            weight += (itemsData[i].weight * itemsData[i].amount);
        }

        return Number(weight);
    };

    const currentPlayerWeight = calculate(BZ.Inventory.playerItemsData) + calculate(BZ.Inventory.playerItemsHotbar);
    const otherPlayerWeight = BZ.Inventory.otherData ? calculate(BZ.Inventory.otherData) : 0;

    return {
        currentPlayerWeight,
        otherPlayerWeight
    };
};

BZ.Inventory.Functions.updateItemsInfo = (sharedItemData, slotIndex, classSlot) => {
    infoItem.empty();

    infoItem.append(`
        <div class="modal__header">
            <p class="modal__item--name"></p>
            <div class="modal__item--weightInfo">
                <p class="modal__item--weightCount"><span></span> kg</p>
                <img src="./imgs/bagIcon.png" alt="" class="bag__icon">
            </div>
        </div>
        <div class="modal__description"></div>
        <div class="modal__img--wrapper">
            <img src="" alt="" class="modal__item--img">
        </div>
        <div class="modal__item--quality">
            <div class="modal__item--qualityContent">
                <p class="item__quality--content">Độ bền</p>
                <p class="item__quality--content qualityslot-${slotIndex}" id="item-qualityCount" data-quality=""></p>
            </div>
            <div class="modal__item--qualityProgress">
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
                <div class="item__quality--item"></div>
            </div>
        </div>
        <div class="modal__item--action">
            <div class="item__trans" data-slot="${classSlot}">gửi</div>
            <div class="item__split" data-slot="${classSlot}" data-slotnumber="${slotIndex}">tách</div>
            <div class="item__use" data-slot="${classSlot}">sử dụng</div>
        </div>
    `);

    let qualityProgress = $(".modal__item--qualityProgress").find(".item__quality--item");

    // const itemType = slot.attr("data-item-type");
    let typeItem = 'player'

    if (classSlot.match('^fast__')) {
        typeItem = 'hotbar'
    } else if (classSlot.match('^otherslot-')) {
        typeItem = 'other'
    }
    
    const itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, typeItem);

    const itemImg = itemData.name;
    const itemName = itemData.label;

    if (!sharedItemData) {
        return;
    }
    
    const itemWeight = itemData.amount * sharedItemData.weight;
    
    let itemDes = sharedItemData.desc || "Không có chú thích";
    let itemDurability = itemData.quality || 0;

       
    infoItem.find(".modal__item--name").html(itemName); // Cập nhật tên của item trong infoItem
    infoItem.find(".modal__item--img").attr("src", `./imgs/items/${itemImg}.png`).attr("onerror", `this.onerror=null;this.src='./imgs/items/${defaultImage}.png';`);
    infoItem.find(".modal__description").html(itemDes);
    infoItem.find(".modal__item--weightCount span").html(itemWeight);
  
    // Update quality progress cho tất cả items (bao gồm cả type = "normal")

    let activeQualityItems = Math.round((itemDurability / 100) * qualityProgress.length);
    infoItem.find("#item-qualityCount").html(`${itemDurability}%`);
    infoItem.find("#item-qualityCount").attr('data-quality', itemDurability);
    
    for (let j = 0; j < qualityProgress.length; j++) {
        if (j < activeQualityItems) {
            qualityProgress.eq(j).addClass("active");
        } else {
            qualityProgress.eq(j).removeClass("active");
        };
    };
    
    let durabilityPercentage = (itemDurability / 100) * 100;
    BZ.Inventory.Functions.updateQualityItemColor(durabilityPercentage, qualityProgress);
    

    itemInfo = slotIndex;
    BZ.Animations.fadeInUp(infoItem, 200);
};

BZ.Inventory.Functions.updateQualityItemColor = (percent, qualityProgress) => {
    let color;
    if (percent >= 66) {
        color = "#00D6F3";
    } else if (percent >= 36) {
        color = "#F38300";
    } else {
        color = "#F30F00";
    };

    qualityProgress.filter(".active").css("background", color);
};

BZ.Inventory.Functions.LoadInventoryData = (data, other) => {
    $(".inventory__user--list").empty();
    $(".inventory__other--list").empty();

    for (let i = 1;i <= 5;i++) {
        $(`.fast__${i}`).empty();
    }

    let rowId = 0;
    let slots = 1;

    // create slot default for player
    for (let i = 0; i < data.Inventory.slot; i++) {
        if (i % 5 === 0) {
            rowId = i % 5 + i / 5;
            $(".inventory__user--list").append(`<div class="row" id="row-${rowId}"></div>`);
        }

        const slotElement = $(`
            <div class="inventory__slot inventory__user--item playerslot-${slots}" data-slot="${slots}" data-item-type="">
        
            </div>
        `);

        $(`.inventory__user--list #row-${rowId}`).append(slotElement);
        slots++;
        playerSlot++;
    };

    // create slot default for other
    let rowIdother = 0;
    let slotsother = 1;
    let otherPlayerWeight = 0;

    if (!other) return;

    for (let i = 0; i < other.slot; i++) {
        if (i % 5 === 0) {
            rowIdother = i % 5 + i / 5;
            $(".inventory__other--list").append(`<div class="row" id="row-${rowIdother}"></div>`);
        }

        const slotElement = $(`
            <div class="inventory__slot inventory__other--item otherslot-${slotsother}" data-slot="${slotsother}" data-item-type="">
            
            </div>
        `);

        $(`.inventory__other--list #row-${rowIdother}`).append(slotElement);
        slotsother++;
        otherSlot++;
    };

    for (let i = 0; i < data.OtherItems.inventory.length; i++) {
        otherPlayerWeight += (data.OtherItems.inventory[i]?.weight || 0) * (data.OtherItems.inventory[i]?.amount || 0);
    };

    $('.inventory__other--text').html(`${other.label}`);
    $('.inventory__other--count').html(`${otherPlayerWeight}/`);
    $('.inventory__other--max').html(`${other.weight} Kg`);

    $('.inventory__user--max').html(`${data.Inventory.weight} Kg`);
    BZ.Inventory.Functions.updateItems(data);
    BZ.Inventory.Functions.updateCurrentPlayerWeight();
};

BZ.Inventory.Functions.LoadOtherInventoryData = (data, other) => {
    $(".inventory__other--list").empty();

    let rowId = 0;
    let slots = 1;

    let totalWeight = 0
    
    otherSlot = 0

    // create slot default for player
    for (let i = 0; i < other.slot; i++) {
        if (i % 5 === 0) {
            rowId = i % 5 + i / 5;
            $(".inventory__other--list").append(`<div class="row" id="row-${rowId}"></div>`);
        }

        const slotElement = $(`
            <div class="inventory__slot inventory__other--item otherslot-${slots}" data-slot="${slots}" data-item-type="">
        
            </div>
        `);

        $(`.inventory__other--list #row-${rowId}`).append(slotElement);
        slots++;
        otherSlot++;
    };

    for (let i = 0;i< data.inventory.length;i++) {
        totalWeight += data.inventory[i].amount * data.inventory[i].weight
    }

    $('.inventory__other--text').html(`${other.label}`);
    $('.inventory__other--max').html(`${other.weight} Kg`);
    $('.inventory__other--count').html(`${totalWeight}/`);

    data.inventory.forEach((itemData) => BZ.Inventory.Functions.updateSlot(`.otherslot-${itemData.slot}`, itemData));
};

BZ.Inventory.Functions.getWeaponAccessories = () => {
    if (!BZ.Inventory.CurrentWeapon) return [];

    let data = [];

    for (let i = 0;i < BZ.Inventory.playerItemsData.length;i++) {
        let itemData = BZ.Inventory.playerItemsData[i];

        if (itemData && itemData.metadata && itemData.metadata.component) {
            itemData.type = "weaponAccessory";
            data.push(itemData);
        }
    }

    for (let i = 0;i < BZ.Inventory.playerItemsHotbar.length;i++) {
        let itemData = BZ.Inventory.playerItemsHotbar[i];

        if (itemData && itemData.metadata && itemData.metadata.component) {
            itemData.type = "weaponAccessory";
            data.push(itemData);
        }
    }

    return data;
};

BZ.Inventory.Functions.LoadWeaponAccessories = (refresh) => {
    // Lấy dữ liệu phụ kiện súng từ hàm getWeaponAccessories
    const weaponAccessories = BZ.Inventory.Functions.getWeaponAccessories();

    // Tìm tất cả các ô chứa phụ kiện súng
    const pkSungSlots = $(".pkSung__inventory").find(".inventory__pkSung--item");

    // Duyệt qua tất cả các ô và cập nhật dữ liệu từ weaponAccessories
    pkSungSlots.each(function (index) {
        const slot = $(this);
        const accessory = weaponAccessories[index];
        slot.empty();

        if (accessory) {
            const accessoryContent = $(`
                <img src="./imgs/items/${accessory.name}.png" alt="" class="item item__image" onerror="this.onerror=null;this.src='./imgs/items/${defaultImage}.png';">
                <div class="inventory__info" id="${accessory.name}">
                    <div class="inventory__item--name">${accessory.label}</div>
                    <div class="inventory__item--count">${accessory.amount}</div>
                </div>
            `);

            slot.append(accessoryContent).addClass('has__item');
            slot.attr("data-item-type", accessory.type);
            slot.find('.item').attr('data-items', JSON.stringify({
                itemData: accessory
            }));
        } else {
            slot.empty().removeClass('has__item');
            slot.removeAttr("data-item-type");
        }
    });

    let slotStart = 1

    for (let i = 1;i <= 5;i++) {
        $(`.pkSung__equip--slot${i}`).empty();
    }

    for (let i = 0;i < 5;i++) {

        let component = BZ.Inventory.CurrentWeapon.metadata.components[i];

        if (component) {
            if (BZ.Inventory.SharedItems[component] && BZ.Inventory.SharedItems[component].metadata && BZ.Inventory.SharedItems[component].metadata.component && !BZ.Inventory.SharedItems[component].metadata.skin) {


                let dataItem = BZ.Inventory.Functions.convertItemsDataByName(component, 1);
                $(`.pkSung__equip--slot${slotStart}`).html(`
                    <img src="./imgs/items/${component}.png" alt="" class="item item__image" onerror="this.onerror=null;this.src='./imgs/items/boxItem.png';">
                    <div class="inventory__info" id="${component}">
                        <div class="inventory__item--name">${BZ.Inventory.SharedItems[component].label}</div>
                        <div class="inventory__item--count">1</div>
                    </div>
                `)
    
                $(`.pkSung__equip--slot${slotStart}`).addClass('was_add');
                $(`.pkSung__equip--slot${slotStart}`).attr("data-item-type", "weaponAccessory");
                $(`.pkSung__equip--slot${slotStart}`).find('.item').attr('data-items', JSON.stringify({
                    itemData: dataItem
                }));
                BZ.Inventory.Functions.toggleAccessoryInfo($(`.pkSung__equip--slot${slotStart}`), false);
                slotStart++
            }
        }
    }

    $(`.pkSung__equip--slot6`).empty();
    $(`.pkSung__equip--slot6`).removeClass('was_add');
    $(`.pkSung__equip--slot6`).removeAttr('data-item-type');
    $(`.pkSung__equip--slot6`).find('.item').removeAttr('data-items');

    for (let i = 0;i < BZ.Inventory.CurrentWeapon.metadata.components.length;i++) {
        let component = BZ.Inventory.CurrentWeapon.metadata.components[i]

        if (component) {
            if (BZ.Inventory.SharedItems[component] && BZ.Inventory.SharedItems[component].metadata && BZ.Inventory.SharedItems[component].metadata.skin) {

                let dataItem = BZ.Inventory.Functions.convertItemsDataByName(component, 1);
                $(`.pkSung__equip--slot6`).html(`
                    <img src="./imgs/items/${component}.png" alt="" class="item item__image" onerror="this.onerror=null;this.src='./imgs/items/boxItem.png';">
                    <div class="inventory__info" id="${component}">
                        <div class="inventory__item--name">${BZ.Inventory.SharedItems[component].label}</div>
                        <div class="inventory__item--count">1</div>
                    </div>
                `)
        
                $(`.pkSung__equip--slot6`).addClass('was_add');
                $(`.pkSung__equip--slot6`).attr("data-item-type", "weaponAccessory");
                $(`.pkSung__equip--slot6`).find('.item').attr('data-items', JSON.stringify({
                    itemData: dataItem
                }));
                BZ.Inventory.Functions.toggleAccessoryInfo($(`.pkSung__equip--slot6`), false);
                break;
            }
        }
    }
};

BZ.Inventory.Functions.LoadWeaponUI = (refresh) => {
    if (BZ.Inventory.CurrentWeapon) {
        $('.pkSung__btn').prop('disabled', false).css('cursor', 'pointer').removeClass('disabled').addClass('active');

        // tải hình ảnh súng đang cầm
        $('.weapon__preview').attr("src", `./imgs/items/${BZ.Inventory.CurrentWeapon.name}.png`);
        $('.weapon__preview').attr("onerror", `this.onerror=null;this.src='./imgs/items/boxItem.png';`);
        $('.weapon__equip').find('.item__image').attr("src", '');

        BZ.Inventory.Functions.LoadWeaponAccessories(refresh);
    } else {
        $('.pkSung__btn').prop('disabled', true).css('cursor', 'default').addClass('disabled').removeClass('active');
    }
};

BZ.Inventory.Functions.isItemNameDuplicatedInEquipSlots = (itemName) => {
    let isDuplicated = false;
    $(".pkSung__equip--slot .item").each(function () {
        let data = $(this).data("items");

        if (!data) return
        let itemData = data.itemData

        if (itemData && itemData.name === itemName) {
            isDuplicated = true;
            return false;
        }
    });
    return isDuplicated;
};

BZ.Inventory.Functions.AcceptComponent = (itemName) => {
    let accept = false;

    if (BZ.Inventory.CurrentWeapon) {
        let WeaponData = BZ.Inventory.SharedComponents[BZ.Inventory.CurrentWeapon.name]

        if (WeaponData) {
            if (WeaponData.components[itemName]) {
                accept = true
            }
        }
    }

    return accept;
};

BZ.Inventory.Functions.FoundSkin = (itemName) => {
    let accept = false;

    $(".pkSung__equip--slot .item").each(function () {
        let data = $(this).data("items");

        if (!data) return
        let itemData = data.itemData

        if (itemData && itemData.name) {
            let WeaponData = BZ.Inventory.SharedItems[itemData.name]

            if (WeaponData) {
                if (WeaponData.metadata && WeaponData.metadata.skin) {
                    accept = true
                }
            }
        }
    });

    return accept;
};

BZ.Inventory.Functions.toggleAccessoryInfo = (selector, showInfo) => {
    if (showInfo) {
        selector.find('.inventory__info').show();
    } else {
        selector.find('.inventory__info').hide();
    }
};

BZ.Inventory.Functions.updateCurrentPlayerWeight = () => {
    let currentPlayerWeight = 0;

    for (let i = 0; i < BZ.Inventory.playerItemsData.length; i++) {
        currentPlayerWeight += (BZ.Inventory.playerItemsData[i].weight * BZ.Inventory.playerItemsData[i].amount);
    };

    for (let i = 0; i < BZ.Inventory.playerItemsHotbar.length; i++) {
        currentPlayerWeight += (BZ.Inventory.playerItemsHotbar[i].weight * BZ.Inventory.playerItemsHotbar[i].amount);
    };

    $('.inventory__user--count').html(`${currentPlayerWeight}/`);


    // $('.inventory__other--count').html(`${currentPlayerWeight}/`);
};

BZ.Inventory.Functions.refreshInventory = (data, other) => {
    BZ.Inventory.Functions.LoadInventoryData(data, other);
};

BZ.Inventory.Functions.updateInventory = (other) => {
    BZ.Inventory.Functions.saveInventoryData();
};

BZ.Inventory.Functions.extractItemInfo = (slotElement, i) => {
    const itemElement = slotElement.find(".item");
    const infoElement = slotElement.find(".inventory__info");

    if (itemElement.length > 0) {
        return {
            name: JSON.parse(itemElement.attr('data-items')).itemData.name,
            label: JSON.parse(itemElement.attr('data-items')).itemData.label,
            amount: JSON.parse(itemElement.attr('data-items')).itemData.amount,
            slot: `${i}`,
            quality: JSON.parse(itemElement.attr('data-items')).itemData.quality,
            metadata: JSON.parse(itemElement.attr('data-items')).itemData.metadata
        };
    }

    return null;
};

BZ.Inventory.Functions.saveInventoryData = () => {
    const extractData = (prefix, count) => {
        const result = [];
        for (let i = 1; i <= count; i++) {
            const slotElement = $(`.${prefix}${i}`);
            const itemInfo = BZ.Inventory.Functions.extractItemInfo(slotElement, i);
            if (itemInfo) {
                result.push(itemInfo);
            }
        }
        return result;
    };

    const inventory = extractData("playerslot-", playerSlot);
    const otherInv = extractData("otherslot-", otherSlot);
    const hotbar = extractData("fast__", 5);

    BZ.Inventory.playerItemsData = BZ.Inventory.Functions.convertItemsData(inventory, 'player');
    BZ.Inventory.playerItemsHotbar = BZ.Inventory.Functions.convertItemsData(hotbar, 'hotbar');
    BZ.Inventory.otherData = BZ.Inventory.Functions.convertItemsData(otherInv, 'other');

    $.post("https://buzzer-cusInventory/saveinv", JSON.stringify({
        playerData: BZ.Inventory.playerItemsData,
        otherData: BZ.Inventory.otherData,
        playerHotbar: BZ.Inventory.playerItemsHotbar
    }));

    const weights = BZ.Inventory.Functions.calculateWeight();
    $(".inventory__user--count").html(`${weights.currentPlayerWeight}/`);
    if (BZ.Inventory.otherData) {
        $(".inventory__other--count").html(`${weights.otherPlayerWeight}/`);
    };
};

BZ.Inventory.Functions.RemoveSlot = (slotDiv, noConfirm) => {
    const slotDivData = parseInt(slotDiv.attr("data-slot"));
    let typeItem = 'player';
    let isHotbar = false;
    let itemData = undefined;

    if (!(slotDiv.hasClass(`playerslot-${slotDivData}`) || slotDiv.hasClass(`fast__${slotDivData}`))) return;

    if (slotDiv.hasClass(`fast__${slotDivData}`)) {
        typeItem = 'hotbar';
        isHotbar = true;
    }

    let dataItem = BZ.Inventory.Functions.GetDataSlot(slotDivData, typeItem);

    if (!dataItem || !dataItem.slot) return;    

    if (noConfirm) {
        $.post('https://buzzer-cusInventory/removeItem', JSON.stringify({
            slot: slotDivData
        }));
    } else {
        BZ.Inventory.Functions.openMenu(`Bạn có chắc muốn vứt bỏ vật phẩm này không?` , `${dataItem.amount}x ${dataItem.label}`, 
            slotDiv.find(".item").attr('src'), [
            { 
                type : "btn__success",
                callback : function () {
                    $.post('https://buzzer-cusInventory/removeItem', JSON.stringify({
                        slot: slotDivData,
                        isHotbar: isHotbar,
                        amount: dataItem.amount
                    }));

                    BZ.Inventory.Functions.itemNotify(dataItem.name, 'remove', dataItem.amount);
                }
            },
            {
                type : "btn__danger",
            }
        ]);
    };
};

BZ.Inventory.Functions.splitItem = (itemData, inventory) => {
    const sharedItem = BZ.Inventory.SharedItems[itemData.name];
    const maxLimit = sharedItem.limit;

    let remainingAmount = itemData.amount;

    // Tìm kiếm các ô trống hoặc có chứa cùng loại item nhưng chưa đạt giới hạn
    const availableSlots = inventory.filter(slot => slot.name === itemData.name && slot.amount < maxLimit || !slot.name);

    // Chia đều số lượng item vào các ô trống
    for (let i = 0; i < availableSlots.length && remainingAmount > 0; i++) {
        const availableSlot = availableSlots[i];
        const canAdd = Math.min(maxLimit - (availableSlot.amount || 0), remainingAmount);

        if (!availableSlot.name) {
            Object.assign(availableSlot, itemData, { amount: canAdd });
        } else {
            availableSlot.amount += canAdd;
        }

        remainingAmount -= canAdd;
    }

    // Nếu vẫn còn số lượng item chưa được chia hết, tạo thêm các ô mới cho đến khi đạt đến ngưỡng limit của 1 item
    while (remainingAmount > 0) {
        const canAdd = Math.min(maxLimit, remainingAmount);
        inventory.push(Object.assign({}, itemData, { amount: canAdd }));
        remainingAmount -= canAdd;
    }
};

BZ.Inventory.Functions.getTotalSlotsByType = (type) => {
    let totalSlots = 0;

    if (type == 'other') {
        totalSlots = $('.inventory__other--list .row .inventory__slot').length
    } else if (type == 'hotbar') {
        totalSlots = 5
    } else if (type == 'player') {
        totalSlots = $('.inventory__user--list .row .inventory__slot').length
    }
    
    return totalSlots;
};

BZ.Inventory.Functions.getEmptySlotIndex = (type) => {
    let hasItem = []
    let index = 1
    let totalSlot = BZ.Inventory.Functions.getTotalSlotsByType(type)
    
    if (type === "other") {
        for (let i = 1;i <= totalSlot;i++) {
            let classSlot = $(`.otherslot-${i} .item`).attr('data-items')

            if (classSlot) {
                let itemData = JSON.parse(classSlot).itemData

                if (itemData && itemData.slot == i) {
                    hasItem.push(itemData.slot)
                }
            }
        }
    } else if (type === "hotbar") {
        for (let i = 1;i <= totalSlot;i++) {
            let classSlot = $(`.fast__${i} .item`).attr('data-items')

            if (classSlot) {
                let itemData = JSON.parse(classSlot).itemData

                if (itemData && itemData.slot == i) {
                    hasItem.push(itemData.slot)
                }
            }
        }
    } else if (type === "player") {
        for (let i = 1;i <= totalSlot;i++) {
            let classSlot = $(`.playerslot-${i} .item`).attr('data-items')

            if (classSlot) {
                let itemData = JSON.parse(classSlot).itemData

                if (itemData && itemData.slot == i) {
                    hasItem.push(itemData.slot)
                }
            }
        }
    }

    for (let i = 0;i < hasItem.length;i++) {
        if (index == hasItem[i]) {
            index += 1
        }
    }

    return index
};

BZ.Inventory.Functions.updateSlotAfterSplit = (fromSlot, toSlot, type) => {
    const originItemSelector = type === 'other' ? `.inventory__other .otherslot-${fromSlot.slot}` :
                               type === 'hotbar' ? `.inventory__fastSlot .fast__${fromSlot.slot}` :
                               `.inventory__user .playerslot-${fromSlot.slot}`;
    const targetItemSelector = type === 'other' ? `.inventory__other .inventory__slot[data-slot='${toSlot.slot}']` :
                               type === 'hotbar' ? `.inventory__fastSlot .inventory__slot[data-slot='${toSlot.slot}']` :
                               `.inventory__user .inventory__slot[data-slot='${toSlot.slot}']`;
    const originItem = $(originItemSelector);
    const targetItem = $(targetItemSelector);

    const originAmount = originItem.find('.inventory__item--count');
    

    originAmount.text(fromSlot.amount);

    originItem.find('.item').attr('data-items', JSON.stringify({
        itemData: fromSlot
    }))

    const targetItemContent = $(`
        <img src="./imgs/items/${toSlot.name}.png" alt="" class="item item__image" onerror="this.onerror=null;this.src='./imgs/items/${defaultImage}.png'">
        <div class="inventory__info" id="${toSlot.name}">
            <div class="inventory__item--name">${toSlot.label}</div>
            <div class="inventory__item--count">${toSlot.amount}</div>
        </div>
    `);


    targetItem.empty().append(targetItemContent).addClass('has__item');
    targetItem.attr("data-item-type", originItem.attr("data-item-type"));

    targetItem.find('.item').attr('data-items', JSON.stringify({
        itemData: toSlot
    }))

    BZ.Inventory.Functions.updateInventory()
};

BZ.Inventory.Functions.splitItemToEmptySlot = (itemData, amount, type) => {
    const fromSlot = itemData.slot;
    const emptySlotIndex = BZ.Inventory.Functions.getEmptySlotIndex(type);

    if (emptySlotIndex > BZ.Inventory.Functions.getTotalSlotsByType(type)) {
        return;
    }

    if (emptySlotIndex === -1) {
        return;
    }

    BZ.Inventory.Functions.splitItemImplementation(itemData, fromSlot, emptySlotIndex, amount, type);
};

BZ.Inventory.Functions.splitItemImplementation = (itemData, fromSlot, toSlot, splitAmount, type) => {
    // Update item amount in the original slot
    let fromItem = BZ.Inventory.Functions.GetDataSlot(fromSlot, type);
    fromItem.amount -= splitAmount;

    let newItemSlot = {...fromItem}; 
    newItemSlot.slot = toSlot;
    newItemSlot.amount = splitAmount;
    BZ.Inventory.Functions.updateSlotAfterSplit(fromItem, newItemSlot, type);
};

BZ.Inventory.Functions.convertItemsData = (data, type) => {
    if (!data) {
        return [];
    }

    let convertedData = [];

    data.forEach(item => {
        const sharedItem = BZ.Inventory.SharedItems[item.name];

        if (!sharedItem) {
            return;
        }

        const itemData = {
            label: sharedItem.label,
            name: item.name,
            amount: item.amount,
            desc: sharedItem.description,
            quality: item.quality || 0,
            limit: sharedItem.limit || 0,
            canUse: sharedItem.canUse,
            weight: sharedItem.weight || 0,
            slot: Number(item.slot),
            metadata: item.metadata
        };

        convertedData.push(itemData);
    });

    return convertedData;
};

BZ.Inventory.Functions.convertItemsDataByName = (itemName, amount) => {
    const sharedItem = BZ.Inventory.SharedItems[itemName];

    if (!sharedItem) {
        return;
    }

    const emptySlotIndex = BZ.Inventory.Functions.getEmptySlotIndex('player');

    if (!emptySlotIndex) {
        return;
    }

    convertedData = {
        label: sharedItem.label,
        name: sharedItem.name,
        amount: amount || 0,
        desc: sharedItem.description,
        quality: 100,
        limit: sharedItem.limit || 0,
        canUse: sharedItem.canUse,
        weight: sharedItem.weight || 0,
        slot: emptySlotIndex,
        metadata: sharedItem.metadata
    };

    return convertedData;
};

BZ.Inventory.Functions.moveItem = function(fromSlot, toSlot, type) {
    let fromItem = BZ.Inventory.Functions.GetDataSlot(fromSlot, type);
    let toItem = BZ.Inventory.Functions.GetDataSlot(toSlot, type);

    if (type === "other") {
        BZ.Inventory.otherData = BZ.Inventory.otherData.filter(item => item.slot !== fromSlot && item.slot !== toSlot);
    } else if (type === "hotbar") {
        BZ.Inventory.playerItemsHotbar = BZ.Inventory.playerItemsHotbar.filter(item => item.slot !== fromSlot && item.slot !== toSlot);
    } else {
        BZ.Inventory.playerItemsData = BZ.Inventory.playerItemsData.filter(item => item.slot !== fromSlot && item.slot !== toSlot);
    }

    if (fromItem) {
        fromItem.slot = toSlot;
    }
    if (toItem) {
        toItem.slot = fromSlot;
    }

    if (fromItem) {
        if (type === "other") {
            BZ.Inventory.otherData.push(fromItem);
        } else if (type === "hotbar") {
            BZ.Inventory.playerItemsHotbar.push(fromItem);
        } else {
            BZ.Inventory.playerItemsData.push(fromItem);
        }
    }

    if (toItem) {
        if (type === "other") {
        BZ.Inventory.otherData.push(toItem);
        } else if (type === "hotbar") {
        BZ.Inventory.playerItemsHotbar.push(toItem);
        } else {
        BZ.Inventory.playerItemsData.push(toItem);
        }
    }
}; 

BZ.Inventory.Functions.GetDataSlot = function(slotIndex, type) {
    let result;
  
    if (type === "other") {
      result = BZ.Inventory.otherData.find(item => item.slot === slotIndex);
    } else if (type === "hotbar") {
      result = BZ.Inventory.playerItemsHotbar.find(item => item.slot === slotIndex);
    } else {
      result = BZ.Inventory.playerItemsData.find(item => item.slot === slotIndex);
    }
  
    return result ? { ...result } : {};
}; 

BZ.Inventory.Functions.openMenu = function (title, message, imgUrl, buttonCallback) {
    title = title || "Thông báo";
    message = message || "123";
    imgUrl = imgUrl || "";
    buttonCallback = buttonCallback || [];

    menuDiv.find("h3").html(title);
    menuDiv.find(".item__name").html(message);
    menuDiv.find(".item__img--wrapper .item__img").attr("src", imgUrl);

    let buttonDiv = menuDiv.find(".button__action--wrapper");
    buttonDiv.empty();

    for (let i = 0; i < buttonCallback.length; i++) {
        
        let button = $("<button></button>")
        button.addClass(buttonCallback[i].type || "");

        button.click(() => {
            if (button.hasClass("btn__success")) {
                menuDiv.fadeOut("100");
                if (buttonCallback[i].callback) {
                    buttonCallback[i].callback();
                }
            } else {
                menuDiv.find(".modal__notify--container").removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
                setTimeout(() => {
                    menuDiv.fadeOut("100");
                    if (buttonCallback[i].callback) {
                        buttonCallback[i].callback();
                    }
                }, 500);
            }
        });
        buttonDiv.append(button);
    };

    menuDiv.find(".modal__notify--container").removeClass("animate__fadeOutUp").addClass("animate__fadeInDown");
    menuDiv.fadeIn("100");
};

BZ.Inventory.Functions.useItem = (slotDiv) => {
    const slot = $(`.${slotDiv}`);

    const slotIndex = parseInt(slot.attr("data-slot"));
    let type = "" || undefined;
    let itemData = undefined;

    if (slot.hasClass(`playerslot-${slotIndex}`)) {
        type = "player";
        itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex);
    } else if (slot.hasClass(`otherslot-${slotIndex}`)) {
        type = "other";
        itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, 'other');
    } else if (slot.hasClass(`fast__${slotIndex}`)) {
        type = "hotbar";
        itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, 'hotbar');
    };

    $.post('https://buzzer-cusInventory/useItem', JSON.stringify({ type: type, itemData: itemData }));

    BZ.Inventory.Functions.itemNotify(itemData.name, 'use');
};

BZ.Inventory.Functions.toggleFastSlot = () => {
    if (!fastSlotVisible) {
        $(".inventory__fastSlot--item").each(function (index, element) {
            const slot = $(element);
            BZ.Inventory.Functions.showFastSlot(slot);
        });
        fastSlotVisible = true;
    } else {
        BZ.Inventory.Functions.hideFastSlot();
        fastSlotVisible = false;
    };
};

BZ.Inventory.Functions.showFastSlot = (slot) => {
    const slotIndex = parseInt(slot.attr("data-slot"));
    const itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, "hotbar");
    
    const outsideSlot = BZ.Inventory.Functions.getFastSlotOutElement(slotIndex);
    
    if (itemData && itemData.name) {
        outsideSlot.find("img").attr("src", `./imgs/items/${itemData.name}.png`).attr("onerror", `this.onerror=null;this.src='./imgs/items/${defaultImage}.png';`);
    } else {
        outsideSlot.find("img").attr("src", "");
    }

    if (!fastSlotOutSide.is(':visible')) {
        fastSlotOutSide.css({ bottom: '-20%', opacity: 0 }).show().animate({ bottom: '0%', opacity: 1 }, 500);
    };
};

BZ.Inventory.Functions.hideFastSlot = () => {
    if (fastSlotOutSide.is(':visible')) {
        fastSlotOutSide.animate({ bottom: '5%', opacity: 1 }, 300).animate({ bottom: '-20%', opacity: 0 }, 500, function () {
            fastSlotOutSide.hide();
        });
    };
};

BZ.Inventory.Functions.getFastSlotOutElement = function(slotIndex) {
    return $(`.fastSlot__outside--item.fastSlot__index${slotIndex}`);
};

BZ.Inventory.Functions.updateFastSlotOut = function() {
    $(".inventory__fastSlot--item").each(function(index, element) {
        const slot = $(element);
        const slotIndex = parseInt(slot.attr("data-slot"));
        const itemData = BZ.Inventory.Functions.GetDataSlot(slotIndex, "hotbar");
        const outsideSlot = BZ.Inventory.Functions.getFastSlotOutElement(slotIndex);

        if (itemData && itemData.name) {
            const imagePath = itemData.name ? `./imgs/items/${itemData.name}.png` : `./imgs/items/${defaultImage}.png`;
            outsideSlot.find("img").attr("src", imagePath).attr("onerror", `this.onerror=null;this.src='./imgs/items/${defaultImage}.png';`);
        } else {
            outsideSlot.find("img").attr("src", "");
        }
    });
};

BZ.Inventory.Functions.itemNotify = (itemName, status, amount) => {
    const newItemNotify = {
        itemName,
        status,
        amount,
    };
    notifyQueue.push(newItemNotify);
    BZ.Inventory.Functions.processNotifyQueue();
};

BZ.Inventory.Functions.processNotifyQueue = () => {
    if (currentNotifications < maxNotifications && notifyQueue.length > 0) {
        const item = notifyQueue.shift();
        BZ.Inventory.Functions.displayNotify(item.itemName, item.status, item.amount, BZ.Inventory.Functions.processNotifyQueue);
    }
};

BZ.Inventory.Functions.displayNotify = (itemName, status, amount, callback) => {
    currentNotifications++;

    const isWeapon = itemName.match('^WEAPON_');
    const itemType = isWeapon ? "weapon" : "normal";
    const itemClass = isWeapon ? "weapons__item" : "has__item";
    const actionClass = status === "add" ? "item__info" : status === "use" ? "item__success" : "item__warning";
    const actionLabel = status === "add" ? "Thêm" : status === "use" ? "Sử Dụng" : "Xóa";
    const itemData = BZ.Inventory.SharedItems[itemName];
    const itemNotify = $("#inventory-notify");

    const newItemNotify = `
        <div class="inventory__slot inventory__notify--item ${itemClass}" data-item-type="${itemType}">
            <div class="inventory__item--badge ${actionClass}">${actionLabel}</div>
            <img src="./imgs/items/${itemName}.png" alt="" class="item item__image">
            <div class="inventory__info">
                <div class="inventory__item--name">${itemData.label}</div>
                <div class="inventory__item--count">${amount || 1}</div>
            </div>
        </div>
    `;

    itemNotify.prepend(newItemNotify);

    setTimeout(() => {
        const firstNotifyItem = itemNotify.children().first();
        firstNotifyItem.addClass("inventory__notify--out");

        setTimeout(() => {
            firstNotifyItem.remove();
            currentNotifications--;
            callback();
        }, 500);
    }, 1000);
};

BZ.Inventory.Functions.openAction = function (actionType, itemData, classSlot) {
    const modalContainer = modalAction.find(".modal__action--container");
    const inputAmount = modalAction.find("input[type='number']");
    const btnSuccess = modalAction.find(".btn__success");
    const btnDanger = modalAction.find(".btn__danger");

    let step = 1;
    let amountToSend;
    let playerId;

    if (actionType === 'send' && step === 1) {
        modalAction.find("h3").text('Nhập số lượng cần gửi?');
        inputAmount.attr('placeholder', 'Số lượng...');
    } else if (actionType === 'send' && step === 2) {
        modalAction.find("h3").text('Nhập ID người chơi cần gửi?');
        inputAmount.attr('placeholder', 'Vui lòng nhập ID hợp lệ...');
    } else {
        modalAction.find("h3").text('Nhập số lượng cần tách?');
        inputAmount.attr('placeholder', 'Số lượng...');
    };

    inputAmount.attr('max', itemData.amount - 1);

    btnSuccess.off('click').on('click', function () {
        const inputValue = parseInt(inputAmount.val());

        if (!itemData.slot) return;

        const typeItem = classSlot.startsWith('fast__') ? 'hotbar' : classSlot.startsWith('otherslot-') ? 'other' : 'player';

        if (actionType === 'send') {
            if (step === 1) {
                amountToSend = inputValue;
                step = 2;
                modalAction.find("h3").text('Nhập ID người chơi cần gửi?');
                inputAmount.attr('placeholder', 'Nhập ID người chơi');
                inputAmount.val("");
            } else if (step === 2) {
                playerId = inputValue;

                if (amountToSend > 0 && amountToSend <= itemData.amount) {
                    $.post('https://buzzer-cusInventory/giveItem', JSON.stringify({
                        itemData: itemData,
                        amount: amountToSend,
                        typeItem: typeItem,
                        playerId: playerId
                    }));
                }

                step = 1;
                inputAmount.val("");
                modalContainer.removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
                setTimeout(() => {
                    modalAction.fadeOut("100");
                }, 500);
            }
        } else if (actionType === 'split') {
            if (inputValue > 0 && inputValue < itemData.amount) {
                BZ.Inventory.Functions.splitItemToEmptySlot(itemData, inputValue, typeItem);
            };
            inputAmount.val("");
            modalContainer.removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
            setTimeout(() => {
                modalAction.fadeOut("100");
            }, 500);
        }
    });

    btnDanger.off('click').on('click', function () {
        inputAmount.val("");
        modalContainer.removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
        setTimeout(() => {
            modalAction.fadeOut("100");
        }, 500);
    });

    modalContainer.removeClass("animate__fadeOutUp").addClass("animate__fadeInDown");
    modalAction.fadeIn("100");
};

BZ.Inventory.Functions.StartDragging = (obj, e) => {
    originItem = obj;
    draggingItem = originItem.clone(true).off();
    originItem.addClass("on__dragging");
    draggingItem.addClass("inventory__dragging");

    const parentElement = obj.closest(".inventory, .pkSung__inventory");
    parentElement.append(draggingItem);
    
    // Save the relative position of the item to the mouse cursor
    offsetX = e.pageX - obj.offset().left + obj.outerWidth() / 2;
    offsetY = e.pageY - obj.offset().top + obj.outerHeight() / 2;

    draggingItem.css({
        "pointer-events": 'none',
        "transform": `translate(${e.pageX - offsetX}px, ${e.pageY - offsetY}px)`,
        "transform-origin": "center center",
        "transition": "transform 0.1s"
    });
    draggingItem.show();

    dragging = true;
};

BZ.Inventory.Functions.EndDragging = () => {
    if (originItem && draggingItem) {
        originItem.removeClass("on__dragging");
        draggingItem.remove();

        draggingItem = null;

        BZ.Inventory.Functions.updateInventory();
        BZ.Inventory.Functions.updateFastSlotOut();
        setTimeout(() => {
            BZ.Inventory.Functions.LoadWeaponUI()
        }, 150);
    };
};

BZ.Inventory.Functions.mouseX = (e) => {
    if (e.pageX) {
        return e.pageX;
    } else if (e.clientX) {
        return e.clientX + (document.documentElement.scrollLeft ? document.documentElement.scrollLeft : document.body.scrollLeft);
    } else {
        return null;
    };
};

BZ.Inventory.Functions.mouseY = (e) => {
    if (e.pageY) {
        return e.pageY;
    } else if (e.clientY) {
        return e.clientY + (document.documentElement.scrollTop ? document.documentElement.scrollTop : document.body.scrollTop);
    } else {
        return null;
    };
};

BZ.Inventory.Functions.updateDraggingItemPosition = () => {
    if (dragging) {
        if (draggingItem !== undefined && draggingItem !== null) {
            draggingItem.css('transform', `translate(${(cursorX - offset[0]) / 10}px, ${(cursorY - offset[1]) / 10}px)`);
        }
    }
    requestAnimationFrame(BZ.Inventory.Functions.updateDraggingItemPosition);
};

BZ.Inventory.Functions.updateDraggingItemPosition();

