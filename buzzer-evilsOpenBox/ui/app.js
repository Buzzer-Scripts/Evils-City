var premiumBoxNames = ["Box Vật Phẩm", "Box Xe", "Box Tiền Ingame", "Box Vũ Khí", "Box Máy Bay", "Box Trang Phục", "Box PET", "Box Skin Súng", "Box Vật Liệu"]; 
var standardBoxNames = ["Box Thường 1", "Box Thường 2", "Box Thường 3", "Box Thường 4", "Box Thường 5", "Box Thường 6", "Box Thường 7", "Box Thường 8"];

let boxItems = [
    { name: 'Item 1', type: 'epic' },
    { name: 'Item 2', type: 'epic' },
    { name: 'Item 3', type: 'epic' },
    { name: 'Item 4', type: 'rare' },
    { name: 'Item 5', type: 'rare' },
    { name: 'Item 6', type: 'rare' },
    { name: 'Item 7', type: 'rare' },
    { name: 'Item 8', type: 'rare' },
    { name: 'Item 9', type: 'rare' },
    { name: 'Item 10', type: 'normal' },
    { name: 'Item 11', type: 'normal' },
    { name: 'Item 12', type: 'normal' },
    { name: 'Item 13', type: 'normal' },
    { name: 'Item 14', type: 'normal' },
];

var originalHeaderImageSrc = $('.openBox__header--content').attr('src');
var selectedBox;


