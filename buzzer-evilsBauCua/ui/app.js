const items = ['ho', 'caMap', 'teGiac', 'soi', 'rua', 'voi'];
let currentBet = 0;
let activeBauCuaItem = null;
let currentHoverIndex = 0;
let animateBauCuaTimeoutId;
let timeoutId;
let resultAvailable = false;

$(function() {
    let backgroundMusic = createLoopSound('./sounds/backgroundMusic.mp3', 0.5, 0);
    let clickSound = new Audio('./sounds/click.mp3');

    /* backgroundMusic.play(); */

    $('.betEles__btn, .bet__btn, .cancel__btn, .bauCua__showBet--item, .bauCua__img').click(function() {
        clickSound.play();
    });    

    toggle(false);

    window.addEventListener('message', function(e) {
        let data = e.data

        switch (data.action) {
            case 'toggle':
                toggle(data.status);
                break;
            case 'countingBet':
                startCountdown(data.time);
                break;
            case 'refreshGame':
                refreshGame();
            case 'refreshBet':
                refreshBet();
                break;
        };
    });

    $('.bauCua__showBet--item').on('click', function() {
        $('.bauCua__showBet--item').removeClass('active');
        $(this).addClass('active');
        currentBet = parseInt($(this).data('bet'));
    });
    
    $('.bauCua__item .bauCua__img').on('click', function() {
        activeBauCuaItem = $(this).parent();
        $('.bauCua__item').removeClass('active');
        activeBauCuaItem.addClass('active');
    });
    
    $('.bet__btn').on('click', function() {
        if(activeBauCuaItem) {
            $.post(`https://${GetParentResourceName()}/Bet`, JSON.stringify({
                side: activeBauCuaItem[0].id,
                amount: currentBet
            }));
        };
    });
    
    $('.betAgain__btn').on('click', function() {

        $.post(`https://${GetParentResourceName()}/resetBet`, JSON.stringify({}));

        $('.bauCua__showBet--item').removeClass('active');

        currentBet = 0;
    });   
    
    $('.cancel__btn').on('click', function() {
        $('.bauCua__showBet--item').removeClass('active');
    });

    function startCountdown(remainingSeconds) {
        let digits = remainingSeconds.toString().padStart(2, '0').split('');
        $(".count__content[data-digit='1']").attr("src", `./imgs/${digits[0]}.png`);
        $(".count__content[data-digit='2']").attr("src", `./imgs/${digits[1]}.png`);

        if (remainingSeconds === 10) {
            let audio = new Audio('./sounds/10seconds.mp3');
            audio.play();
            audio.volume = 0.8;
        }

        if (remainingSeconds <= 0) {
            endCountdown();
            animateDiceAndImages();
        };
    };
    
    function animateDiceAndImages() {
        let diceAnimationInterval = setInterval(() => {
            $('.dice__img').each(function() {
                let randomItem = items[Math.floor(Math.random() * items.length)];
                $(this).attr('src', `./imgs/${randomItem}.png`);
                $(this).attr('data-dice', randomItem);
            });
        }, 100);
    
        animateBauCuaItems([], 5000).then(() => {
            clearInterval(diceAnimationInterval);
            createDice();

            setTimeout(() => {
                let result = Array.from($('.dice__img')).map(img => $(img).attr('data-dice'));
                resultAvailable = true;
                animateBauCuaItems(result);
                updateHistory(result);
            }, 1000)
        });
    };
    
    function animateBauCuaItems(result = [], duration = 5000) {
        return new Promise((resolve) => {
            function animateItem(index) {
                if (resultAvailable) {

                    items.forEach(item => {
                        $(`.${item}`).off('mouseenter mouseleave');
                        $(`.${item}`).css('background-image', `url('./imgs/${item}.png')`).removeClass('pulse');
                    });
                    return;
                }
    
                let previousIndex = index === 0 ? items.length - 1 : index - 1;
                $(`.${items[previousIndex]}`).css('background-image', `url('./imgs/${items[previousIndex]}.png')`).removeClass('pulse');
                $(`.${items[index]}`).css('background-image', `url('./imgs/${items[index]}Hover.png')`);
    
                let nextIndex = (index + 1) % items.length;
                timeoutId = setTimeout(() => animateItem(nextIndex), 250);
            }
    
            animateItem(0);
    
            setTimeout(() => {
                clearTimeout(timeoutId);
                resolve();
            }, duration);
    
            if (result.length !== 0) {
                result.forEach(item => {
                    $(`.${item}`).css('background-image', `url('./imgs/${item}Hover.png')`).addClass('pulse');
                });
            }
        });
    };                   
    
    function endCountdown() {
        $('.betAgain__btn, .bet__btn, .cancel__btn').addClass('disabled');
        $('.bauCua__showBet--item').addClass('disabled');
    
        $('.count__wrapper').hide();
        $('.bauCua__showBet--item').removeClass('active');
    
        setTimeout(function() {
            $('.bauCua__showResult--wrapper').show();
        }, 1000);
    };

    function createDice() {
        let i = 0;
        $.post(`https://${GetParentResourceName()}/getDice`, JSON.stringify({}), (data) => {
            $('.dice__img').each(function() {
                $(this).attr('src', `./imgs/${data[i]}.png`);
                $(this).attr('data-dice', data[i]);
                i++
            });
        });
    };
    
    function refreshGame() {
        $('.betAgain__btn, .bet__btn, .cancel__btn').removeClass('disabled');
        $('.bauCua__showBet--item').removeClass('disabled');
    
        $('.bauCua__totalBet--content').text('0');
        currentBet = 0;
    
        $('.bauCua__showResult--wrapper').hide();
        $('.count__wrapper').show();
        
        items.forEach(item => {

            $(`.${item}`).removeClass('pulse').css('background-image', `url('./imgs/${item}.png')`);

            $(`.${item}`).hover(
                function() {
                    $(this).css('background-image', `url('./imgs/${item}Hover.png')`);
                }, 
                function() {
                    $(this).css('background-image', `url('./imgs/${item}.png')`);
                }
            );
        });
        
        resultAvailable = false;
    };
    
    function refreshBet() {
        $.post(`https://${GetParentResourceName()}/getBet`, JSON.stringify({}), (data) => {
            Object.entries(data).forEach(([key, value]) => {
                let totalBet = 0;
                let beter = 0;

                Object.entries(data[key]).forEach(([key2, value2]) => {
                    totalBet += value2

                    if (value2 > 0) {
                        beter += 1;
                    };
                });

                $(`#${key} .bauCua__item--betContent`).text(beter);

                let lastBet = parseInt($(`#${key}`).find('.bauCua__totalBet--content').text()) * 1000;

                if (lastBet < totalBet) {
                    $(`#${key}`).find('.bauCua__totalBet--content').text(formatBet(totalBet)).addClass('zoom').one('animationend', function() {
                        $(this).removeClass('zoom');
                    });
                } else {
                    $(`#${key}`).find('.bauCua__totalBet--content').text(formatBet(totalBet));
                }
            });
        });
    };
          
    function updateHistory(result) {
        let lastCountElement = $(".bauCua__history--countContent").first();
        let lastCount = Number(lastCountElement.text().substring(1)) || 0;
    
        let newItem = $("<div>").addClass("bauCua__history--item animate__animated animate__fadeInDown");
    
        let newCountContent = $("<div>")
            .addClass("bauCua__history--countContent active")
            .text(`#${(lastCount + 1).toString().padStart(2, '0')}`);
        newItem.append(newCountContent);
    
        for (let item of result) {
            let newImage = $("<img>")
                .addClass("bauCua__history--img")
                .attr("src", `./imgs/${item}.png`)
                .attr("alt", "")
                .attr("data-bet-history", item);
            newItem.append(newImage);
        }
    
        $(".bauCua__history--list").prepend(newItem);
    
        lastCountElement.removeClass("active");
    };       

    function formatBet(bet) {
        if (bet >= 1000000) {
            return bet / 1000000 + 'm';
        } else if (bet >= 1000) {
            return bet / 1000 + 'k';
        } else {
            return bet;
        }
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

    function toggle(bool) {
        if (bool) {
            $('body').fadeIn(100);
        } else {
            $('body').fadeOut(100);
        };
    };

    document.onkeyup = function (data) {
        if (data.which == 27) {
            $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
        };
    };
});