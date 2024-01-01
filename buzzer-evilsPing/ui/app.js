$(function() {
    openPingMenu(false)
    openManager(true)

    window.addEventListener('message', function(e) {
        let data = e.data

        switch(data.menu) {
            case 'ping':
                openPingMenu(data.toggle)
                break;

        }
    })

    function openPingMenu(status) {
        if (status) {
            $('#container').addClass('shadown-background')
            $('.ping__wrapper').fadeIn(100)        
        } else {
            $('#container').removeClass('shadown-background')
            $('.ping__wrapper').fadeOut(100)        
        }
    }

    function openManager(status) {
        if (status) {
            $('#container').addClass('shadown-background')
            $('.request__list--wrapper').fadeIn(100)        
        } else {
            $('#container').removeClass('shadown-background')
            $('.request__list--wrapper').fadeOut(100)        
        }
    }

    document.onkeyup = function (data) {
        if (data.which == 27) {
            $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
            return
        }
    };

    $('.police__ping').on("click", function () {
        $.post(`https://${GetParentResourceName()}/callping`, JSON.stringify({
            job: 'police'
        }), (retVal) => {
            if (retVal) {
                Swal.fire({
                    background: '#09272d',
                    title: 'Đã Gọi !',
                    text: 'Hãy chờ một lát để cảnh sát tới vị trí của bạn.',
                    icon: 'success',
                }).then(function() {
                    $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
                })
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Gọi Thất Bại',
                    text: 'Vui Lòng Đợi Một Phút Mỗi Lần Ping',
                    background: '#09272d',
                }).then(function() {
                    $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
                })
            }
        });
    });

    $('.ambulance__ping').on("click", function () {
        $.post(`https://${GetParentResourceName()}/callping`, JSON.stringify({
            job: 'ambulance'
        }), (retVal) => {
            if (retVal) {
                Swal.fire({
                    background: '#09272d',
                    title: 'Đã Gọi !',
                    text: 'Hãy chờ một lát để bác sĩ tới vị trí của bạn.',
                    icon: 'success',
                }).then(function() {
                    $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
                })
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Gọi Thất Bại',
                    text: 'Vui Lòng Đợi Một Phút Mỗi Lần Ping',
                    background: '#09272d',
                }).then(function() {
                    $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
                })
            }
        });
    });

    $('.mechanic__ping').on("click", function () {
        $.post(`https://${GetParentResourceName()}/callping`, JSON.stringify({
            job: 'mechanic'
        }), (retVal) => {
            if (retVal) {
                Swal.fire({
                    background: '#09272d',
                    title: 'Đã Gọi !',
                    text: 'Hãy chờ một lát để cứu hộ tới vị trí của bạn.',
                    icon: 'success',
                }).then(function() {
                    $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
                })
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Gọi Thất Bại',
                    text: 'Vui Lòng Đợi Một Phút Mỗi Lần Ping',
                    background: '#09272d',
                }).then(function() {
                    $.post(`http://${GetParentResourceName()}/close`, JSON.stringify({}))
                })
            }
        });
    });
})