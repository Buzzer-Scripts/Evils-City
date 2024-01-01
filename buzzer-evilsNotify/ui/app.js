$(function () {
    const codes = {
        "~r~": "red",
        "~b~": "#378cbf",
        "~g~": "green",
        "~y~": "yellow",
        "~p~": "purple",
        "~c~": "grey",
        "~m~": "#212121",
        "~u~": "black",
        "~o~": "orange",
        "~w~": "white",
    };

    const replaceColors = (str, obj) => {
        let strToReplace = str;
      
        for (let id in obj) {
          strToReplace = strToReplace.replace(new RegExp(id, "g"), obj[id]);
        }
      
        return strToReplace;
    };

    window.addEventListener('message', function (e) {
        let item = e.data;
    
        if (item.action === 'open') {

            for (color in codes) {
                if (item.message.includes(color)) {
                    let objArr = {};
                    objArr[color] = `<span style="color: ${codes[color]};z-index: 99999;">`;
                    objArr["~s~"] = "</span>";
                
                    let newStr = replaceColors(item.message, objArr);
                
                    item.message = newStr;
                }
            }

            var number = Math.floor((Math.random() * 1000) + 1);
            $('.notify__container').append(`
                <div class="notify__wrapper notify__wrapper-${number}">
                    <img src="" alt="" class="notify__icon notify__icon-${number}">
                    <div class="notify__message notify__message-${number}">${item.message}</div>
                </div>
            `);

            if (item.type === 'success') {
                $(`.notify__icon-${number}`).attr("src", "./imgs/successIcon.png");
                $(`.notify__wrapper-${number}`).addClass('success');
            } else if (item.type === 'info') {
                $(`.notify__icon-${number}`).attr("src", "./imgs/infoIcon.png");
                $(`.notify__wrapper-${number}`).addClass('info');
            } else if (item.type === 'error') {
                $(`.notify__icon-${number}`).attr("src", "./imgs/errorIcon.png");
                $(`.notify__wrapper-${number}`).addClass('error');
            } else if (item.type === 'warning') {
                $(`.notify__icon-${number}`).attr("src", "./imgs/warningIcon.png");
                $(`.notify__wrapper-${number}`).addClass('warning');
            };

            anime({
                targets: `.notify__wrapper-${number}`,
                translateX: 20,
                duration: 750,
                easing: 'spring(1, 70, 100, 10)',
            });

            setTimeout(function () {
                anime({
                    targets: `.notify__wrapper-${number}`,
                    translateX: -150,
                    duration: 750,
                    easing: 'spring(1, 80, 100, 0)'
                })
                setTimeout(function () {
                    $(`.notify__wrapper-${number}`).remove();
                }, 750)
            }, item.time);
        };
    });
});