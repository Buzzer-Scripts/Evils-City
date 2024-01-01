$(function() {
    BZ.Functions.showNotify = (title) => {
        let messageSound = BZ.Functions.createSound("../sounds/notify.mp3", 0.4);

        var number = Math.floor((Math.random() * 1000) + 1);
        $(".gang__notify--popup").append(`
            <div class="notify__wrapper notify__wrapper-${number}">
                <div class="notify__message notify__message-${number}">${title}</div>
            </div>
        `);
        messageSound.play();
        anime({
            targets: `.notify__wrapper-${number}`,
            translateX: -16,
            duration: 750,
            easing: 'spring(1, 70, 100, 10)',
        });
    
        setTimeout(function () {
            anime({
                targets: `.notify__wrapper-${number}`,
                translateX: 250,
                duration: 750,
                easing: 'spring(1, 80, 100, 0)'
            })
            setTimeout(function () {
                $(`.notify__wrapper-${number}`).remove();
            }, 750)
        }, 4000);
    };

    BZ.Functions.createSound = (file, volume) => {
        let obj = {};

        obj.sound  = new Audio(file); 
        obj.sound.volume = volume;
        obj.play = function () {
            obj.sound.currentTime = 0;
            obj.sound.volume = volume;
            obj.sound.play();
        };
        obj.stop = function () {
            obj.sound.pause();
            obj.sound.currentTime = 0;
            obj.sound.volume = volume;
        };
        return obj;
    };
});