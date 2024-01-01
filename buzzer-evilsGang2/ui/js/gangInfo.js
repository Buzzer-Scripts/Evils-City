const gangLevels = [
    {
        flagSrc: './imgs/gangBadge/level1.png',
        info: 'gang cấp 1',
    },
    {
        flagSrc: './imgs/gangBadge/level2.png',
        info: 'gang cấp 2',
    },
    {
        flagSrc: './imgs/gangBadge/level3.png',
        info: 'gang cấp 3',
    },
    {
        flagSrc: './imgs/gangBadge/level4.png',
        info: 'gang cấp 4',
    },
    {
        flagSrc: './imgs/gangBadge/level5.png',
        info: 'gang cấp 5',
    },
    {
        flagSrc: './imgs/gangBadge/level6.png',
        info: 'gang cấp 6',
    },
    {
        flagSrc: './imgs/gangBadge/level7.png',
        info: 'gang cấp 7',
    },
];

$(function () {
    const $gangUpgradeBtn = $('.gang__upgrade--btn');
    const $gangCloseUpgrade = $('#close-upgrade');
    const $gangAwardBtn = $('#gift-award');
    const $gangCloseAward = $('#close-award');
    const $gangUpgradeWrapper = $(".gang__upgrade--wrapper");
    const $gangAwardWrapper = $(".gang__award--wrapper");
    const $gangUpgradeNavbar = $(".gang__upgrade--navbar");
    const $gangKickMemberBtn = $("#kick-member");
    const $gangExistBtn = $("#gang-exist");
    const $editField = $('#editField');
    const $editName = $("#edit-name");
    const $editAnnounce = $("#edit-announce");
    const $acceptEdit = $('#accept-edit');
    const $cancelEdit = $('#cancel-edit');
    const $inviteRequestBtn = $('#gang-request-list');
    const $gangCloseInvite = $('#close-invite');
    const $gangManageBtn = $("#gang-manage");
    const $closeManage = $("#close-manage");
    let player;
    var isAnimating = false;

    $gangUpgradeBtn.on('click', function (e) {
        e.preventDefault();
        $gangUpgradeWrapper.css("animation", "fadeInScale 0.5s forwards");
        $gangUpgradeNavbar.css("animation", "fadeInScale 0.5s forwards");
        $gangUpgradeWrapper.off('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend');

        $gangUpgradeContainer.fadeIn("100");

        const index = 1;
        $(".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily").empty();
        for (let i = 0; i < 4; i++) {
            const reward = BZ.Config.Level[index].DailyReward[i];
            $(".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily").append(`
                <div class="gang__upgrade--award-item">
                    <img src="https://cfx-nui-inventory/html/build/assets/items/${reward.name}.png" alt="">
                </div>
            `)
        }

        let requiredUpgradeItem = "";
        for (const key in BZ.Config.Level[index].UpgradeItem) {
            const item = BZ.Config.Level[index].UpgradeItem[key];
            requiredUpgradeItem += `${item.amount} ${item.label.toLowerCase()}, `
        }
        $(".gang__upgrade--bottom-content").text(`Cần ${requiredUpgradeItem.slice(0, -2) + ''} để nâng cấp lên level này`)
    });

    $gangCloseUpgrade.on('click', function (e) {
        e.preventDefault();
        $gangUpgradeWrapper.css("animation", "fadeOutScale 0.5s forwards");
        $gangUpgradeNavbar.css("animation", "fadeOutScale 0.5s forwards");
        $gangUpgradeWrapper.one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function () {
            $gangUpgradeContainer.fadeOut("50");
        });
        $('.gang__upgrade--navbar-item').removeClass('active');
        $('#firstOpen').addClass('active');

        setTimeout(() => {
            $('.gang__upgrade--flag').attr('src', './imgs/gangBadge/level1.png');
            $('.gang__upgrade--info').text('gang cấp 1');
        }, 500);
    });

    $('.gang__upgrade--navbar-item').on('click', function () {
        $('.gang__upgrade--navbar-item.active').removeClass('active');
        $(this).addClass('active');

        const index = $(this).index();

        var newImgSrc = gangLevels[index].flagSrc;
        var $flag = $('.gang__upgrade--flag');

        $flag.css('opacity', '0');

        $("<img/>").on('load', function () {
            $flag.attr('src', newImgSrc);
            $flag.animate({ opacity: '1' }, 300);
        }).attr('src', newImgSrc);

        index++;
        $('.gang__upgrade--info').text(gangLevels[index].info);

        $(".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily").empty();
        for (let i = 0; i < 4; i++) {
            const reward = BZ.Config.Level[index].DailyReward[i]
            $(".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily").append(`
                <div class="gang__upgrade--award-item">
                    <img src="https://cfx-nui-inventory/html/build/assets/items/${reward.name}.png" alt="">
                </div>
            `)
        }
    });

    $gangAwardBtn.on('click', function (e) {
        e.preventDefault();
        $gangAwardWrapper.css("animation", "fadeInScale 0.5s forwards");
        $gangAwardWrapper.off('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend');

        $gangAwardDaily.fadeIn("100");
    });

    $gangCloseAward.on('click', function (e) {
        e.preventDefault();
        $gangAwardWrapper.css("animation", "fadeOutScale 0.5s forwards");
        $gangAwardWrapper.css("animation", "fadeOutScale 0.5s forwards");
        $gangAwardWrapper.one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function () {
            $gangAwardDaily.fadeOut("50");
        });
    });

    $(document).on("contextmenu", ".gang__info--item", (e) => {
        e.preventDefault();
        playerIdentifier = $(e.currentTarget).attr("identifier");
        player = {}
        player.identifier = playerIdentifier;
        if (BZ.PlayerData.identifier === playerIdentifier) {
            return
        }
        player.name = $(e.currentTarget).find(".gang__info--item-name:first").text().trim();
        $(".kicked-player-name").text(player.name);
        var newTop = $(e.currentTarget).offset().top + $(e.currentTarget).height() - 16;
        var newRight = $(window).width() - ($(e.currentTarget).offset().left + $(e.currentTarget).width()) - 228.5;
        $teamAction.css({
            'top': newTop + 'px',
            'right': newRight + 'px',
            'animation': 'none',
            'display': 'none'
        });

        requestAnimationFrame(function () {
            $teamAction.css('animation', 'slideIn 0.5s forwards').show();
        });
    });

    $(document).on('click', function (e) {
        if (!$(e.target).closest('.gang__team--action').length) {
            $teamAction.css({
                'animation': 'slideOut 0.5s forwards'
            });

            setTimeout(function () {
                $teamAction.hide().css('animation', '');
            }, 500);
        };
    });

    $(".gang__award--daily-btn").on('click', function (e) {
        $.post('https://buzzer-evilsGang/receiveDailyReward', {}, (retVal) => {
            if (retVal) {
                $(".gift__notify").hide();
                $(".gang__award--daily-btn").text("Đã nhận").addClass("dis");
                BZ.Functions.showNotify(`Bạn đã nhận quà hằng ngày`);
            };
        });
    });

    $gangKickMemberBtn.on('click', function (e) {
        e.preventDefault();
        BZ.Functions.openRequest(`bạn có chắc muốn mời người chơi <span>hwan</span> ra khỏi gang?`, `Trong vòng 24h, bạn không thể xét duyệt <span>hwan</span> vào gang`, [
            {
                type: "btn__danger",
                content: "hủy"
            },
            {
                type: "btn__success",
                content: "kick",
                callback: function () {
                    $.post('https://buzzer-evilsGang/kickFromGang', JSON.stringify({ indentifier: playerIdentifier }), (retVal) => {
                        if (retVal) {
                            BZ.Functions.updateGangDetail(retVal);
                            BZ.Functions.showNotify(`Bạn đã kick ${player.name}`);
                        };
                    });
                }
            }
        ]);
    });

    $gangExistBtn.on('click', function (e) {
        e.preventDefault();
        BZ.Functions.openRequest(`bạn có chắc muốn <span>thoát</span> khỏi gang?`, `Trong vòng 24h, bạn không thể xin vào lại gang`, [
            {
                type: "btn__danger",
                content: "hủy"
            },
            {
                type: "btn__success",
                content: "thoát gang",
                callback: function () {

                }
            }
        ]);
    });

    $editName.on('click', function (e) {
        e.preventDefault();
        $editFieldContainer.fadeIn("100").find(".gang__edit--wrapper").removeClass("animate__fadeOutUp animate__fadeOutDown").addClass("animate__fadeInLeft");
        $editField.attr("data-edit-type", "name");
        $editField.val($(".gang__info--name").text().trim());
        $editField.on("focus", function () {});
    });

    $editAnnounce.on('click', function (e) {
        e.preventDefault();
        $editFieldContainer.fadeIn("100").find(".gang__edit--wrapper").removeClass("animate__fadeOutUp animate__fadeOutDown").addClass("animate__fadeInLeft");
        $editField.attr("data-edit-type", "announce");
        $editField.val($(".gang__showNotify--body").text().trim());
        $editField.on("focus", function () {});
    });

    $cancelEdit.on('click', function (e) {
        e.preventDefault();
        let editType = $editField.attr("data-edit-type");

        if (editType === "name") {
            $editFieldContainer.find(".gang__edit--wrapper").removeClass("animate__fadeInLeft").addClass("animate__fadeOutUp");
        } else {
            $editFieldContainer.find(".gang__edit--wrapper").removeClass("animate__fadeInLeft").addClass("animate__fadeOutDown");
        };

        setTimeout(() => {
            $editFieldContainer.fadeOut("100");
        }, 200);
    });

    $acceptEdit.on('click', function (e) {
        e.preventDefault();
        let editType = $editField.attr("data-edit-type");
        let updateMessage = editType === "name" ? "Đang cập nhật tên gang..." : "Đang cập nhật thông báo gang...";

        if (editType === "name") {
            $.post('https://buzzer-evilsGang/renameGang', JSON.stringify({ newGangName: $editField.val() }), (retVal) => {
                BZ.Functions.updateGangDetail(retVal);
            });
        } else if (editType === "announce") {
            $.post('https://buzzer-evilsGang/editSlogan', JSON.stringify({ newSlogan: $editField.val() }), (retVal) => {
                BZ.Functions.updateGangDetail(retVal);
            });
        }

        var $editFieldWrapper = $editFieldContainer.find(".gang__edit--wrapper");
        $editFieldWrapper.removeClass("animate__fadeInLeft");

        var $loaderContent;
        $('.gang__loader--content').remove();

        BZ.Functions.showLoadingMessage = (message, delay) => {
            setTimeout(function () {
                if ($loaderContent) {
                    $loaderContent.remove();
                };
                $loaderContent = $("<div>").addClass("gang__loader--content animate__animated animate__fadeInUp").text(message);
                $gangLoadingWrapper.append($loaderContent);
            }, delay);
        };

        $gangLoadingWrapper.fadeIn("100");
        BZ.Functions.showLoadingMessage("Đang tải dữ liệu...", 0);
        BZ.Functions.showLoadingMessage(updateMessage, 2000);
        BZ.Functions.showLoadingMessage("Cập nhật thành công!", 4000);

        setTimeout(() => {
            $gangLoadingWrapper.fadeOut("100", function () {
                if (editType === "name") {
                    $editFieldWrapper.addClass("animate__fadeOutUp");
                } else if (editType === "announce") {
                    $editFieldWrapper.addClass("animate__fadeOutDown");
                };
            });
        }, 6000);

        $editFieldWrapper.on('animationend', function () {
            $editFieldContainer.fadeOut("100");
            $editFieldWrapper.off('animationend');
        });
    });

    $inviteRequestBtn.on('click', function (e) {
        e.preventDefault();
        $gangInviteContainer.fadeIn("100").find(".gang__invite--wrapper").removeClass("animate__zoomOut").addClass("animate__zoomIn");
        $.post('https://buzzer-evilsGang/requestList', {}, (list) => {
            console.log(list);
            $(".gang__invite--list").empty();
            for (const identifier in list) {
                if (Object.hasOwnProperty.call(list, identifier)) {
                    const p = list[identifier];
                    $(".gang__invite--list").append(`
                        <div class="gang__invite--item" identifier="${identifier}">
                            <div class="gang__invite--item-eles">
                                <div class="gang__invite--item-content gang__invite--item-name">${p.name}</div>
                            </div>
                            <div class="gang__invite--item-eles">
                                <div class="gang__invite--item-content gang__invite--item-status ${p.isOnline ? 'online' : 'offline'}">${p.isOnline ? 'online' : 'offline'}</div>
                            </div>
                            <div class="gang__invite--item-eles">
                                <div class="gang__invite--item-btn" id="accept-invite">duyệt</div>
                                <div class="gang__invite--item-btn" id="cancel-invite">từ chối</div>
                            </div>
                        </div>
                    `)
                }
            }
        });
    });

    BZ.Functions.animateCSS = (element, speed, animationName, callback) => {
        const $node = $(element);
        $node.addClass('animated ' + animationName + ' ' + speed);
        
        BZ.Functions.handleAnimationEnd = () => {
            $node.removeClass('animated ' + animationName + ' ' + speed);
            $node.off('animationend', BZ.Functions.handleAnimationEnd);
            
            if (typeof callback === 'function') callback();
        };
        
        $node.on('animationend', BZ.Functions.handleAnimationEnd);
    };        

    $(".manage__btn").on('click', function() {
        if (!$(this).hasClass('active-manage') && !isAnimating) {
            isAnimating = true;
            $(this).addClass('active-manage');
            $(".diary__btn").removeClass('active-diary');
            BZ.Functions.animateCSS('#diary-form', 'animate__faster', 'animate__zoomOut', function() {
                $("#diary-form").hide();
                $("#manage-form").show();
                BZ.Functions.animateCSS('#manage-form', 'animate__faster', 'animate__zoomIn', function() {
                    isAnimating = false;
                });
            });
        };
    });
    
    $(".diary__btn").on('click', function() {
        if (!$(this).hasClass('active-diary') && !isAnimating) {
            isAnimating = true;
            $(this).addClass('active-diary');
            $(".manage__btn").removeClass('active-manage');
            BZ.Functions.animateCSS('#manage-form', 'animate__faster', 'animate__zoomOut', function() {
                $("#manage-form").hide();
                $("#diary-form").show();
                BZ.Functions.animateCSS('#diary-form', 'animate__faster', 'animate__zoomIn', function() {
                    isAnimating = false;
                });
            });
        };
    });       

    $('.gang__manage--roleList-wrapper').on('scroll', function() {
        $('.gang__manage--actionList-wrapper').scrollTop($(this).scrollTop());
    });

    $('.gang__manage--actionList-wrapper').on('scroll', function() {
        $('.gang__manage--roleList-wrapper').scrollTop($(this).scrollTop());
    });


    $gangCloseInvite.on('click', function (e) {
        e.preventDefault();
        $gangInviteContainer.find(".gang__invite--wrapper").removeClass("animate__zoomIn").addClass("animate__zoomOut");
        setTimeout(() => {
            $gangInviteContainer.fadeOut("100");
        }, 200);
    });

    $gangManageBtn.on('click', function (e) {
        e.preventDefault();
        $gangManageContainer.fadeIn("100")
            .find(".gang__manage--wrapper")
            .removeClass("animate__zoomOut")
            .addClass("animate__zoomIn");
    
        BZ.Functions.resetTabs();
    });
        
    $closeManage.on('click', function (e) {
        e.preventDefault();
        $gangManageContainer
            .find(".gang__manage--wrapper")
            .removeClass("animate__zoomIn")
            .addClass("animate__zoomOut");
    
        setTimeout(() => $gangManageContainer.fadeOut("100"), 50);
    });

    BZ.Functions.resetTabs = () => {
        if (!$(".manage__btn").hasClass('active-manage')) {
            $(".diary__btn").removeClass('active-diary');
            $(".manage__btn").addClass('active-manage');
            $("#manage-form").show();
            $("#diary-form").hide();
        };
    };

    BZ.Functions.updateGangDetail = (gang) => {
        console.log(gang);
        $(".gang__info--name").text(gang.gangLabel);
        $("#gang-info-bossName").text(gang.bossInfo.name);
        $("#gang-info-managerName").text(gang.bossInfo.name);
        $("#gang-info-level").text(gang.gangLevel);
        $(".current__gang--members").text(gang.gangMembers);
        $(".gang__showNotify--body").text(gang.gangText);
        const numsOnline = gang.members.filter((mem) => mem.isOnline === true).length;
        $("#gang-info-nums-online").text(numsOnline);
        $("#gang-info-nums-offline").text(gang.members.length - numsOnline);
        const gangList = $(".gang__info--list");
        gangList.empty();
        
        const level = gang.gangLevel;
        $(".gang__info--badge-level").attr("src", `./imgs/gangBadge/level${level}.png`)
        const maxMember = BZ.Config.Level[Number(level)]?.MaxMember ?? 0;
        $(".total__gang--members").text(maxMember);
        const members = gang.members;
        for (const mem of members) {
            gangList.append(`
                <div class="gang__info--item gang__item--hover" identifier="${mem.identifier}">
                    <div class="gang__info--item-component">
                        <div class="gang__info--item-content gang__info--item-name">${mem.name}</div>
                    </div>
                    <div class="gang__info--item-component">
                        <div class="gang__info--item-content gang__info--item-status ${mem.isOnline ? 'online' : 'offline'}">${mem.isOnline ? 'online' : 'offline'}</div>
                    </div>
                    <div class="gang__info--item-component">
                        <div class="gang__info--item-content gang__info--item-role">${gang.gangGrade[mem.grade].label}</div>
                    </div>
                    <div class="gang__info--item-component">
                        <img src="./imgs/gangBadge/bossBadge.png" alt="" class="gang__info--badge">
                    </div>
                </div>
            `);
        };

        $(".gang__info--action").css({
           "justify-content": "flex-end",
        });

        $gangExistBtn.css({
            "width": "9.25vw",
        });

        if (BZ.PlayerData.grade >= 4) {
            $gangManageBtn.removeClass("hide");
            $inviteRequestBtn.removeClass("hide");
            $editName.removeClass("hide");
            $editAnnounce.removeClass("hide");
            
            $(".gang__info--action").css({
                "justify-content": "center",
            });
        
            $gangExistBtn.css({
                "width": "41%",
            });
        };

        if (BZ.PlayerData.identifier === gang.bossInfo.identifier) {
            $gangExistBtn.hide();
        };

        BZ.Functions.updateDailyReward(level);

    };

    BZ.Functions.updateDailyReward = (level) => {
        $(".gang__award--daily-warpper").empty();
        for (const i in BZ.Config.Level[level].DailyReward) {
            if (Object.hasOwnProperty.call(BZ.Config.Level[level].DailyReward, i)) {
                const reward = BZ.Config.Level[level].DailyReward[i];
                $(".gang__award--daily-warpper").append(`
                    <div class="gang__award--daily-item">
                        <img src="https://cfx-nui-inventory/html/build/assets/items/${reward.name}.png" alt="">
                    </div>
                `);
            };
        };
    };

});