$(document).ready(function() {
    $('#scrollingBox').hide();

    $("#premium-btn").click(function() {
        selectedBox = "premium";

        $("#standardBox").hide();
        $("#premiumBox").show();
        $(".openBox__item").each(function(index, item) {
            if (index < 9) { 
                let boxId = $(item).attr("id");
                $(item).find(".box__icon").attr("src", `./imgs/${boxId}.png`);
                $(item).find(".box__name").text(premiumBoxNames[index]);
            }
        });
        $('.openBox__header--content').attr('src', './imgs/premiumBoxHeader.png');
        originalHeaderImageSrc = './imgs/premiumBoxHeader.png';
    });
    
    $("#standard-btn").click(function() {
        selectedBox = "standard";

        $("#premiumBox").hide();
        $("#standardBox").show();
        $(".openBox__item").each(function(index, item) {
            if (index < 8) { 
                let boxId = $(item).attr("id");
                $(item).find(".box__icon").attr("src", `./imgs/${boxId}.png`);
                $(item).find(".box__name").text(standardBoxNames[index]);
            }
        });
        $('.openBox__header--content').attr('src', './imgs/standardBoxHeader.png');
        originalHeaderImageSrc = './imgs/standardBoxHeader.png';
    });
     

    $('.openBox__item').click(function(e) {
        e.preventDefault();

        var boxType = $(this).attr('data-box');
    
        var boxImageSrc = $(this).find('.box__icon').attr('src');
    
        var boxName = $(this).find('.box__name').text();
    
        var boxPrice = $(this).find('.box__price').text();

        $('.openBox__wrapper--inner').attr('data-box', boxType);
    
        $('.openBox__wrapper--inner .box__preview').attr('src', boxImageSrc);
    
        $('.openBox__wrapper--inner .openBox__case--price').text(boxPrice);
    
        var headerImageSrc;

        if (boxType.startsWith('Thuong')) {
            headerImageSrc = './imgs/box' + capitalizeFirstLetter(boxType) + 'Header.png';
        } else {
            headerImageSrc = './imgs/box' + capitalizeFirstLetter(boxType) + 'Header.png';
        }
    
        $('.openBox__header--content').attr('src', headerImageSrc);
    
        $('#standard-btn').addClass('disabled');
        $('#premium-btn').addClass('disabled');

        $('.openBox__wrapper--body').hide();
        $('.openBox__wrapper--inner').show();
    });    
    
    $('#return-page').click(function(e) {
        e.preventDefault();
    
        $('.openBox__header--content').attr('src', originalHeaderImageSrc);

        $(".openBox__wrapper--body").hide();
        
        if (selectedBox === "premium") {
            $("#premiumBox").show();
        } else if (selectedBox === "standard") {
            $("#standardBox").show();
        }
    
        $(".openBox__wrapper--inner").hide();
    
        $('#standard-btn').removeClass('disabled');
        $('#premium-btn').removeClass('disabled');
    });

    $("#premium-btn").trigger('click');

    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    
    $("#open1Box-btn").click(function(e) {
        e.preventDefault();
        $('.openBox__center').hide();
        
        $('#scrollingBox').show();
        
        $('.overlay').fadeIn("100");
        
        startScrollingAnimation();
        
        setTimeout(function() {
            $('.overlay').hide();
        }, 8000);
    });   

    $("#openFast-btn").click(function(e) {
        e.preventDefault();
    
        $(".openBox__congrats--wrapper").removeClass("animate__fadeOut");
        $('.openBox__congrats--overlay').fadeIn("50");
        
        var randomIndex = Math.floor(Math.random() * boxItems.length);
        var randomItem = boxItems[randomIndex];
        
        $('.openBox__name--content').text(randomItem.name); 
        $('.openBox__award--item').attr('class', 'openBox__award--item ' + randomItem.type);
        $('.award__preview').attr('src', "./imgs/test.png");

        gsap.fromTo('.openBox__name--content, .openBox__award--item', {
            scale: 0,
        }, {
            scale: 1,
            ease: 'bounce.out',
            duration: 1,
        });
        
        var audio = new Audio('award.mp3');
        audio.play();
    });

    $(".openBox__congrats--overlay").dblclick(function() {
        $(".openBox__congrats--wrapper").addClass("animate__fadeOut");
        
        setTimeout(() => {
            $('.openBox__congrats--overlay').fadeOut("50");
            resetScrollingBox();
        }, 300); 
    });

    function startScrollingAnimation() {
        var itemWidth = 1000;
        var numItems = 300;
    
        let scrollingItems = [...Array(numItems)].map(() => {
            let randomIndex = Math.floor(Math.random() * boxItems.length);
            let randomItem = boxItems[randomIndex];
            return `<div class="openBoxScroll__wrapper">
                        <div class="openBox__case--item ${randomItem.type}" style="opacity: 0; transition: opacity 0.5s ease-in-out;">
                            <img src="./imgs/test.png" alt="${randomItem.name}" class="case__preview">
                        </div>
                    </div>`;
        });
    
        $('#scrollBarItem').html(scrollingItems.join(''));
    
        setTimeout(function() {
            $('.openBox__case--item').css('opacity', '1');
        }, 2550);
    
        var scrollItems = 14; 
        var scroll = scrollItems * itemWidth * -1;
    
        var audio = new Audio('sound.mp3');
        audio.play();
    
        $('#scrollBarItem').css({
            'transform': 'translateX(0px)', 
            'transition': 'transform 8s ease' 
        });
    
        setTimeout(function() {
            $('#scrollBarItem').css('transform', 'translateX(' + scroll + 'px)');
        }, 100);

        setTimeout(function() {
            var selectedItem = getSelectedItem();
    
            $('.openBox__name--content').text(selectedItem.find('img').attr('alt')); 
            $('.openBox__award--item').attr('class', 'openBox__award--item ' + selectedItem.attr('class').split(' ')[1]);
            $('.award__preview').attr('src', selectedItem.find('img').attr('src'));
        
            gsap.fromTo('.openBox__name--content, .openBox__award--item', {
                scale: 0,
            }, {
                scale: 1,
                ease: 'bounce.out',
                duration: 1,
            });
            var audio = new Audio('award.mp3');
            audio.play();
            $(".openBox__congrats--wrapper").removeClass("animate__fadeOut");
            $('.openBox__congrats--overlay').fadeIn("50");
        }, 8000);
    
    }

    function resetScrollingBox() {
        $('#scrollingBox').hide();
        $('#scrollBarItem').css('transform', 'translateX(0px)');
        $('.openBox__center').fadeIn("100");
    }    

    function getSelectedItem() {
        var itemWidth = $('.openBox__case--item').width(); // Get the actual item width
        var arrowPosition = $('.arrowHeader').offset().left + $('.arrowHeader').width() / 2;
        var firstItemPosition = $('.openBox__case--item').first().offset().left;
        var selectedIndex = Math.round((arrowPosition - firstItemPosition) / itemWidth);
        var selectedItem = $('.openBox__case--item').eq(selectedIndex);
    
        // console.log(`itemWidth: ${itemWidth}`);
        // console.log(`arrowPosition: ${arrowPosition}`);
        // console.log(`firstItemPosition: ${firstItemPosition}`);
        // console.log(`selectedIndex: ${selectedIndex}`);
    
        return selectedItem;
    }
    
        
            
})