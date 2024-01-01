let requestMenu;

$(function() {

    window.addEventListener('message', function(e) {
        let data = e.data;

        switch (data.action) {
            case 'open':
                toggleUI(true)
                requestMenu(data.title , data.message, [
                    { 
                        type : "btn__danger",
                        callback : function () {
                            $.post('https://buzzer-evilsRequest/action', JSON.stringify({
                                action: 'CancelEvent'
                            }));
                        }
                    },
                    {
                        type : "btn__success",
                        callback : function () {
                            $.post('https://buzzer-evilsRequest/action', JSON.stringify({
                                action: 'AcceptEvent'
                            }));
                        }
                    },
                ]);
                break;
            case 'close':
                toggleUI(false)
                break;
        }
    });

    function requestMenu(title, message, buttonCallback) {
        title = title || "Yêu Cầu";
        message = message || "123";
        buttonCallback = buttonCallback || [];
    
        $("#modal-request").find("h3").html(title);
        $("#modal-request").find(".modal__action--desc").html(message);
    
        let buttonDiv = $("#modal-request").find(".modal__btn--wrapper");
        buttonDiv.empty();
    
        for (let i = 0; i < buttonCallback.length; i++) {
            
            let button = $("<button></button>")
            button.addClass(buttonCallback[i].type || "");
    
            button.click(() => {
                if (button.hasClass("btn__success")) {
                    $("#modal-request").fadeOut("100");
                    if (buttonCallback[i].callback) {
                        buttonCallback[i].callback();
                    }
                } else {
                    $("#modal-request").find(".modal__action--container").removeClass("animate__fadeInDown").addClass("animate__fadeOutUp");
                    setTimeout(() => {
                        $("#modal-request").fadeOut("100");
                        if (buttonCallback[i].callback) {
                            buttonCallback[i].callback();
                        }
                    }, 500);
                }
            });
            buttonDiv.append(button);
        };
    
        $("#modal-request").find(".modal__action--container").removeClass("animate__fadeOutUp").addClass("animate__fadeInDown");
        $("#modal-request").fadeIn("100");
    };

    function toggleUI(bool) {
        if (bool) {
            $("body").fadeIn(100);
        } else {
            $("body").fadeOut(100);
        }
    };

});