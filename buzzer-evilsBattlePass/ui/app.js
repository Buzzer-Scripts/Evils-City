var currentLevel = 1; 
$(function() {
    $(".buy__pass--container, .left__wrapper, .right__wrapper").hide();
    function getClassForLevel(level, type) {
        var classes = 'locked';
    
        if (type === 'silver' && level === 1) {
            classes = '';
        }
    
        if (type === 'silver') {
            if (level <= 24) {
                classes += ' blue';
            } else if ([25, 50, 75, 100].includes(level)) {
                classes += ' special';
            }
        } else if (type === 'premium') {
            if ([25, 50, 75, 100].includes(level)) {
                classes += ' special';
            }
    
            if (level >= 26 && level <= 49) {
                classes += ' greenLeaf';
            } else if (level >= 51 && level <= 74) {
                classes += ' purple';
            } else if (level >= 76 && level <= 99) {
                classes += ' red';
            }
        }
    
        return classes;
    }       

    function renderList(type) {
        var listClass = type + 'List';
        var itemClass = type + 'Item';
        var $list = $('.' + listClass);
        $list.empty();

        for (var i = 1; i <= 100; i++) {
            var levelClass = getClassForLevel(i, type);
            var $item = $('<div>', {
                'class': 'pass__list--item ' + levelClass,
                'data-pass': type,
                'data-pass-level': i
            });
    
            var $wrapper = $('<div>', {
                'class': 'pass__list--item-wrapper'
            });

            var containerClass = 'pass__list--item-container ' + itemClass;
            if (type === 'premium' && [25, 50, 75, 100].includes(i)) {
                containerClass += ' specialItem';
            }

            var $container = $('<div>', {
                'class': containerClass
            });

            var $contentCount = $('<div>', {
                'class': 'pass__list--item-content pass__list--item-count',
                text: i < 10 ? '0' + i : i
            });

            var $contentName = $('<div>', {
                'class': 'pass__list--item-content pass__list--item-name',
                text: 'Item Name'
            });

            if (type === 'silver') {
                var $count = $('<div>', {
                    'class': 'pass__list--count',
                    text: i < 10 ? '0' + i : i
                });
                $item.append($count);
            }

            $container.append($contentCount).append($contentName);
            $wrapper.append($container);
            $item.append($wrapper);
            $list.append($item);
        }
    }

    renderList('silver');
    renderList('premium');

    $('#buy-evilsPass').on('click', function(e) {
        e.preventDefault();
    
        $('.buy__pass--container').fadeIn("100");
        $('.buy__pass-wrapper').addClass('animate__bounceIn').removeClass("animate__bounceOut");
    
    });

    $('.buy__pass--container').on('click', function(e) {
        if (e.target !== this) return;
        
        e.preventDefault();
    
        $('.buy__pass-wrapper').addClass('animate__bounceOut').removeClass("animate__bounceIn");
    
        setTimeout(function() {
            $('.buy__pass--container').fadeOut("100");
        }, 750);
    });

    $('.show__background').on('click', function(e) {
        e.preventDefault();
        $('.welcome__screen').fadeOut("100");
        setTimeout(() => {
            $('.left__wrapper, .right__wrapper').fadeIn("100");
        }, 750);
    })
          
    function randomDelay(min, max) {
        return Math.random() * (max - min) + min;
    };
    
    function setRandomLightningAnimation(element, minDelay, maxDelay) {
        element.css({
            "animation-name": "none",
            "animation-play-state": "paused"
        });
    
        setTimeout(() => {
            element.css({
                "animation-name": "lightningFade",
                "animation-play-state": "running",
                "animation-delay": `${randomDelay(minDelay, maxDelay)}s`
            });
        }, 10);
    }
    
    $(".welcome__logo").on("animationend", function() {
        $(".show__background").addClass("active");
        setTimeout(() => {
            $(".welcome__text").addClass("active");
    
            setRandomLightningAnimation($(".lighting1"), 0, 3);
            setRandomLightningAnimation($(".lighting2"), 0, 5);
    
            setTimeout(() => {
                $(".welcome__text").css("animation", "glowText 5.5s linear infinite");
            }, 500);
        }, 1000);
    });
    
    $(".lighting1, .lighting2").on("animationend", function() {
        setRandomLightningAnimation($(this), 3, 5);
    });

    function enableHorizontalScroll(element) {
        $(element).on('wheel', function(e) {
            e.preventDefault();
            var delta = e.originalEvent.deltaY;
            // console.log(delta)
            this.scrollLeft += delta;
        });
    };
    
    enableHorizontalScroll('.scroll__element');
})