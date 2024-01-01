let lastClickTime = null;
let countdown = null;

$(function() {
    const $gangNameInput = $('#gangName');
    const $gangLabelInput = $('#gangLabel');
    const $gangAnnounceInput = $('#gangAnnounce');
    const $acceptButton = $('#accept-create');
    const $cancelButton = $('#cancel-create');
    const $gangNameLabel = $('label[for="gangLabel"]');
    const $gangAnnounceLabel = $('label[for="gangAnnounce"]');
    $acceptButton.prop('disabled', true).prop('disabled', true).css({
        'background': 'url("./imgs/greenBtn.png") center center no-repeat',
        'background-size': '100% 100%',
        'color': 'rgba(200, 255, 83, 0.5)',
        'box-shadow': 'none',
        'cursor': 'default',
    });

    $("#gang-request").on("click", function(e) {
        e.preventDefault();
    
        const currentTime = new Date().getTime();
        const twentyFourHours = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
    
        if (lastClickTime && currentTime - lastClickTime < twentyFourHours) {
            let timeLeft = twentyFourHours - (currentTime - lastClickTime);
            const hoursLeft = Math.floor(timeLeft / (60 * 60 * 1000));
            timeLeft -= hoursLeft * 60 * 60 * 1000;
            const minutesLeft = Math.floor(timeLeft / (60 * 1000));
            timeLeft -= minutesLeft * 60 * 1000;
            const secondsLeft = Math.floor(timeLeft / 1000);

            let timeLeftMsg = hoursLeft > 0 ? hoursLeft + " tiếng" : minutesLeft > 0 ? minutesLeft + " phút" : secondsLeft + " giây";
            BZ.Functions.showNotify(`Vui lòng chờ ${timeLeftMsg} để xin vào gang`);
            return;
        };
    
        lastClickTime = currentTime;
    
        const gangName = $(".gang__item--active").attr("gangName");
        const gangLabel = $(".gang__item--active").attr("gangLabel");
        if (gangName) {
            $.post('https://buzzer-evilsGang/requestToGang', JSON.stringify({gangName: gangName}), (retVal) => {
                if (retVal) {
                    $("#gang-request").prop('disabled', true).addClass('disabled').html("đã xin");
                    BZ.Functions.showNotify(`Bạn đã xin vào gang ${gangLabel}`);
                } else {
                    BZ.Functions.showNotify(`Bạn đang trong gang`);
                };
            });
        };
    
        setTimeout(() => {
            $("#gang-request").prop('disabled', false).removeClass('disabled').html("Xin vào");
            lastClickTime = null;
        }, twentyFourHours);
    });    

    $("#gang-create").on("click", function(e) {
        e.preventDefault();
        $gangCreateModal.fadeIn("100").find(".gang__create--modal").removeClass("animate__fadeOutUp").addClass("animate__fadeInDown");
    });
    
    $cancelButton.on("click", function(e) {
        e.preventDefault();
        $gangCreateModal.find(".gang__create--modal").removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
        setTimeout(() => {
            $gangNameInput.val("");
            $gangLabelInput.val("");
            $gangAnnounceInput.val("");
            // Reset labels
            $gangNameLabel.css('color', '').text("Tên gang");
            $gangAnnounceLabel.css('color', '').text("Thông báo gang");
            $acceptButton.prop('disabled', true).prop('disabled', true).css({
                'background': 'url("./imgs/greenBtn.png") center center no-repeat',
                'background-size': '100% 100%',
                'color': 'rgba(200, 255, 83, 0.5)',
                'box-shadow': 'none',
                'cursor': 'default',
            });
            $gangCreateModal.fadeOut("100");
        }, 500);
    });

    $acceptButton.on('click', function() {
        if (!$acceptButton.prop('disabled')) {
            var $modal = $gangCreateModal.find('.gang__create--modal');
            $modal.removeClass('animate__fadeInDown').addClass('animate__bounceOut');
            let status;
            $.post('https://buzzer-evilsGang/createGang', JSON.stringify({gangName: $gangNameInput.val(), gangLabel: $gangLabelInput.val(), slogan: $gangAnnounceInput.val() }), (retVal) => {
                status = retVal;
            });

            $modal.on('animationend', function() {
                // Show the loading wrapper
                $gangLoadingWrapper.fadeIn("100");
    
                var $loaderContent = $("<div>").addClass("gang__loader--content").text("Đang khởi tạo gang...");
                $gangLoadingWrapper.append($loaderContent);

                setTimeout(function() {
                    $gangNameInput.val("");
                    $gangLabelInput.val("");
                    $gangAnnounceInput.val("");
                    // Reset labels
                    $gangNameLabel.css('color', '').text("Tên gang");
                    $gangAnnounceLabel.css('color', '').text("Thông báo gang");
                    $acceptButton.prop('disabled', true).css({
                        'background': 'url("./imgs/greenBtn.png") center center no-repeat',
                        'background-size': '100% 100%',
                        'color': 'rgba(200, 255, 83, 0.5)',
                        'box-shadow': 'none',
                        'cursor': 'default',
                    });
                    $gangCreateModal.fadeOut("100");
    
                    setTimeout(() => {
                        $gangCreateModal.find('.gang__create--modal').removeClass('animate__bounceOut').addClass('animate__fadeInDown');
                    }, 500);
                }, 680);
    
                setTimeout(function() {
                    $loaderContent.remove();
                    $loaderContent= $("<div>").addClass("gang__loader--content animate__animated animate__fadeInUp").text("Thiết lập tên gang...");
                    $gangLoadingWrapper.append($loaderContent);
                }, 2000);
    
                setTimeout(function() {
                    $loaderContent.remove();
                    $loaderContent = $("<div>").addClass("gang__loader--content animate__animated animate__fadeInUp").text("Thiết lập thông báo gang...");
                    $gangLoadingWrapper.append($loaderContent);
                }, 4000);
    
                setTimeout(function() {
                    $loaderContent.remove();
                    $loaderContent = $("<div>").addClass("gang__loader--content animate__animated animate__fadeInUp").text("Đang hoàn tất các thiết lập...");
                    $gangLoadingWrapper.append($loaderContent);
                }, 6000);
    
                setTimeout(function() {
                    $loaderContent.remove();
                    $loaderContent = $("<div>").addClass("gang__loader--content animate__animated animate__fadeInUp").text("Đang thiết lập bước cuối cùng...");
                    $gangLoadingWrapper.append($loaderContent);
                }, 8000);
    
                setTimeout(function() {
                    const boolValue = (status === "true");
                    $gangLoadingWrapper.hide();
                    $gangListWrapper.hide();
                    $gangInfoWrapper.show();
                    if (boolValue) {
                        BZ.Functions.showNotify("Bạn đã tạo gang thành công");
                    } else {
                        BZ.Functions.showNotify(status);
                    };
                }, 12000);
    
                $modal.off('animationend');
            });
        };
    });

    BZ.Functions.createShortName = (name) => {
        return name.split(' ').map(word => word[0].toUpperCase()).join('');
    };    
      
    BZ.Functions.validateInputs = () => {
        const label = $gangLabelInput.val().trim();
        const announce = $gangAnnounceInput.val().trim();
        const labelLength = label.length;
        const announceLength = announce.length;
    
        let isLabelValid = true;
        let isAnnounceValid = true;
    
        if (labelLength == 0) {
            $acceptButton.prop('disabled', true).css({
                'background': 'url("./imgs/greenBtn.png") center center no-repeat',
                'background-size': '100% 100%',
                'color': 'rgba(200, 255, 83, 0.5)',
                'box-shadow': 'none',
                'cursor': 'default',
            });
            $gangNameLabel.css('color', 'red').text("Tên gang không được để trống");
            $gangNameInput.val(""); // Clear short name
            isLabelValid = false;
        } else if (!BZ.Functions.isValidGangName(label)) {
            $acceptButton.prop('disabled', true).css({
                'background': 'url("./imgs/greenBtn.png") center center no-repeat',
                'background-size': '100% 100%',
                'color': 'rgba(200, 255, 83, 0.5)',
                'box-shadow': 'none',
                'cursor': 'default',
            });
    
            // Update the label text based on the input length
            if (labelLength < 5) {
                $gangNameLabel.css('color', 'red').text("Tên gang tối thiểu 5 kí tự");
            } else if (labelLength > 25) {
                $gangNameLabel.css('color', 'red').text("Tên gang tối đa 25 kí tự");
            } else {
                $gangNameLabel.css('color', 'red').text("Tên gang không hợp lệ");
            }
    
            $gangNameInput.val(""); // Clear short name
            isLabelValid = false;
        } else {
            $gangNameLabel.css('color', 'rgb(0, 255, 0)').text("Tên gang hợp lệ");
            $gangNameInput.val(BZ.Functions.createShortName(label));
        }
    
        if (announceLength == 0) {
            // If announcement is empty, disable the button and change announcement label
            $acceptButton.prop('disabled', true).css({
                'background': 'url("./imgs/greenBtn.png") center center no-repeat',
                'background-size': '100% 100%',
                'color': 'rgba(200, 255, 83, 0.5)',
                'box-shadow': 'none',
                'cursor': 'default',
            });
            $gangAnnounceLabel.css('color', 'red').text("Thông báo gang không được để trống");
            isAnnounceValid = false;
        } else {
            $gangAnnounceLabel.css('color', 'rgb(0, 255, 0)').text("Thông báo gang hợp lệ");
        }
    
        if (isLabelValid && isAnnounceValid) {
            // If both name and announcement are valid, enable the button
            $acceptButton.prop('disabled', false).css({
                'background': 'url("./imgs/greenBtnHover.png") center center no-repeat',
                'background-size': '100% 100%',
                'color': '#C8FF53',
                'text-shadow': '0 0 4px #47C20D',
                'box-shadow': 'none',
                'cursor': 'pointer',
            });
        }
    };    
    
    $gangLabelInput.on('input', BZ.Functions.validateInputs);
    $gangAnnounceInput.on('input', BZ.Functions.validateInputs);
    
    BZ.Functions.UpdateGangList = (gangs) => {
        const gangList = $(".gang__list--wrapper");
        gangList.empty();

        let index = 1;
        for (const gang in gangs) {
            const level = gangs[gang].gangLevel;
            const maxMember = BZ.Config.Level[Number(level)]?.MaxMember ?? 0;
            gangList.append(`
                <div class="gang__list--item gang__item--hover animate__animated animate__fadeIn animate__delay-${index}s" gangName="${gangs[gang].gangName}" gangLabel="${gangs[gang].gangLabel}">
                    <div class="gang__list--item-component">
                        <div class="gang__list--item-content gang__list--name">${gangs[gang].gangLabel}</div>
                    </div>
                    <div class="gang__list--item-component">
                        <div class="gang__list--item-content gang__list--level">${level}</div>
                    </div>
                    <div class="gang__list--item-component">
                        <div class="gang__list--item-content gang__list--members"><span class="members__count">${gangs[gang].gangMembers}/</span><span class="members__total">${maxMember}</span></div>
                    </div>
                    <div class="gang__list--item-component">
                        <div class="gang__list--item-content gang__list--bossName">${gangs[gang].bossInfo.name}</div>
                    </div>
                    <div class="gang__list--item-text" style="display: none;">
                        ${gangs[gang].gangText}
                    </div>
                </div>
            `);
            index++;
        };
    };

    BZ.Functions.isValidGangName = (name) => {
        // Allow letters (including Vietnamese), numbers, spaces, underscores, and dashes.
        // Disallow other special characters.
        // Also check that the length is between 5 and 25 characters.
        const regex = /^[A-Za-zÀ-ỹ0-9 _-]{5,25}$/;
        return regex.test(name);
    };

    $(document).on("click", ".gang__list--wrapper .gang__list--item", (e) => {
        $(".gang__list--wrapper .gang__list--item").removeClass("gang__item--active");
        $(e.currentTarget).addClass("gang__item--active");   

        $(".gang__notify--content").text($(e.currentTarget).find(".gang__list--item-text:first").text().trim());
    });
    
});

