let centeredCard = null;
let userCardCount = 0;
let allow3D = false;
let currentX = 0;
let currentY = 0;
let targetX = 0;
let targetY = 0;
const lerpAmount = 0.1;

const cardNameMap = {
    "pichAt": "Át Pích",
    "pichHeo": "Heo Pích",
    "pich3": "3 Pích",
    "pich4": "4 Pích",
    "pich5": "5 Pích",
    "pich6": "6 Pích",
    "pich7": "7 Pích",
    "pich8": "8 Pích",
    "pich9": "9 Pích",
    "pich10": "10 Pích",
    "pichBoi": "Bồi Pích",
    "pichDam": "Đầm Pích",
    "pichGia": "Già Pích",

    "coAt": "Át Cơ",
    "coHeo": "Heo Cơ",
    "co3": "3 Cơ",
    "co4": "4 Cơ",
    "co5": "5 Cơ",
    "co6": "6 Cơ",
    "co7": "7 Cơ",
    "co8": "8 Cơ",
    "co9": "9 Cơ",
    "co10": "10 Cơ",
    "coBoi": "Bồi Cơ",
    "coDam": "Đầm Cơ",
    "coGia": "Già Cơ",

    "chuongAt": "Át Chuồng",
    "chuongHeo": "Heo Chuồng",
    "chuong3": "3 Chuồng",
    "chuong4": "4 Chuồng",
    "chuong5": "5 Chuồng",
    "chuong6": "6 Chuồng",
    "chuong7": "7 Chuồng",
    "chuong8": "8 Chuồng",
    "chuong9": "9 Chuồng",
    "chuong10": "10 Chuồng",
    "chuongBoi": "Bồi Chuồng",
    "chuongDam": "Đầm Chuồng",
    "chuongGia": "Già Chuồng",

    "roAt": "Át Rô",
    "roHeo": "Heo Rô",
    "ro3": "3 Rô",
    "ro4": "4 Rô",
    "ro5": "5 Rô",
    "ro6": "6 Rô",
    "ro7": "7 Rô",
    "ro8": "8 Rô",
    "ro9": "9 Rô",
    "ro10": "10 Rô",
    "roBoi": "Bồi Rô",
    "roDam": "Đầm Rô",
    "roGia": "Già Rô"
};

const cardFileMap = {
    "At": "A",
    "Heo": "2",
    "3": "3",
    "4": "4",
    "5": "5",
    "6": "6",
    "7": "7",
    "8": "8",
    "9": "9",
    "10": "10",
    "Boi": "Jack",
    "Dam": "Queen",
    "Gia": "King"
};

const suitMap = {
    "pich": "Spade",
    "co": "Heart",
    "chuong": "Clubs",
    "ro": "Diamonds"
};

let gameState = {
    currentPlayer: null,
    lastCardPlayed: null,
    startingPlayer: null
};

