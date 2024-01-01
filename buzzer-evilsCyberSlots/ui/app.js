let currentSlot = 1;
let direction = 'forward';

$(function() {
    const clickSound = new Audio('./sounds/click.mp3');
    const controlSound = new Audio('./sounds/control.mp3');
    controlSound.volume = .6;


    $(".cyber__bet--btn, .cyber__round--btn, .cyber__arrow--btn").on("click", function() {
        clickSound.play();
    });

    $(".cyber__start--btn").on("click", function() {
        $(this).toggleClass("controlled");
        controlSound.play();
    });

    function cycleSlots() {
        $(".cyber__slot--item.active").removeClass("active");

        $(".cyber__slot--item[data-slot='" + currentSlot + "']").addClass("active");
        
        if (direction === 'forward') {
            if (currentSlot === 24) {
                direction = 'backward';
                setTimeout(cycleSlots, 200);
            } else {
                currentSlot++;
                setTimeout(cycleSlots, 350);
            }
        } else {
            if (currentSlot === 1) {
                direction = 'forward';
                currentSlot++;
                setTimeout(cycleSlots, 350); 
            } else {
                currentSlot--;
                setTimeout(cycleSlots, 200);
            }
        }
    }
    
    setTimeout(() => {cycleSlots()}, 1450);
})