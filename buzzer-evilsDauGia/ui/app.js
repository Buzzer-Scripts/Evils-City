$(function() {
    $('#inputPrice').on('keypress', function(e) {
        // ấn enter
        if (e.which == 13) {
            $('.player__modal--overlay').fadeIn("100");
            $('#confirmModal').show().addClass('animate__zoomIn').removeClass('animate__zoomOut');

            let inputValue = $(this).val();
            let formattedValue = Number(inputValue).toLocaleString('en-US', {style: 'currency', currency: 'USD'});
            $('.player__modal--inputPrice').text(formattedValue);
            $('.player__modalPrice--price').text(formattedValue);
        }
    });

    $('#close-confirmModal, #cancelAction').on('click', function() {
        $('#confirmModal').removeClass('animate__zoomIn').addClass('animate__zoomOut');
        setTimeout(function() {
            $('.player__modal--overlay').fadeOut("100");
            $('#confirmModal').hide();
        }, 500);
    });
});