$(function() {
    $(".mainTaoBan__body, #back-mainMenu, .vaoBanNhanh__btn, #idBan, .taoBanMoi__btn").hide();
    $(".showBaiAn__wrapper .card, .deck").addClass('disabled');
    const mouseOverSound = new Audio('./sounds/mouseover.mp3');
    const mouseOutSound = new Audio('./sounds/mouseout.mp3');
    const clickSound = new Audio('./sounds/click.mp3');
    
    function stopAllSounds() {
        mouseOverSound.pause();
        mouseOverSound.currentTime = 0;
        mouseOutSound.pause();
        mouseOutSound.currentTime = 0;
        clickSound.pause();
        clickSound.currentTime = 0;
    }
    
    $('.heheqwe').mouseover(function() {
        stopAllSounds();
        mouseOverSound.play();
    }).mouseout(function() {
        stopAllSounds();
        mouseOutSound.play();
    }).click(function() {
        stopAllSounds();
        clickSound.play();
    });     

    $(".taoBan__btn--withUser").on("click", function() {
        $(this).parent().parent().removeClass("animate__fadeInDown").addClass("animate__zoomOut");
        setTimeout(() => {
            $(this).parent().parent().hide();
        }, 500);
        setTimeout(() => {
            $(".mainTaoBan__wrapper").animate({
                "width": "74vw",
                "opacity": "1"
            }, 500).show();
            setTimeout(() => {
                $(".mainTaoBan__body, #back-mainMenu, .vaoBanNhanh__btn, #idBan, .taoBanMoi__btn").fadeIn("100");

                $(".mainTaoBan__item--container").each(function() {
                    let $container = $(this);
                    let $item = $container.find(".mainTaoBan__item.banName");
            
                    if ($item.width() > $container.width()) {
                        let distance = $item.width() - $container.width();
                        let animationCss = `
                            @keyframes slideText {
                                0%, 20%, 100% {
                                    transform: translateX(0);
                                }
                                50% {
                                    transform: translateX(-${distance}px);
                                }
                            }
                        `;
        
                        $("head").append('<style type="text/css">' + animationCss + '</style>');
                    
                        setTimeout(function() {
                            $item.addClass("sliding");
                        }, 2000);
        
                        $(".mainTaoBan__item--slide").hover(function() {
                            $(this).find(".mainTaoBan__item.banName.sliding").css("animation-play-state", "paused");
                        }, function() {
                            $(this).find(".mainTaoBan__item.banName.sliding").css("animation-play-state", "running");
                        });            
                    }
                });
            }, 500);
        }, 500);
    });    

    $("#back-mainMenu").on("click", function() {
        $(".mainTaoBan__body, #back-mainMenu, .vaoBanNhanh__btn, #idBan, .taoBanMoi__btn").fadeOut("100");
        setTimeout(() => {
            $(".mainTaoBan__wrapper").animate({
                "width": "0",
                "opacity": "0"
            }, 500, function() {
                setTimeout(() => {
                    $(".mainTaoBan__wrapper").hide();
                }, 500);
                $(".taoBan__wrapper").removeClass("animate__zoomOut").addClass("animate__fadeInDown").show();
            });
        }, 500);
    });

    $(".taoBanMoi__btn").on("click", function() {
        $(".mainTaoBan__body, #back-mainMenu, .vaoBanNhanh__btn, #idBan, .taoBanMoi__btn").fadeOut("100");
        setTimeout(() => {
            $(".mainTaoBan__wrapper").animate({
                "width": "0",
                "opacity": "0"
            }, 500, function() {
                setTimeout(() => {
                    $(".mainTaoBan__wrapper").hide();
                }, 500);
                $(".taoBanMoi__wrapper").removeClass("animate__zoomOut").addClass("animate__zoomIn").show();
            });
        }, 500);
    });

    $(".accept__taoBan").on('click', function() {
        $("#modal-placeNameWrapper").fadeIn("100").find(".modal__placeName--wrapper").removeClass("animate__zoomOut animate__fadeOutUp").addClass("animate__fadeInDown");
    });

    $(".btn__success").on("click", function() {
        $("#modal-placeNameWrapper").find(".modal__placeName--wrapper").removeClass("animate__fadeInDown animate__fadeOutUp").addClass("animate__zoomOut");
        setTimeout(() => {
            $("#modal-placeNameWrapper").fadeOut("100");
        }, 300);
    });

    $(".btn__danger").on("click", function() {
        $("#modal-placeNameWrapper").find(".modal__placeName--wrapper").removeClass("animate__fadeInDown animate__zoomOut").addClass("animate__fadeOutUp");
        setTimeout(() => {
            $("#modal-placeNameWrapper").fadeOut("100");
        }, 300);
    });

    $("#back-joinList").on("click", function() {
        $(".taoBanMoi__wrapper").removeClass("animate__zoomIn").addClass("animate__zoomOut");
        setTimeout(() => {
            $(".taoBanMoi__wrapper").hide();
        }, 500);

        setTimeout(() => {
            $(".mainTaoBan__wrapper").animate({
                "width": "74vw",
                "opacity": "1"
            }, 500).show();
            setTimeout(() => {
                $(".mainTaoBan__body, #back-mainMenu, .vaoBanNhanh__btn, #idBan, .taoBanMoi__btn").fadeIn("100");
            }, 500);
        }, 500);
    });

    $(".totalView__wrapper").on("click", function(event) {
        $(this).toggleClass('hide');
    });  

    $('#chatBtn-ban').on('click', function() {
        $(this).addClass('active');

        if ($(".emoji__container").is(':visible')) {
            $('.emojiBtn').removeClass('animate__fadeIn active').addClass('animate__fadeOut animate__delay-2s');
            $('.emojiTop').removeClass('animate__fadeInRight').addClass('animate__fadeOutRight animate__delay-2s');
            $('.emojiBottom').removeClass('animate__fadeInUp').addClass('animate__fadeOutDown');
    
            setTimeout(function() {
                $(".emoji__container").hide();
            }, 1000);
        };
    
        $('#chatBox').show().find('.chatBox__wrapper').removeClass('animate__fadeOutUp').addClass('animate__fadeInDown');
    });
    
    $('#closeChatBtn').on('click', function() {
        $('#chatBtn-ban').removeClass('active');
        $('#chatBox').find('.chatBox__wrapper').removeClass('animate__fadeInDown').addClass('animate__fadeOutUp');
    
        setTimeout(() => {
            $('#chatBox').hide();
        }, 800);
    });
       
    $('.emojiBtn').on('click', function() {
        var emojiContainer = $('.emoji__container');
        var emojiTop = $('.emojiTop');
        var emojiBottom = $('.emojiBottom');
    
        if ($("#chatBox").is(':visible')) {
            $('#chatBtn-ban').removeClass('active');
            $('#chatBox').find('.chatBox__wrapper').removeClass('animate__fadeInDown').addClass('animate__fadeOutUp');
    
            setTimeout(() => {
                $('#chatBox').hide();
            }, 800);
        };

        $(this).addClass('active');

        emojiContainer.show();
        emojiTop.removeClass('animate__fadeOutRight').addClass('animate__fadeInRight');
        emojiBottom.removeClass('animate__fadeOutDown').addClass('animate__fadeInUp');
        $('#closeEmojiBtn').removeClass('animate__fadeOut animate__delay-2s').addClass('animate__fadeIn animate__delay-4s');
    }); 

    $('#closeEmojiBtn').on('click', function() {
        var emojiContainer = $('.emoji__container');
        var emojiTop = $('.emojiTop');
        var emojiBottom = $('.emojiBottom');
        $('.emojiBtn').removeClass('active');

        $(this).removeClass('animate__fadeIn').addClass('animate__fadeOut animate__delay-2s');
        emojiTop.removeClass('animate__fadeInRight').addClass('animate__fadeOutRight animate__delay-2s');
        emojiBottom.removeClass('animate__fadeInUp').addClass('animate__fadeOutDown');

        setTimeout(function() {
            emojiContainer.hide();
        }, 1000);
        
    })
    
    function renderDeckCards() {
        for (let key in cardNameMap) {
            // Sử dụng regex để tách key thành loại và giá trị
            const match = key.match(/(.*?)(\d+|At|Heo|Boi|Dam|Gia)$/);
            
            if (!match) continue;  // Nếu không phù hợp, bỏ qua
    
            const suit = match[1];
            const value = match[2];
    
            // Lấy đường dẫn tới file ảnh dựa trên suit và giá trị
            const imagePath = `./imgs/laBai/${suitMap[suit]}_${cardFileMap[value]}.png`;
    
            // Tạo card HTML
            const cardHTML = `
                <div class="card" data-card="${key}">
                    <div class="card__inner">
                        <div class="card__front hide">
                            <img src="${imagePath}" alt="${cardNameMap[key]}" class="card__img">
                        </div>
                        <div class="card__back show">
                            <img src="./imgs/laBai/backCard.png" alt="" class="card__img">
                        </div>
                    </div>
                </div>
            `;
    
            // Thêm card vào deck
            $('.deck').append(cardHTML);
        }
    };

    $("body").on("click", ".card", function(event) {
        $(this).toggleClass('selected');
    });       

    $("body").on("dblclick", ".card", function(event) {

        if ($(this).closest('.showBaiAn__wrapper').length || $(this).hasClass('deck')) {
            event.stopPropagation();
            return;
        }

        const card = $(this);
    
        if (!centeredCard) {
            centeredCard = this;
        
            const cardKey = card.data('card');
            const cardName = cardNameMap[cardKey] || "Bài không xác định";
            $('.showBai__header--name').text(cardName);
    
            card.data('original-offset', { top: card.offset().top, left: card.offset().left });
    
            gsap.to(card, {
                scale: 1.7,
                x: window.innerWidth / 2 - card.offset().left - card.width() / 2 + 57,
                y: window.innerHeight / 2 - card.offset().top - card.height() / 2,
                zIndex: 9999,
                duration: 0.35, 
                ease: "power3.inOut", 
                overwrite: "all",
                onComplete: function() {
                    $(".showBai__overlay").css({
                        visibility: "visible",
                        opacity: 1
                    });
                    allow3D = true;
                }
            });
        }

        $(this).data('centered', true);
    });
    
    function animate3DHover() {
        currentX += (targetX - currentX) * lerpAmount;
        currentY += (targetY - currentY) * lerpAmount;
        
        if (centeredCard && allow3D) {
            gsap.to(centeredCard, {
                rotationY: currentX,
                rotationX: currentY,
                transformPerspective: 1000,
                duration: 0.01,
                ease: "power2.inOut"
            });
        }
        
        requestAnimationFrame(animate3DHover);
    }
    
    $("body").on("mousemove", ".card", function(event) {
        if (!allow3D) return;
        
        const card = $(this);
        const halfWidth = card.width() / 2;
        const halfHeight = card.height() / 2;
        targetX = ((halfWidth - (event.pageX - card.offset().left)) / halfWidth) * 20;
        targetY = ((event.pageY - card.offset().top - halfHeight) / halfHeight) * -20;
    });
    
    $("body").on("mouseout", ".card", function(event) {
        if (!allow3D) return;
        targetX = 0;
        targetY = 0;
    });
    
    animate3DHover();  
    
    $(".showBai__close--btn").on("click", function() {
        if (centeredCard) {
            allow3D = false;
    
            const card = $(centeredCard);
            const tl = gsap.timeline({
                onComplete: () => {
                    centeredCard = null;
                    card.css("transform", "");
                }
            });
    
            tl.to(".showBai__overlay", {
                duration: 0.25,
                opacity: 0,
                onComplete: () => {
                    $(".showBai__overlay").css({
                        opacity: '0',
                        visibility: 'hidden'
                    }); 
                }
            });
    
            const isLeft = card.offset().left + card.width() / 2 < window.innerWidth / 2;
            const bezierPath = isLeft ? 
            [{x: -50, y: -50}, {x: -100, y: 0}] : 
            [{x: 50, y: -50}, {x: 100, y: 0}];
    
            tl.to(card, {
                scale: 1,
                bezier: {
                    type: "soft", 
                    values: bezierPath
                },
                duration: 0.25,
                ease: "power2.inOut",
                overwrite: "all",
                zIndex: 9999,
                onComplete: () => {
                    card.css({
                        transform: "",
                        zIndex: ""
                    });
                }
            }, "+=0.1");
        }
        $(centeredCard).removeData('centered');
    });

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];  // swap elements
        }
    };          

    function dealCards() {
        const players = ["otherPlayer1", "otherPlayer2", "otherPlayer4", "user"];
        const $allCards = $('.deck .card').toArray();
        shuffleArray($allCards);
    
        let cardCount = 0;
    
        const interval = setInterval(() => {
            if (cardCount >= 52) {
                clearInterval(interval);
                return;
            }
    
            const playerIndex = cardCount % 4;
            const player = players[playerIndex];
            const $card = $($allCards[cardCount]);
    
            moveToPlayer($card, player);
            cardCount++;
        }, 100);
    };
    
    function moveToPlayer($card, player) {
        const viewportWidth = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
        const viewportHeight = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
        const $targetWrapper = $(`[data-player="${player}"]`);
        let targetPosition;
    
        switch (player) {
            case 'otherPlayer1':
                targetPosition = {
                    left: 28 / 100 * viewportWidth,
                    top: 23.4 / 100 * viewportHeight
                };
                break;
            case 'otherPlayer2':
                targetPosition = {
                    left: viewportWidth - (13.5 / 100 * viewportWidth),
                    top: 36.35 / 100 * viewportHeight
                };
                break;
            case 'otherPlayer4':
                targetPosition = {
                    left: 15 / 100 * viewportWidth,
                    top: 36.35 / 100 * viewportHeight
                };
                break;
                case 'user':
                    const $targetArea = $targetWrapper.find('.showBai__wrapper');
                    if (!$targetArea.length) {
                        console.error("Target area for user not found.");
                        return;
                    }
                
                    const targetAreaWidth = $targetArea.outerWidth();
                    const cardWidth = $card.outerWidth();
                
                    const targetOffset = $targetArea.offset();

                    targetPosition = {
                        left: targetOffset.left + (targetAreaWidth / 2) - (cardWidth / 2) + 100,
                        top: targetOffset.top + 50
                    };
                    break;
                              
            default:
                console.error(`Invalid player: ${player}`);
                return;
        }
    
        const cardPosition = $card.offset();
        if (!cardPosition) {
            console.error("Unable to determine card position.");
            return;
        }

        $card.find('.card__inner').css('transform', 'rotateY(180deg)');

        $card.appendTo($('body')).css({
            'z-index': '1000',
            'position': 'absolute',
            'left': '52.15%',
            'top': '50%',
            'transform': 'translate(-50%, -50%)'
        });
    
        setTimeout(() => {
            $card.css({
                'left': targetPosition.left,
                'top': targetPosition.top,
                'transition': 'left 1000ms ease, top 1000ms ease, transform 1000ms ease'
            });
        
            if (player === 'otherPlayer1' || player === 'otherPlayer2' || player === 'otherPlayer4') {
                $card.css('transform', 'scale(0.5)');
                $card.find('.card__inner').css('transform', 'rotateY(180deg)');
            }
        }, 10);        
    
        setTimeout(() => {
            const $targetArea = (player === 'user') ? $targetWrapper.find('.showBai__wrapper') : $targetWrapper.find('.showBaiAn');
            $targetArea.append($card);
            
            $card.find('.card__inner').css('transform', 'rotateY(0deg)');

            if (player === 'user') {
                userCardCount++;
                $targetArea.find('.card__inner').css('transform', 'rotateY(180deg)');
                if (userCardCount === 13) {
                    setTimeout(() => {
                        $targetArea.find('.card__inner').css('transform', 'rotateY(0deg)');
                    }, 800);
                }
            } else if (player === 'otherPlayer1' || player === 'otherPlayer2' || player === 'otherPlayer4') {
                $card.find('.card__front').addClass('hide').removeClass('show');
                $card.find('.card__back').addClass('show').removeClass('hide');
            }
        
            updateCardCount($targetArea); 
            $card.css({
                'position': '',
                'left': '',
                'top': '',
                'z-index': '',
                'transition': '',
                'transform': ''
            });
        }, 710);        
    };    
    
    function updateCardCount($targetArea) {
        if ($targetArea.hasClass('showBaiAn') || $targetArea.hasClass('showBai__wrapper')) {
            const $countElement = $targetArea.siblings('.showBaiAn__count');
            if ($countElement.length) {
                const currentCount = parseInt($countElement.text(), 10) || 0;
                const newCount = currentCount + 1;
                
                $countElement.text(newCount);
                
                if (newCount > 0) {
                    $countElement.show();
                } else {
                    $countElement.hide();
                }
            }
        }
    };   
    
    function cardValue(cardKey) {
        const order = {
            '3': 1,
            '4': 2,
            '5': 3,
            '6': 4,
            '7': 5,
            '8': 6,
            '9': 7,
            '10': 8,
            'Boi': 9,
            'Dam': 10,
            'Gia': 11,
            'At': 12,
            'Heo': 13
        };
    
        const suitOrder = {
            'pich': 1,
            'chuong': 2,
            'ro': 3,
            'co': 4
        };
    
        const rankMatch = cardKey.match(/\d+|Boi|Dam|Gia|At|Heo/);
        const rank = rankMatch ? rankMatch[0] : '';
        const suit = cardKey.replace(rank, '');
    
        return order[rank] * 10 + suitOrder[suit];
    }        
    
    function sortFunction(a, b) {
        const cardA = $(a).attr('data-card');
        const cardB = $(b).attr('data-card');
        
        return cardValue(cardA) - cardValue(cardB);
    }
    
    $('.banNguoiChoi__wrapper[data-player="user"] .xepBaiBtn').on('click', function() {
        const $cards = $('.banNguoiChoi__wrapper[data-player="user"] .card');
        const sortedCards = $cards.sort(sortFunction);
    
        $('.banNguoiChoi__wrapper[data-player="user"] .showBai__wrapper').empty().append(sortedCards);
    });
        
    function clearPlayerDecks() {
        $('.showBaiAn, .showBai__wrapper').empty();
    };    

    function startNewGame() {
        dealCards();
        const playersOrder = ["otherPlayer1", "otherPlayer2", "user", "otherPlayer4"];
    
        for (let player of playersOrder) {
            if (hasThreeOfSpade($(`.banNguoiChoi__wrapper[data-player='${player}'] .card`))) {
                gameState.startingPlayer = player;
                gameState.currentPlayer = player;
                break;
            }
        }        
    
        if (gameState.currentPlayer === "user") {

        } else {
            const $threeOfSpadesCard = $(`.banNguoiChoi__wrapper[data-player='${gameState.startingPlayer}'] .card`).filter((index, card) => {
                return $(card).data("card") === "pich3";
            });
            
            if (!$threeOfSpadesCard.length) {
                console.error("3 of Spades card not found. Player:", gameState.startingPlayer);
                console.log($(`.banNguoiChoi__wrapper[data-player='${gameState.startingPlayer}'] .card`));
                return;
            }            
    
            moveToCenter($threeOfSpadesCard, gameState.startingPlayer);
    
            simulateNextPlayerAction(gameState.startingPlayer);
        }
    }    
       
    function hasThreeOfSpade(cards) {
        for (let card of cards) {
            if ($(card).data("card") === "pich3") {
                return true;
            }
        }
        return false;
    }
    
    function isCardGreater(card1, card2) {
        const cardOrder = ["At", "3", "4", "5", "6", "7", "8", "9", "10", "Boi", "Dam", "Gia", "Heo"];
        const card1Value = card1.match(/(.*?)(\d+|At|Heo|Boi|Dam|Gia)$/)[2];
        const card2Value = card2.match(/(.*?)(\d+|At|Heo|Boi|Dam|Gia)$/)[2];
        
        return cardOrder.indexOf(card1Value) > cardOrder.indexOf(card2Value);
    }
    
    function isCardsValid(selectedCards) {
        if (!gameState.lastCardPlayed) {
            if (hasThreeOfSpade(selectedCards)) {
                return true;
            } else {
                return false;
            }
        } else if (isCardGreater($(selectedCards).data("card"), gameState.lastCardPlayed)) {
            return true;
        }
        return false;
    }

    function moveToCenter($card, player) {
        const clonedCard = $card.clone();
        clonedCard.removeClass('selected');
        clonedCard.addClass('cloned__card');
        const position = $card.offset();

        if (!position) {
            console.error("Unable to determine card position.");
            return;
        }
    
        clonedCard.css({
            position: 'absolute',
            top: position.top,
            left: position.left,
            zoom: '.93',
            transition: 'all .5s ease'
        });
    
        $('body').append(clonedCard);
        $card.css('visibility', 'hidden');
    
        setTimeout(() => {
            clonedCard.css({
                top: '50%',
                left: '52.4%',
                transform: `translate(-50%, -50%)`,
                zoom: '.93'
            });
        }, 10);
    
        setTimeout(() => {
            $card.remove();
        }, 510);
    }    
    
    function simulateNextPlayerAction(currentPlayer) {
        const playersOrder = ["otherPlayer1", "otherPlayer2", "user", "otherPlayer4"];
        const nextPlayerIndex = (playersOrder.indexOf(currentPlayer) + 1) % playersOrder.length;
        const nextPlayer = playersOrder[nextPlayerIndex];
    
        setTimeout(() => {
            if (nextPlayer !== "user") {
                const $randomCard = $(`.banNguoiChoi__wrapper[data-player="${nextPlayer}"] .card`).eq(Math.floor(Math.random() * 13));
                moveToCenter($randomCard, nextPlayer);
                gameState.lastCardPlayed = $randomCard.data("card");
            } else {

            }
        }, 2000); 
    }
    
    $('.banNguoiChoi__wrapper[data-player="user"] .danhBtn').on('click', function() {
        const selectedCards = $('.card.selected');
    
        if (!selectedCards.length) {
            alert("Hãy chọn bài trước khi đánh!");
            return;
        }
    
        if (!isCardsValid(selectedCards)) {
            alert("Bộ bài không hợp lệ!");
            return;
        }    
        
        gameState.lastCardPlayed = $(selectedCards).data("card");
        
        selectedCards.each(function() {
            const clonedCard = $(this).clone();
            clonedCard.removeClass('selected');
            clonedCard.addClass('cloned__card');
            const position = $(this).offset();
        
            clonedCard.css({
                position: 'absolute',
                top: position.top,
                left: position.left,
                zoom: '.93',
                transition: 'all .5s ease'
            });
        
            $('body').append(clonedCard);
        
            $(this).css('visibility', 'hidden');
        
            setTimeout(() => {
                clonedCard.css({
                    top: '50%',
                    left: '52.4%',
                    transform: `translate(-50%, -50%)`,
                    zoom: '.93'
                });
            }, 10);
        
            setTimeout(() => {
                $(this).remove();
            }, 510);
        });

        simulateNextPlayerAction("user");
    });
                    
    clearPlayerDecks();
    renderDeckCards();
    setTimeout(startNewGame, 1000);
});