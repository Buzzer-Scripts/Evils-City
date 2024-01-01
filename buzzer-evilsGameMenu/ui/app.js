$(function() {
    toggle(false);

    window.addEventListener('message', function(e) {
        let data = e.data;

        switch (data.action) {
            case 'toggle':
                toggle(data.status)
                break;
        };
    });

    let clickSound = new Audio('./sounds/click.mp3');
    

    $('#bauCua').click(function() {
        clickSound.play();
        $.post(`https://${GetParentResourceName()}/getAllBet`, JSON.stringify({select: 'baucua'}))
    });

    $('#taiXiuMd52').click(function() {
        clickSound.play();
        $.post(`https://${GetParentResourceName()}/getAllBet`, JSON.stringify({select: 'taixiu'}))
    });

    function createLoopSound(file, volume, looptime) {
        let obj = {}

        obj.sound  = new Audio(file); 
        obj.isPlay = false;

        obj.sound.addEventListener('ended', function() {
            if (obj.isPlay) {
                this.currentTime = looptime;
                this.play();
            }
        }, false);

        obj.play = function () {
            if (!obj.isPlay) {
                obj.sound.currentTime = 0;
                obj.sound.volume = volume;
                obj.sound.play();
            }
            obj.isPlay = true;
        }
        obj.stop = function () {
            obj.isPlay = false;
            obj.sound.pause();
            obj.sound.currentTime = 0;
            obj.sound.volume = volume;
        }
        return obj;
    };

    function toggle(bool) {
        let backgroundMusic = createLoopSound('./sounds/backgroundMusic.mp3', 0.01, 0);

        if (bool) {
            backgroundMusic.play();
            $('body').fadeIn(100)
        } else {
            backgroundMusic.stop();
            $('body').fadeOut(100)
        };
    };
})