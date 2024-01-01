let progressObj = {};
let startPercentage = 0;
let targetPercentage = 0;
let animationInProgress = false;
let check = false
let onCancel = false

$(function() {
    progressObj.Progress = function(data) {
        onCancel = false
        startPercentage = 0;
        targetPercentage = 0;
        animationInProgress = false;
        check = false
        $(".progressBar__container").css({"display": "block", "bottom": "-10vh"});
        $(".progressBar__title").text(data.label);
        setProgress(0);
        const duration = data.duration;
        $(".progressBar__container").animate({
            bottom: '2.6vh',
            opacity: 1
        }, 500, () => {
            setTargetProgress(100, duration, false, () => {
                startPercentage = 0;
            });
        });
    };
    
    progressObj.ProgressCancel = function() {
        onCancel = true
        $(".progressBar__container").css({"display": "block"});
        $(".progressBar__title").text("đã hủy");
        setProgress(100);
        setTimeout(() => {
            $(".progressBar__container").animate({
                bottom: "-10vh",
                opacity: 0
            }, 500, () => {
                $(".progressBar__container").css({"display": "none"});
                setTargetProgress(0);
                startPercentage = 0;
                check = true;
                targetPercentage = 0
            });
        }, 100);
    };
    
    function updateProgressTextPosition() {
        const progressText = $(".progress__text--anim");
        const progressArrow = $(".arrow");
        const progressItems = $(".progress__value");
        let lastFilledItem = null;

        progressItems.each(function () {
            if (parseFloat($(this).attr("fill-opacity")) === 1) {
                lastFilledItem = this;
            }
        });
        
        if (lastFilledItem) {
            const rect = lastFilledItem.getBoundingClientRect();
            const parentRect = lastFilledItem.parentElement.getBoundingClientRect();
            const leftPos = rect.left - parentRect.left + rect.width / 2;
            progressText.css("left", `${leftPos}px`);
            progressArrow.css("left", `${leftPos}px`); // Update arrow position
        } else {
            progressText.css("left", "0");
            progressArrow.css("left", "0"); // Update arrow position
        }
    }
    
    function setProgress(percentage, instant) {
        const progressItems = $(".progress__value");
        const progressText = $(".progress__text--anim");
        const totalItems = progressItems.length;
        const itemsToFill = Math.round((percentage / 100) * totalItems);
    
        progressItems.each(function(index) {
            if (index < itemsToFill) {
                $(this).attr("fill-opacity", "1");
            } else {
                $(this).attr("fill-opacity", "0.24");
            }
        });
    
        progressText.text(`${percentage.toFixed(0)}%`);
        updateProgressTextPosition();
    }
    
    function animateProgressWithDuration(duration, startTime, callback, instant) {
        if (!onCancel) {
            const currentTime = new Date().getTime();
            const elapsedTime = currentTime - startTime;
            const newPercentage = instant ? 100 : (elapsedTime / duration) * 100;
            if ((newPercentage >= targetPercentage || instant) && animationInProgress && !check) {
                setProgress(targetPercentage, instant);
                setTimeout(() => {
                    $(".progressBar__container").animate({
                        bottom: '-10vh',
                        opacity: 0
                    }, 500, () => {
                        $(".progressBar__container").css({"display": "none"});
                        setTargetProgress(0);
                        $.post("http://buzzer-progressBar/FinishAction", JSON.stringify({}));
                        check = true;

                        targetPercentage = 0
                    });
                }, 100);
                animationInProgress = false;
                if (callback) {
                    callback();
                }
                return;
            }
            
            if (newPercentage <= 100) {
                startPercentage = newPercentage;
                setProgress(newPercentage);
                requestAnimationFrame(() => animateProgressWithDuration(duration, startTime, callback, instant));
            }
        }
    }
    
    function setTargetProgress(percentage, duration, instant, callback) {
        targetPercentage = percentage;
        if (!animationInProgress) {
            animationInProgress = true;
            const startTime = new Date().getTime();
            requestAnimationFrame(() => animateProgressWithDuration(duration || 0, startTime, callback, instant));
        } else {
            animationInProgress = false;
        }
    }

    window.addEventListener("message", function(e) {
        switch(e.data.action) {
            case 'progress':
                progressObj.Progress(e.data);
                break;
            case 'cancel':
                progressObj.ProgressCancel();
                break;
            default:
                break;
        }
    });

    // Gọi hàm updateProgressTextPosition khi trang tải xong
    $(document).ready(updateProgressTextPosition);

    // Gọi hàm updateProgressTextPosition khi thay đổi kích thước cửa sổ
    $(window).resize(updateProgressTextPosition);
});
