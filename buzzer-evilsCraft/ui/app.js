const craftItems = [
    {
        "name": 'bread',
        "label": 'Bánh Mì',
        "category": 'food',
        "lvl": 2,       
        "money": 1000,
        // "jobs": {},        
        // "grades": {},
        "desc": 'Thơm ngon đặc ruột',              
        "successrate": 100,
        "exp": 5,     
        "time": 10000,
        "recipes": {
            "pumpkin": 50,
            "steel": 10,
        } 
    },
    {
        "name": 'water',
        "label": 'nước',
        "category": 'food',
        "lvl": 1,       
        "money": 1000,
        // jobs: {},        
        // grades: {},
        "desc": 'Thơm ngon đặc ruột',          
        "successrate": 100,
        "exp": 5,     
        "time": 10000, 
        "recipes": {
            "pumpkin": 50,
            "steel": 10,
        }
    },
];

let startPercentage = 0;
let targetPercentage = 0;
let animationInProgress = false;
let currentItem = null;
let selectedItem = null;

$(function() {
    // craftItemList(craftItems);
    $(window).on("message", function(e) {
        var item = e.data;
        if (item.open) {
            $("body").fadeIn("100");
            $('.user__name').text(item.name);
            $('#user-ecoin').text(MoneyFormat(item.ecoin));
            $('#user-cash').text(MoneyFormat(item.cash));
            $('.avatar__user').attr('src', item.avatar);
            craftItemList(item.recipes);
        } else {
            $("body").fadeOut("100");
        }
    });

    $("#craftItemInput").on("input", function() {
        // Get the current value of the input box
        let searchVal = removeAccents($(this).val().toLowerCase());
      
        $(".craft__item").hide();
      
        $(".craft__item").each(function() {
          let itemName = removeAccents($(this).find(".craft__item--name").text().toLowerCase());
          if(itemName.indexOf(searchVal) !== -1) {
            $(this).show();
          }
        });
    });      

    $(document).keypress(function(e) {
        // When the enter key is pressed
        if(e.which == 13) {
            // Check if selectedItem is not null
            if (selectedItem) {
                // Start the progress bar
                $.post('https://buzzer-evilCraft/craft', JSON.stringify({ item: selectedItem }), (retVal) => {
                    if (retVal) {
                        $(".craft__item--progressbarContent").text("Đang chế tạo");  // Update the text
                        setTargetProgress(100, selectedItem.time, false, () => {
                            // Callback when crafting is done
                            console.log(`${selectedItem.name} has been crafted!`);
                            $(".craft__item--progressbarContent").text("Chế tạo");  // Reset the text
                        });
                    }
                });
    
            }
        }
    });    

    // <img src="https://cfx-nui-inventory/html/build/assets/items/${craftItem.name}.png" alt="" onerror="this.src=\'imgs/no-pictures.png\'" alt="" class="product__preview">
    function craftItemList(data) {
        $(".craft__list").empty("");
        for (let i = 0; i < data.length; i++) {
            let craftItem = data[i];
            let itemElement = `
            <div class="craft__item craft__item--select--${i}" data-items="${craftItem.name}">
                <div class="craft__item--header">
                    <div class="craft__item--name">${craftItem.label}</div>
                    <div class="craft__item--weight-info">
                        <div class="weight__count"><span>0.8</span> kg</div>
                        <img src="./imgs/bagIcon.png" alt="" class="weight__icon">
                    </div>
                </div>
                <div class="craft__item--preview">
                    <img src="https://cfx-nui-inventory/html/build/assets/items/${craftItem.name}.png" alt="" onerror="this.src=\'imgs/no-pictures.png\'" alt="" class="product__preview">
                </div>
                <div class="craft__item--btn" data-view='${JSON.stringify(craftItem)}'>thông tin</div>
            </div>
            `;
            $(".craft__list").append(itemElement);
    
            $(`.craft__item--select--${i} .craft__item--btn`).on("click", function() {
                const itemInfo = JSON.parse($(this).attr('data-view'));
                console.log(itemInfo);  // Add this line
                updateCraftInfo(itemInfo);
                selectedItem = itemInfo;  // Save the selected item
                $.post('https://buzzer-evilCraft/checkitem', JSON.stringify({ item: itemInfo }));
                
            });    
            
        };
        currentItem = data;
    };
        
    function updateCraftInfo(data) {
        $(".craft__item--info-preview").find(".craft__item--info-img").attr("src", `https://cfx-nui-inventory/html/build/assets/items/${data.name}.png`);
        $(".craft__item--info-name").html(data.label);
        $(".craft__item--info-description").find("span").html(data.desc);
        let timeFormatted = msToTime(data.time);
        $("#time-remains").html(timeFormatted);
        $(".craft__item--info--priceNeed--value").html(MoneyFormat(data.money));
    
        // Clear old ingredients
        $(".craft__item--info-ingredientList").empty();
        $(".craft__item--info-ingredientAmount").empty();
    
        // Add new ingredients
        let recipes = data.recipes;
        let count = 1;
        for (let ingredient in recipes) {
            if (recipes.hasOwnProperty(ingredient)) {
                // Update ingredient name
                let ingredientElement = `
                <div class="craft__item--info-ingredientItem">
                    <div class="craft__item--info-ingredientBadge">${count}</div>
                    <div class="craft__item--info--name">${ingredient}</div>
                    <div class="craft__item--info-show">
                        <img src="https://cfx-nui-inventory/html/build/assets/items/${ingredient}.png" alt="">
                    </div>
                </div>`;
                $("#ingredientList").append(ingredientElement);
    
                // let hasEnough = >= recipes[ingredient];
                let amountElement = `
                <div class="amountWrapper">
                    <div class="craft__item--info-ingredientAmount"><span>${recipes.amount}</span>/${recipes[ingredient]}</div>
                </div>`;
                $("#amountList").append(amountElement);
                count++;
            }
        }
    };
    
    function updateProgressTextPosition() {
        const progressText = $(".progress__text--anim");
        const progressArrow = $(".arrow");
        const progressItems = $(".progress__value");
        let lastFilledItem = null;

        progressItems.each(function () {
            if (parseFloat($(this).attr("fill-opacity")) === 1) {
                lastFilledItem = this;
            }
        });
        
        if (lastFilledItem) {
            const rect = lastFilledItem.getBoundingClientRect();
            const parentRect = lastFilledItem.parentElement.getBoundingClientRect();
            const leftPos = rect.left - parentRect.left + rect.width / 2;
            progressText.css("left", `${leftPos + 7.3}px`);
            progressArrow.css("left", `${leftPos + 7.3}px`); // Update arrow position
        } else {
            progressText.css("left", "1.71vw");
            progressArrow.css("left", "1.71vw"); // Update arrow position
        }
    }
    
    function setProgress(percentage, instant) {
        const progressItems = $(".progress__value");
        const progressText = $(".progress__text--anim");
        const totalItems = progressItems.length;
        const itemsToFill = Math.round((percentage / 100) * totalItems);
    
        progressItems.each(function(index) {
            if (index < itemsToFill) {
                $(this).attr("fill-opacity", "1");
            } else {
                $(this).attr("fill-opacity", "0.24");
            }
        });
    
        progressText.text(`${percentage.toFixed(0)}%`);
        updateProgressTextPosition();
    }
    
    function animateProgressWithDuration(duration, startTime, callback, instant) {
        const currentTime = new Date().getTime();
        const elapsedTime = currentTime - startTime;
        const newPercentage = instant ? 100 : (elapsedTime / duration) * 100;
        if ((newPercentage >= targetPercentage || instant) && animationInProgress) {
            setProgress(targetPercentage, instant);
            animationInProgress = false;
            if (callback) {
                callback();
            }
            return;
        }
        
        if (newPercentage <= 100) {
            startPercentage = newPercentage;
            setProgress(newPercentage);
            requestAnimationFrame(() => animateProgressWithDuration(duration, startTime, callback, instant));
        }
    };
    
    function setTargetProgress(percentage, duration, instant, callback) {
        targetPercentage = percentage;
        if (!animationInProgress) {
            animationInProgress = true;
            const startTime = new Date().getTime();
            requestAnimationFrame(() => animateProgressWithDuration(duration || 0, startTime, callback, instant));
        } else {
            animationInProgress = false;
        }
    };
    
    function MoneyFormat(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$ " + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    };

    function msToTime(duration) {
        let seconds = parseInt((duration / 1000) % 60),
            minutes = parseInt((duration / (1000 * 60)) % 60);
    
        minutes = (minutes < 10) ? "0" + minutes : minutes;
        seconds = (seconds < 10) ? "0" + seconds : seconds;
    
        return minutes + ":" + seconds + "s";
    };
    
    function removeAccents(str) {
        var accents = 'àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ';
        var accentsOut = 'aaaaaaaaaaaaaaaaaeeeeeeeeeeiiiiioooooooooooooooooouuuuuuuuuuuyyyyyd';
        str = str.split('');
        var strLen = str.length;
        var i, x;
        for (i = 0; i < strLen; i++) {
          if ((x = accents.indexOf(str[i])) != -1) {
            str[i] = accentsOut[x];
          }
        }
        return str.join('');
    };

    $("body").on("keyup", function (event) {
        if (event.which == 27) {
            $.post('https://buzzer-evilCraft/close', JSON.stringify({}), (retVal) => {
                if (retVal) {
                    $("body").fadeOut("100");
                }
            });
        };
    });

    // Gọi hàm updateProgressTextPosition khi trang tải xong
    $(document).ready(updateProgressTextPosition);

    // Gọi hàm updateProgressTextPosition khi thay đổi kích thước cửa sổ
    $(window).resize(updateProgressTextPosition);
});