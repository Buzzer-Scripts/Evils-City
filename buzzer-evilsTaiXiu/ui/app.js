let intervalId;
let taiBet = 0;
let xiuBet = 0;
let currentBet = 0;
let totalTaiBet = 0;
let totalXiuBet = 0;
let taiPlayers = 0;
let xiuPlayers = 0;
let viewingResultsTime = 15000;
let resultRevealTimeoutId;
let autoHideTimeoutId;
let isUserInteracting = false;
let isDoubleBetActive = false;
var forceOutcome; // 0: tai, 1: xiu

$(function() {
    let backgroundMusic = createLoopSound('./sounds/backgroundMusic.mp3', 0.5, 0);
    let clickSound = new Audio('./sounds/click.mp3');
    
    backgroundMusic.play();

    $('#taiCuocBtn, #xiuCuocBtn, .betEles__btn, .bet__btn, .cancel__btn, .taiXiu__showBet--item, .tutorialBtn, .chatBtn').click(function() {
        clickSound.play();
    });    

    $('#taiCuocBtn').on('click', function() {
        $('#xiuOptionWrapper').hide();
        
        $('.wrapper').animate({
            marginTop: '-14vh'
        }, 500);

        $('.box__wrapper').animate({
            marginTop: '-3.5vh'
        }, 500);

        $('.taiXiu__showBet--btnWrapper').removeClass('animate__fadeOutDown').addClass('animate__fadeInUp animate__delay-2s').show();
        $('.taiXiu__showBet--priceWrapper').removeClass('animate__fadeOutDown animate__delay-2s').addClass('animate__fadeInUp').show();
        
        $('#taiOptionWrapper').show();
    });       
    
    $("#taiOptionWrapper .cancel__btn").on('click', function() {
        $('.wrapper').animate({
            marginTop: '0'
        }, 500);

        $('.box__wrapper').animate({
            marginTop: '10.45vh'
        }, 500);

        $('.taiXiu__showBet--btnWrapper').removeClass('animate__fadeInUp').addClass('animate__fadeOutDown');
        $('.taiXiu__showBet--priceWrapper').removeClass('animate__fadeInUp').addClass('animate__fadeOutDown animate__delay-2s');
       
        setTimeout(() => {
            $('.taiXiu__showBet--item').removeClass('active');
            $('#taiOptionWrapper').hide();
        }, 1000);
    });
    
    $('#xiuCuocBtn').on('click', function() {
        $('#taiOptionWrapper').hide();

        $('.wrapper').animate({
            marginTop: '-14vh'
        }, 500);

        $('.box__wrapper').animate({
            marginTop: '-3.5vh'
        }, 500);

        $('.taiXiu__showBet--btnWrapper').removeClass('animate__fadeOutDown').addClass('animate__fadeInUp animate__delay-2s').show();
        $('.taiXiu__showBet--priceWrapper').removeClass('animate__fadeOutDown animate__delay-2s').addClass('animate__fadeInUp').show();
        
        $('#xiuOptionWrapper').show();
    });  

    $("#xiuOptionWrapper .cancel__btn").on('click', function() {
        $('.wrapper').animate({
            marginTop: '0'
        }, 500);

        $('.box__wrapper').animate({
            marginTop: '10.45vh'
        }, 500);

        $('.taiXiu__showBet--btnWrapper').removeClass('animate__fadeInUp').addClass('animate__fadeOutDown');
        $('.taiXiu__showBet--priceWrapper').removeClass('animate__fadeInUp').addClass('animate__fadeOutDown animate__delay-2s');

        setTimeout(() => {
            $('.taiXiu__showBet--item').removeClass('active');
            $('#xiuOptionWrapper').hide();
        }, 1000);
    });

    $('.tutorialBtn').on('click', function() {
        var chatBox = $('#chatBox');
        var tutorialBox = $('#tutorialBox');
    
        if(tutorialBox.is(':visible')) {
            tutorialBox.hide("slow");
            $(this).removeClass('active').attr('src', './imgs/tutorialBtn.png');
    
            $('.chatBtn').removeClass('active').attr('src', './imgs/chatBtn.png').css({top: '13.5vh', right: '-1.65vw'});

            $(this).css({top: '5.4vh', right: '1.3vw'});
        } else {
            tutorialBox.show("slow");
            $(this).attr('src', './imgs/tutorialHoverBtn.png'); 

            $('.chatBtn').css({top: '5.4vh', right: '1.3vw'});

            $(this).addClass('active').css({top: '13.5vh', right: '-1.65vw'});
        }
    
        if(chatBox.is(':visible')) {
            chatBox.hide();
            $('.chatBtn').attr('src', './imgs/chatBtn.png');
        }
    });
    
    
    $('.chatBtn').on('click', function() {
        $('.tutorialBtn').removeClass('active').attr('src', './imgs/tutorialBtn.png').css({top: '5.4vh', right: '1.3vw'});
        $(this).addClass('active').css({top: '13.5vh', right: '-1.65vw'});
        
        var tutorialBox = $('#tutorialBox');
        if(tutorialBox.is(':visible')) {
            tutorialBox.hide();
            $('.tutorialBtn').attr('src', './imgs/tutorialBtn.png');
        }
    
        var chatBox = $('#chatBox');
        if(chatBox.is(':visible')) {
            chatBox.hide("slow");
            $(this).removeClass('active').attr('src', './imgs/chatBtn.png');
        } else {
            chatBox.show("slow");
            $(this).attr('src', './imgs/chatHoverBtn.png');
        }
    });      

    $('.taiXiu__showBet--item').on('click', function() {
        $('.taiXiu__showBet--item').removeClass('active');
        $(this).addClass('active');
        currentBet = parseInt($(this).data('bet'));
        console.log(currentBet);
    });
        
    $('.doubleBet__btn').on('click', function() {
        if(!isDoubleBetActive) {
            currentBet *= 2;
            isDoubleBetActive = true;
            console.log(currentBet);
        }
    });
        
    $('.bet__btn').on('click', function() {
        if ($(this).parent().parent().attr('id') === 'taiOptionWrapper') {
            taiPlayers += 1;
            taiBet += currentBet;
            totalTaiBet += currentBet;
            $('.taiXiu__leftYourChoice--content').text(formatBet(taiBet));
            $('.taiXiu__leftTotal--bet').text(MoneyFormat(totalTaiBet)).addClass('zoom').one('animationend', function() {
                $(this).removeClass('zoom');
            });
        } else if ($(this).parent().parent().attr('id') === 'xiuOptionWrapper') {
            xiuPlayers += 1;
            xiuBet += currentBet;
            totalXiuBet += currentBet;
            $('.taiXiu__rightYourChoice--content').text(formatBet(xiuBet));
            $('.taiXiu__rightTotal--bet').text(MoneyFormat(totalXiuBet)).addClass('zoom').one('animationend', function() {
                $(this).removeClass('zoom');
            });
        }

        $('#taiTotalPlayersBet').text(taiPlayers);
        $('#xiuTotalPlayersBet').text(xiuPlayers);
        if(isDoubleBetActive) {
            currentBet /= 2;
            isDoubleBetActive = false;
        }
    });
    
    $('.diaChe__img').draggable({
        start: function() {
            clearTimeout(autoHideTimeoutId);
            isUserInteracting = true;
        },
        stop: function() {
            isUserInteracting = false;
            $(this).addClass('animate__zoomOut');
            setTimeout(() => {
                $('.diaChe__wrapper').hide();
            }, 1000);
        }
    }).mousedown(function() {
        clearTimeout(autoHideTimeoutId);
        isUserInteracting = true;
    }).mouseup(function() {
        if (!isUserInteracting) {
            autoHideTimeoutId = setTimeout(function() {
                $('.diaChe__img').addClass('animate__rollOut');
                setTimeout(() => {
                    $('.diaChe__wrapper').hide();
                }, 1000);
            }, 2000);
        }
    });      

    $('.tutorialBox__link').on('click', function() {        
        $("#tutorialBox, .wrapper").fadeOut("100");
        setTimeout(() => {

            $(".chungThucMd5__wrapper").addClass('animate__fadeInRight').show();
        }, 800)
    });
    
    $('.return__icon').on('click', function() {
        $(".chungThucMd5__wrapper").addClass('animate__fadeOutLeft');
    
        setTimeout(function() {
            $(".chungThucMd5__wrapper").hide();
            $(".chungThucMd5__wrapper").removeClass('animate__fadeOutLeft');
            $(".wrapper, #tutorialBox").fadeIn("100");
        }, 800);
    });          
    
    const copyTextToClipboard = async (text) => {
        await navigator.clipboard.writeText(text);
    };

    $('.copy__btn').on('click', function(e) {
        e.preventDefault();
        console.log('123')
        copyTextToClipboard($('.taiXiu__showMd5--serialNum').text());
    });

    $('.tutorialBtn').hover(function () {
        if (!$(this).hasClass('active')) {
            $(this).attr('src', './imgs/tutorialHoverBtn.png');
        }
    }, function () {
        if (!$(this).hasClass('active')) {
            $(this).attr('src', './imgs/tutorialBtn.png');
        }
    });
    
    $('.chatBtn').hover(function () {
        if (!$(this).hasClass('active')) {
            $(this).attr('src', './imgs/chatHoverBtn.png');
        }
    }, function () {
        if (!$(this).hasClass('active')) {
            $(this).attr('src', './imgs/chatBtn.png');
        }
    });

    function formatBet(bet) {
        if (bet >= 1000000) {
            return bet / 1000000 + 'm';
        } else if (bet >= 1000) {
            return bet / 1000 + 'k';
        } else {
            return bet;
        }
    };    

    function MoneyFormat(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    };
    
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

    function startCountdown(remainingSeconds) {
        return function() {
            let digits = remainingSeconds.toString().padStart(2, '0').split('');
            $(".count__content[data-digit='1']").attr("src", `./imgs/${digits[0]}.png`);
            $(".count__content[data-digit='2']").attr("src", `./imgs/${digits[1]}.png`);
    
            if (remainingSeconds === 10) {
                let audio = new Audio('./sounds/10seconds.mp3');
                audio.play();
                audio.volume = 0.8;
            }
    
            remainingSeconds--;
            if (remainingSeconds < 0) {
                clearInterval(intervalId);
                endCountdown();

                $('.diaChe__wrapper').show();

                autoHideTimeoutId = setTimeout(function() {
                    if (!isUserInteracting && !$('.diaChe__img').is(":animated")) {
                        $('.diaChe__img').addClass('animate__rollOut');
                        setTimeout(() => {
                            $('.diaChe__wrapper').hide();
                        }, 1000);
                    }                    
                }, 2000);
            }
        };
    };    

    function endCountdown() {

        $('.doubleBet__btn, .bet__btn').addClass('disabled');

        $('.taiXiu__showBet--item').addClass('disabled');
    
        $('.count__wrapper').hide();
    
        $('.taiXiu__showBet--item').removeClass('active');
    
        $('.diaChe__img').addClass('animate__bounceIn');
    
        setTimeout(function() {

            $('.taiXiu__showResult--wrapper').fadeIn("100");
            let totalDice = 0;
            $('.dice__img').each(function() {
                let randomDice;
                if (forceOutcome === undefined) {
                    randomDice = Math.floor(Math.random() * 6) + 1; // Random
                } else if (forceOutcome === true) {
                    randomDice = Math.floor(Math.random() * 3) + 1; // "Xỉu"
                } else if (forceOutcome === false) {
                    randomDice = Math.floor(Math.random() * 3) + 4; // "Tài"
                }
                totalDice += randomDice;
                $(this).attr('src', './imgs/xucXac' + randomDice + '.png');
                $(this).attr('data-dice', randomDice);
            });
    
            if (forceOutcome === true && totalDice > 10) {
                forceOutcome = undefined;
                endCountdown();
                return;
            } else if (forceOutcome === false && totalDice <= 10) {
                forceOutcome = undefined;
                endCountdown();
                return;
            }

            if (totalDice > 10) {
                $(".taiXiu__leftHeader--content").addClass('pulse');
            } else {
                $(".xiuContent, .taiXiu__rightHeader--content").addClass('pulse');
            }
    
            resultRevealTimeoutId = setTimeout(function() {
                if (!isUserInteracting) {
                    $('.diaChe__img').addClass('animate__rollOut');
                    setTimeout(() => {
                        $('.diaChe__wrapper').hide();
                    }, 1000); // Hide after animation finishes
                }
            }, viewingResultsTime - 3000);
    
            // setTimeout(function() {
            //     if (totalDice > 10) {
            //         $(".taiXiu__leftHeader--content").addClass('pulse');
            //     } else {
            //         $(".xiuContent, .taiXiu__rightHeader--content").addClass('pulse');
            //     }
            // }, viewingResultsTime - 14000);
    
            setTimeout(function() {
                refreshGame();
                $(".taiXiu__leftHeader--content, .xiuContent, .taiXiu__rightHeader--content").removeClass('pulse');
            }, viewingResultsTime);
        }, 1000);
    }; 
    
    function refreshGame() {
        clearTimeout(autoHideTimeoutId);
        clearTimeout(resultRevealTimeoutId);

        // Play shakingDice.mp3
        let audio = new Audio('./sounds/shakingDice.mp3');
        audio.play();
    
        $('.doubleBet__btn, .bet__btn').removeClass('disabled');
        $('.taiXiu__showBet--item').removeClass('disabled');
        // Reset all
        $('.taiXiu__leftTotal--bet, .taiXiu__rightTotal--bet, .taiXiu__leftYourChoice--content, .taiXiu__rightYourChoice--content').text('0');
        // Reset
        currentBet = 0;
        totalTaiBet = 0; 
        totalXiuBet = 0;
        taiBet = 0;
        xiuBet = 0;

        taiPlayers = 0;
        xiuPlayers = 0;
        $('#taiTotalPlayersBet').text(taiPlayers);
        $('#xiuTotalPlayersBet').text(xiuPlayers);
    
        $('.taiXiu__showResult--wrapper, .diaChe__wrapper').hide();
        
        $('.count__wrapper').show();

        $('.diaChe__img').removeClass('animate__zoomOut animate__rollOut');

        $('.diaChe__img').css({top: 0, left: 0, visibility: 'visible', display: 'block'});
    
        setTimeout(function() {
            $('.diaChe__img').removeClass('animate__zoomOut').addClass('animate__bounceIn');
            intervalId = setInterval(startCountdown(15), 1000);
        }, 2000);
    };
          
    intervalId = setInterval(startCountdown(15), 1000);
    
});