var bankInfos = {};
var cache;

$(function() {
    toggle(true)
    window.addEventListener('message', function(event) {
        let data = event.data

        switch (data.action) {
            case 'open':
                bankInfos = data.bankinfo
                toggle(true)
                break;
            case 'close':
                toggle(false)
                break;
            case 'notify':

                break;
        }
    })
    $('#inputId-wrapper').hide();
    // $('#selectCoin-wrapper').hide();
    // $('#selectBank-wrapper').hide();
    $('#bankInfo-wrapper').show();
    $('.check').hide();
    $('.idWrapper__btn').on('click', function() {
        const id = $('#idInput').val();
        const btnText = $(this).text();
        if (btnText === 'kiểm tra id') {
            $.post(`https://${GetParentResourceName()}/checkID`, JSON.stringify({
                id: id,
            }), (retVal) => {
                if (retVal) {
                    cache = retVal

                    $('#showNameInput').val(cache.name);
                    $('.check').show();
                    $(this).text('tiếp tục');
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Không hợp lệ !',
                        text: 'ID Không hợp lệ hoặc người chơi không online !',
                        background: '#09272d',
                    })
                }
            });
        } else if (btnText === 'tiếp tục') {
            if (cache) {
                if (cache.id != cache.checker) {
                    Swal.fire({
                        title: 'Không Phải ID Của Bạn',
                        text: `Bạn có chắc muốn nạp vào ID này ?!`,
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#3085d6',
                        cancelButtonColor: '#d33',
                        confirmButtonText: 'Đồng Ý',
                        cancelButtonText: "Từ Chối",
                        background: '#09272d',
                    }).then((result) => {
                        if (result.isConfirmed) {
                            $('#inputId-wrapper').hide();
                            $('#selectBank-wrapper').show();
                        }
                    })
                } else {
                    $('#inputId-wrapper').hide();
                    $('#selectBank-wrapper').show();
                }
            }
        }
    });

    $('.selectBank__item').on('click', function() {
        var selectedBankInfo = $(this).data('bank-info');
        var bankInfo = bankInfos[selectedBankInfo];
        

        if (!bankInfo.active) {
            Swal.fire({
                icon: 'error',
                title: 'Bảo Trì...',
                text: 'Phương thức nạp này hiện đang tắt!',
                background: '#09272d',
            })
            return
        }
        if (bankInfo.auto) {
            $('.autobank').text('TỰ ĐỘNG')
        } else {
            $('.autobank').text('DUYỆT CHẬM')
        }

        if (bankInfo.mbbank) {
            $('#bankInfo-wrapper .qr__logo').addClass("mblogo");
        } else {
            $('#bankInfo-wrapper .qr__logo').removeClass("mblogo");
        }
        
        $('.payid').text(`NAP ${cache.id}`)
        $('.stk').text(bankInfo.accountNumber)
        $('.owner').text(bankInfo.accountName)

        $('#bankInfo-wrapper .qr__logo').attr('src', bankInfo.image);
        $('#bankInfo-wrapper .bankInfo__content--header div:first-child').text(bankInfo.header1);
        $('#bankInfo-wrapper .bankInfo__content--header div:last-child').html(bankInfo.header2);
        $('#bankInfo-wrapper .bankInfo__content--eles:first-child div:last-child').text(bankInfo.accountNumber);
        $('#bankInfo-wrapper .bankInfo__content--eles:last-child div:last-child').text(bankInfo.accountName);

        $('#selectBank-wrapper').hide();
        $('#bankInfo-wrapper').show();
    });

    $('.returnBack__img').click(function() {
        var currentWrapperId = $(this).parent().attr('id');
        navigateBack(currentWrapperId);
    });
    
    function navigateBack(currentWrapperId) {
        var previousWrapperId;
        switch (currentWrapperId) {
            case 'bankInfo-wrapper':
                previousWrapperId = 'selectBank-wrapper';
                break;
            case 'selectBank-wrapper':
                previousWrapperId = 'inputId-wrapper';
                $('#idInput').val('');
                $('#showNameInput').val('');
                $('.check').hide();
                $('.idWrapper__btn').text('kiểm tra id');
                break;
            default:
                previousWrapperId = 'inputId-wrapper';
                break;
        }
    
        $('#' + currentWrapperId).hide();
        $('#' + previousWrapperId).show();
    };   
    
    $('.close__icon').on('click', function() {
        $.post(`https://${GetParentResourceName()}/close`)
    });
    
    $('input[name="idInput"]').on('input', function() {
        $('#showNameInput').val('');
        $('.check').hide();
        $('.idWrapper__btn').text('kiểm tra id');
    }); 

    function toggle(bool) {
        if (bool) {
            $('#container').fadeIn(100)
            $('#idInput').val('');
            $('#showNameInput').val('');
            $('.check').hide();
            $('.idWrapper__btn').text('kiểm tra id');
            $('#bankInfo-wrapper').hide();
            $('#selectBank-wrapper').hide();
            $('#inputId-wrapper').show();
        } else {
            $('#container').fadeOut(100)
            cache = undefined;
        }
    }
});
