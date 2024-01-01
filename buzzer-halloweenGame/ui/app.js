$(function() {
    $('.time__wrapper').hide();
    $('.scoreBoard__container').hide();
    $('.scorBoard__list').empty();
    
    window.addEventListener('message', function(e) {
        let data = e.data;

        switch (data.action) {
            case 'onStartTime':
                if (data.status) {
                    $('.time__wrapper').fadeIn("150");
                    playSoundWithVolume('startTime', 1.0)
                } else {
                    $('.time__wrapper').fadeOut("150");
                }
                break;
            case 'onShowBoard':
                if (data.status) {
                    $('.scoreBoard__container').fadeIn("150");
                } else {
                    $('.scoreBoard__container').fadeOut("150");
                }
                break;
            case 'updateTime':
                $('.updateTime').text(data.time);
                break;
            case 'updateScoreboard':
                updateScoreboard(data.score);
                break;
            case 'pickup':
                playSoundWithVolume('pickup', 0.5)
                break;
        };
    });

    function playSoundWithVolume(soundName, volume) {
        var audio = new Audio(`sound/${soundName}.ogg`);
        audio.volume = volume;
        audio.play();
    };

    function updateScoreboard(data) {
        $('.scorBoard__list').empty();

    };
});