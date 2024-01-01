let BZ = {};
BZ.Functions = {};

$(function() {
    window.addEventListener("message", function (e) {
        let item = e.data;
        switch (item.event) {
            case "toggle":
                $("body").fadeIn("100");
                if (item.data === "list") {
                    BZ.Functions.UpdateGangList(item.gangs);
                    if (item.myGang?.gangName === "") {
                        $("#gang-create").show();
                    } else {
                        $("#gang-create").hide();
                    }
                    $gangListWrapper.fadeIn("100");
                } else if (item.data === "detail") {
                    BZ.PlayerData = item.playerData;
                    $gangInfoWrapper.show();
                    BZ.Functions.updateGangDetail(item.gang);
                };
                break;
            case "dailyReward":
                const isReceived = item.isReceived;
                if (isReceived) {
                    $(".gift__notify").hide();
                    $(".gang__award--daily-btn").text("Đã nhận").addClass("dis");
                } else {
                    $(".gift__notify").show();
                    $(".gang__award--daily-btn").text("Nhận quà").removeClass("dis");
                }
                break;
            case "init-config":
                BZ.Config = item.config;
                $(".gang__action--price").text(BZ.Config.CreateGangPrice);
                break;
            case "show-notify":
                BZ.Functions.showNotify(item.msg ?? "");
                break;
        }
    });

    $("body").on("keyup", function (event) {
        if (event.which == 27) {
            $gangListWrapper.hide();
            $gangInfoWrapper.hide();
            $("body").fadeOut("100");
            $.post('https://buzzer-evilsGang/close', {});
        };
    });
    
});
