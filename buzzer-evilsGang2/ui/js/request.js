$(function() {
    BZ.Functions.openRequest = (title, message, buttonCallback) => {
        title = title || "Thông báo";
        message = message || "123";
        buttonCallback = buttonCallback || [];

        $gangRequestContainer.find("h3").html(title);
        $gangRequestContainer.find(".gang__request--content").html(message);

        let buttonDiv = $gangRequestContainer.find(".gang__request--btnAction");
        buttonDiv.empty();

        for (let i = 0; i < buttonCallback.length; i++) {
            
            let button = $('<button class="gang__request--btn"></button>');
            button.addClass(buttonCallback[i].type || "");
            button.html(buttonCallback[i].content || "123");

            button.click(() => {
                if (button.hasClass("btn__success")) {
                    $gangRequestContainer.find(".gang__request--wrapper").removeClass("animate__fadeInDown").addClass("animate__zoomOut");
                    $gangRequestContainer.fadeOut("100");
                    if (buttonCallback[i].callback) {
                        buttonCallback[i].callback();
                    }
                } else {
                    $gangRequestContainer.find(".gang__request--wrapper").removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
                    setTimeout(() => {
                        $gangRequestContainer.fadeOut("100");
                        if (buttonCallback[i].callback) {
                            buttonCallback[i].callback();
                        }
                    }, 500);
                }
            });
            buttonDiv.append(button);
        };

        $gangRequestContainer.find(".gang__request--wrapper").removeClass("animate__fadeOutUp animate__zoomOut").addClass("animate__fadeInDown");
        $gangRequestContainer.fadeIn("100");
    };
});