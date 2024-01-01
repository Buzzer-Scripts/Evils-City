$(function() {
    window.addEventListener('message', function(e) {
        let data = e.data;

        if (data.active) {
            $('body').show();
            onStart();
        };
    });

    function onStart() {
        $.getJSON('./langs.json', function(data) {
            const translations = data[lang];
    
            if (translations) {
                $('.modal__header').text(translations['modal__header']);
                const iconHTML = '<i class="fa-solid fa-face-sad-cry" style="color: #ffffff;"></i>';
                const contentWithIcon = iconHTML + " " + translations['modal__content_1'];
                $('.modal__content:eq(0)').html(contentWithIcon);            
                $('.modal__content:eq(1)').text(translations['modal__content_2']);
            }
    
            const autoDismissTime = 5 * 60;
            let timeRemaining = autoDismissTime;
            let interval;
            let leaveTimeout;
    
            const clearLeaveTimeout = () => {
                if (leaveTimeout) {
                    clearTimeout(leaveTimeout);
                    leaveTimeout = null;
                }
            };
    
            const updateContent = () => {
                const seconds = timeRemaining % 60;
                const autoDismissText = `${translations['auto_dismiss']} ${seconds < 10 ? `0${seconds}` : `${seconds}`}s`;
                return autoDismissText;
            };
    
            $('.button').on('mouseenter', function() {
                const $btn = $(this);
                clearLeaveTimeout();
                $btn.attr('data-content', updateContent()).addClass("active").addClass(lang);
            });
    
            $('.button').on('mouseleave', function() {
                const $btn = $(this);
                $btn.removeClass("active").removeClass(lang);
                clearLeaveTimeout();
                leaveTimeout = setTimeout(function() {
                    $btn.addClass('active').addClass(lang).attr('data-content', updateContent());
                }, 3500);
            });
    
            interval = setInterval(() => {
                timeRemaining--;
                if ($('.button').hasClass('active')) {
                    $('.button').attr('data-content', updateContent());
                }
    
                if (timeRemaining <= 0) {
                    clearInterval(interval);
                    $('.button').removeClass('active').removeClass(lang);
                }
            }, 1000);
    
            setTimeout(function() {
                $('.button').addClass('active').addClass(lang).attr('data-content', updateContent());
            }, 3500);
        });
    };
});