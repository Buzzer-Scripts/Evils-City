var levelMap = {
    "50": "Level 1",
    "70": "Level 2",
    "100": "Level 3",
    "150": "Level 4",
    "200": "Level 5"
};

var itemProbabilities = {
    "50": {
        normal: 0.90, // 80%
        rare: 0.05,   // 15%
        epic: 0.05    // 5%
    },
    "70": {
        normal: 0.80, // 70%
        rare: 0.15,   // 20%
        epic: 0.5    // 10%
    },
    "100": {
        normal: 0.60, // 60%
        rare: 0.25,   // 25%
        epic: 0.15    // 15%
    },
    "150": {
        normal: 0.50, // 50%
        rare: 0.30,   // 30%
        epic: 0.20    // 20%
    },
    "200": {
        normal: 0.40, // 40%
        rare: 0.35,   // 30%
        epic: 0.25    // 30%
    },
};

$(function() {
    $('.openCase__overlay').hide();

    $('#nhiemVu-btn').click(function() {
        $('.onlineEvent__point--container').hide();
        $('.onlineEvent__mission--container').show();
        $('.onlineEvent__header--content').attr('src', './imgs/nhiemVuHeader.png');
    });

    $('#diemThuong-btn').click(function() {
        $('.onlineEvent__mission--container').hide();
        $('.onlineEvent__point--container').show();
        var currentMonth = new Date().getMonth() + 1; // getMonth() trả về giá trị từ 0 (tháng 1) đến 11 (tháng 12) vậy cần cộng thêm 1 để lấy đúng tháng
        $('.onlineEvent__header--content').attr('src', './imgs/thang' + currentMonth + 'Header.png');
    });

    function updateProgressBar(point) {
        var totalPoints = 200;
        var progressPercentage = (point / totalPoints) * 100;
    
        $(".onlineEvent__progressbar--inner").animate(
            { width: progressPercentage + "%" }, 
            {
                duration: 2500,
                step: function(now, fx) {
                    if (fx.prop === "width") {
                        var currentPoint = (now / 100) * totalPoints;
                        updateCases(currentPoint);
                    }
                },
                complete: function() {
                    updateCases(point);
                }
            }
        );
    };
    
    function updateCases(point) {
        $(".onlineEvent__case--item").each(function() {
            var $this = $(this);
            var itemPoint = $this.data("point");
    
            if (point >= itemPoint) {
                
                $this.find(".onlineEvent__case--content").css("border-bottom-color", "#ADFF00");
    
                if (!$this.hasClass('opened')) {
                    $this.addClass('unlocked');
                }
            } else {
                $this.find(".onlineEvent__case--content").css("border-bottom-color", "#00D6F3");

                $this.removeClass('unlocked');
            }
        });
    };

    updateProgressBar(150);
    
    $('.case__img').on('click', function() {
        var $caseItem = $(this).closest('.onlineEvent__case--item');
    
        if ($caseItem.hasClass('opened')) {
            alert('Bạn đã mở hòm này rồi.');
        } else if ($caseItem.hasClass('unlocked')) {
            $('.openCase__wrapper').removeClass('animate__bounceOut').addClass('animate__animated');
    
            var caseImgSrc = $(this).attr('src');
            $('.openCase__img').attr('src', caseImgSrc);
    
            var casePoint = $caseItem.data("point");
            var caseLevel = levelMap[casePoint.toString()];
            var probabilities = itemProbabilities[casePoint.toString()];

            $('.awardItem__list').empty();
    
            for (var i = 0; i < 6; i++) {
                var itemType = randomItem(probabilities);
                var $item = $('<div>').addClass('awardItem__item ' + itemType);
                var $img = $('<img>').attr('src', '').addClass('awardItem__img');
                $item.append($img);
                $('.awardItem__list').append($item);
            };

            $('.openCase__name--content').text('Rương Năng Động - ' + caseLevel);
    
            $('.openCase__overlay').fadeIn(100);
                
            $caseItem.addClass('opened');
            $caseItem.removeClass('unlocked');
    
        } else {
            alert('Bạn chưa đủ điểm để mở hòm này.');
        }
    });    
        
    $('.openCase__overlay').on('click', function(e) {
        if(e.target !== this) 
            return;
    
        $('.openCase__wrapper').addClass('animate__bounceOut');
    
        setTimeout(function() {
            $('.openCase__overlay').fadeOut("100");
        }, 750);
    });
    
    function randomItem(probabilities) {
        var types = Object.keys(probabilities);
        var total = types.reduce(function(sum, type) {
            return sum + probabilities[type];
        }, 0);
        var random = Math.random() * total;
        var cumulative = 0;
        for (var i = 0; i < types.length; i++) {
            cumulative += probabilities[types[i]];
            if (random <= cumulative) {
                return types[i];
            }
        }
        return types[types.length - 1];
    };    
    
});