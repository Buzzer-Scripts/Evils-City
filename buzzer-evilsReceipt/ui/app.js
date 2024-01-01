var invoiceList = [];
var currentInvoiceId = 0;

$(function() {    
    $('#taoCaNhan').click(function(e) {
        e.preventDefault();
        $('.receipt__wrapper').removeClass('animate__zoomIn').addClass('animate__zoomOut');
        
        setTimeout(function() {
            $('.receipt__wrapper').hide();
            $('.sendInvoices__wrapper').show().removeClass('animate__zoomOut').addClass('animate__zoomIn');
        }, 500);
    });
    
    $('#hoaDonCaNhan').click(function(e) {
        e.preventDefault();
        // $('.invoice__modal--wrapper').attr('data-invoice', 'personal');
        $('.receipt__wrapper').removeClass('animate__zoomIn').addClass('animate__zoomOut');
        
        setTimeout(function() {
            $('.receipt__wrapper').hide();
            $('#personal-invoice').show().removeClass('animate__zoomOut').addClass('animate__zoomIn');
        }, 500);
    });

    $('#hoaDonToChuc').click(function(e) {
        e.preventDefault();
        // $('.invoice__modal--wrapper').attr('data-invoice', 'society');
        $('.receipt__wrapper').removeClass('animate__zoomIn').addClass('animate__zoomOut');
        
        setTimeout(function() {
            $('.receipt__wrapper').hide();
            $('#society-invoice').show().removeClass('animate__zoomOut').addClass('animate__zoomIn');
        }, 500);
    });

    $('#close-sendInvoices').click(function(e) {
        e.preventDefault();
        $('.sendInvoices__wrapper').removeClass('animate__zoomIn').addClass('animate__zoomOut');
        
        setTimeout(function() {
            $('.sendInvoices__wrapper').hide();
            $('.receipt__wrapper').show().removeClass('animate__zoomOut').addClass('animate__zoomIn');
        }, 500);
    });

    $('#close-invoiceMenu').click(function(e) {
        e.preventDefault();
        $('#society-invoice').removeClass('animate__zoomIn').addClass('animate__zoomOut');
        
        setTimeout(function() {
            $('#society-invoice').hide();
            $('.receipt__wrapper').show().removeClass('animate__zoomOut').addClass('animate__zoomIn');
        }, 500);
    });
    
    $('#close-personalMenu').click(function(e) {
        e.preventDefault();
        $('#personal-invoice').removeClass('animate__zoomIn').addClass('animate__zoomOut');
        
        setTimeout(function() {
            $('#personal-invoice').hide();
            $('.receipt__wrapper').show().removeClass('animate__zoomOut').addClass('animate__zoomIn');
        }, 500);
    });

    function calculateVat(price) {
        return price * 0.1;
    }
    
    function calculateTotalAmount(price) {
        return price + calculateVat(price);
    }
    
    function getDate() {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        return dd + '/' + mm + '/' + yyyy;
    }
    
    function getTime() {
        var today = new Date();
        var hh = String(today.getHours()).padStart(2, '0');
        var mm = String(today.getMinutes()).padStart(2, '0');
        var ss = String(today.getSeconds()).padStart(2, '0');
        return hh + ':' + mm + ':' + ss;
    }

    $(".sendInvoices__action--btn").click(function() {
        var itemText = $("#itemText").val().trim();
        var priceText = $("#priceText").val().trim();
        var noteText = $("#noteText").val().trim();
    
        if(itemText && priceText && noteText) {
            currentInvoiceId++;
            var invoiceId = currentInvoiceId.toString().padStart(3, '0');
    
            var newInvoiceItemPersonal = {
                invoiceId: invoiceId,
                role: 'sender',
                type: 'personal',
                from: 'CrisNguyen',
                to: 'HwanJr',
                itemContent: itemText,
                amount: priceText,
                status: 'due',
                sentDate: getDate(),
                sentTime: getTime(),
                dueDate: getDate(),
                dueTime: getTime(),
                vatPercent: '10',
                vat: calculateVat(priceText),
                totalAmount: calculateTotalAmount(priceText),
                note: noteText,
                html: createInvoiceItem(invoiceId, 'sender', 'CrisNguyen', itemText, priceText, 'due')
            };
    
            var newInvoiceItemSociety = {
                invoiceId: invoiceId,
                role: 'receiver',
                type: 'society',
                from: 'HwanJr',
                to: 'CrisNguyen',
                itemContent: itemText,
                amount: priceText,
                status: 'due',
                sentDate: getDate(),
                sentTime: getTime(),
                dueDate: getDate(),
                dueTime: getTime(),
                vatPercent: '10',
                vat: calculateVat(priceText),
                totalAmount: calculateTotalAmount(priceText),
                note: noteText,
                html: createInvoiceItem(invoiceId, 'receiver', 'HwanJr', itemText, priceText, 'due')
            };
    
            invoiceList.push(newInvoiceItemPersonal, newInvoiceItemSociety);
            // invoiceList.push();            
    
            refreshInvoiceList();
    
            $("#itemText").val('');
            $("#priceText").val('');
            $("#noteText").val('');
        } else {
            alert("Vui lòng điền đầy đủ thông tin vật phẩm và giá phạt.");
        }
    });

    function createInvoiceItem(invoiceId, role, name, item, amount, status) {
        var statusText = '';
    
        switch (status) {
            case 'due':
                statusText = 'đến hạn';
                break;
            case 'paid':
                statusText = 'đã thanh toán';
                break;
            case 'cancel':
                statusText = 'đã hủy';
                break;
            case 'autopaid':
                statusText = 'tt tự động';
                break;
            default:
                statusText = 'không xác định';
        }
    
            var invoiceItem = `
                <div class="invoice__menu--itemWrapper">
                    <div class="invoice__menu--listItem listItem__content invoice-id" data-invoice-id="${invoiceId}">${invoiceId}</div>
                    <div class="invoice__menu--listItem" id="invoice-status">
                        <div class="status__badge ${status}">
                            <img src="./imgs/${status}.png" alt="" class="status__badge--img">
                            <div class="status__badge--content">${statusText}</div>
                        </div>
                    </div>
                    <div class="invoice__menu--listItem listItem__content" id="invoice-${role}">${name}</div>
                    <div class="invoice__menu--listItem listItem__content" id="invoice-item">${item}</div>
                    <div class="invoice__menu--listItem listItem__content" id="invoice-amount">$${amount}</div>
                    <div class="invoice__menu--listItem">
                        <div class="invoice__menu--listBtn invoice-view" data-target="#showInvoiceModal${invoiceId}" data-invoiceId="${invoiceId}" data-role="${role}">xem</div>
                    </div>
                </div>
            `;
        
        return invoiceItem;
    }
    
    function refreshInvoiceList() {
        $("#personal-list").empty();
        $("#society-list").empty();
    
        invoiceList.forEach(function(invoice) {
            if(invoice.role === 'sender') {
                $("#personal-list").append(invoice.html);
            } else {
                $("#society-list").append(invoice.html);
            }
        });
    }
    
    refreshInvoiceList();

    function createInvoiceModal(invoice) {
        console.log(invoice.role, invoice.status, invoice.type);
        var modalHtml = `
            <div class="invoice__modal--overlay" style="display: none;" id="showInvoiceModal${invoice.invoiceId}">
                <div class="invoice__modal--wrapper animate__animated animate__fadeInDown">
                    <img src="./imgs/closeIcon.png" alt="" class="close__icon" id="close-invoiceModal">
                    <div class="invoice__modal--header">
                        <div class="invoice__modal--header-content">Invoice <span>#${invoice.invoiceId}</span></div>
                        <div class="status__badge ${invoice.status}">
                            <img src="./imgs/${invoice.status}.png" alt="" class="status__badge--img">
                            <div class="status__badge--content">${getStatusText(invoice.status)}</div>
                        </div>
                    </div>
                    <div class="invoice__modal--item">
                        <div class="invoice__modal--sendContent">
                            <div class="invoice__modal--sendContent-header">Đã gửi:</div>
                            <div class="invoice__modal--sendContent-content">${invoice.sentDate}</div>
                            <div class="invoice__modal--sendContent-content">${invoice.sentTime}</div>
                        </div>
                        <div class="invoice__modal--sendContent">
                            <div class="invoice__modal--sendContent-header">Hạn:</div>
                            <div class="invoice__modal--sendContent-content">${invoice.dueDate}</div>
                            <div class="invoice__modal--sendContent-content">${invoice.dueTime}</div>
                        </div>
                        <div class="invoice__modal--sendContent">
                            <div class="sendContent__wrapper">
                                <div class="invoice__modal--sendContent-header">Từ:</div>
                                <div class="invoice__modal--sendContent-content">${invoice.from}</div>
                            </div>
                            <div class="sendContent__wrapper">
                                <div class="invoice__modal--sendContent-header">Đến:</div>
                                <div class="invoice__modal--sendContent-content">${invoice.to}</div>
                            </div>
                        </div>
                    </div>
                    <div class="split__bar"></div>
                    <div class="invoice__modal--item www">
                        <div class="invoice__modal--priceContent">
                            <div class="invoice__modal--priceContent-content" id="itemContent">${invoice.itemContent}</div>
                            <div class="invoice__modal--priceContent-content price" id="itemPrice">$${invoice.amount}</div>
                        </div>
                        <div class="invoice__modal--priceContent">
                            <div class="invoice__modal--priceContent-content">Tổng trước thuế</div>
                            <div class="invoice__modal--priceContent-content price" id="itemSubTotal">$${invoice.amount}</div>
                        </div>
                        <div class="invoice__modal--priceContent">
                            <div class="priceContent__wrapper">
                                <div class="invoice__modal--priceContent-content">VAT</div>
                                <div class="invoice__modal--priceContent-content vat">(${invoice.vatPercent}%)</div>
                            </div>
                            <div class="invoice__modal--priceContent-content price" id="itemVat">$${invoice.vat}</div>
                        </div>
                    </div>
                    <div class="split__bar xxx"></div>
                    <div class="invoice__total--item">
                        <div class="invoice__total--content">Tổng cộng</div>
                        <div class="invoice__total--content" id="totalAmount">$${invoice.totalAmount}</div>
                    </div>
                    <div class="invoice__modal--action pay__action" style="display: ${invoice.role === 'receiver' && invoice.status === 'due' && invoice.type === 'personal' ? 'flex' : 'none'};">
                        <div class="invoice__modal--payContent">thanh toán</div>
                        <div class="invoice__modal--payContent" id="payAmount">$${invoice.amount}</div>
                    </div>
                    <div class="invoice__modal--action delete__invoice" style="display: ${invoice.role === 'sender' && invoice.status === 'due' && invoice.type === 'society' ? 'flex' : 'none'};">hủy hóa đơn</div>
                    <div class="invoice__modal--action cancel__invoice" style="display: ${invoice.status === 'cancel' ? 'flex' : 'none'};">đã hủy hóa đơn</div>
                    <div class="invoice__modal--noteWrapper">
                        <div class="invoice__modal--noteHeader">Ghi chú:</div>
                        <div class="invoice__modal--noteContent" id="invoiceNote">${invoice.note}</div>
                    </div>
                </div>
            </div>
        `;
    
        return modalHtml;
    }
    
    function getStatusText(status) {
        var statusText = '';
        switch (status) {
            case 'due':
                statusText = 'đến hạn';
                break;
            case 'paid':
                statusText = 'đã thanh toán';
                break;
            case 'cancel':
                statusText = 'đã hủy';
                break;
            case 'autopaid':
                statusText = 'tt tự động';
                break;
            default:
                statusText = 'không xác định';
        }
        return statusText;
    }    
    
    $(document).on('click', '.invoice-view', function(e) {
        e.preventDefault();

        let invoiceId = $(this).attr("data-invoiceId");
        let role = $(this).attr("data-role");

        console.log(invoiceList);
        console.log(invoiceId);
        var invoice = invoiceList.find(function(invoice) {
            return invoice.invoiceId === invoiceId && invoice.role === role;
        });
        console.log(role)

        var modalHtml = createInvoiceModal(invoice);

        console.log(invoice);

        $("#container").append(modalHtml);

        $("#showInvoiceModal" + invoiceId).fadeIn("100");
    });    

    $(document).on('click', '#close-invoiceModal', function(e) {
        e.preventDefault();

        let modal = $(this).closest('.invoice__modal--overlay');
    
        modal.find('.invoice__modal--wrapper').removeClass('animate__fadeInDown').addClass('animate__fadeOutUp');
    
        setTimeout(function() {
            modal.fadeOut("100");
            modal.find('.invoice__modal--wrapper').removeClass('animate__fadeOutUp').addClass('animate__fadeInDown');
        }, 500);
    });
    
    
    $(document).on('click', '.delete__invoice', function(e) {
        e.preventDefault();
        
        var invoiceId = $(this).closest('.invoice__modal--overlay').attr('id').replace('showInvoiceModal', '');
        
        invoiceList.forEach(function(invoiceItemAndModal) {
            if(invoiceItemAndModal.invoice.invoiceId === invoiceId) {
                invoiceItemAndModal.invoice.status = 'cancel';
                
                $(`#showInvoiceModal${invoiceId} .cancel__invoice`).show();
                $(`#showInvoiceModal${invoiceId} .delete__invoice`).hide();
                $(`#showInvoiceModal${invoiceId} .pay__action`).hide();
            }
        });
    });
    
    $(document).on('click', '.pay__action', function(e) {
        e.preventDefault();
        
        var invoiceId = $(this).closest('.invoice__modal--overlay').attr('id').replace('showInvoiceModal', '');
        
        invoiceList.forEach(function(invoiceItemAndModal) {
            if(invoiceItemAndModal.invoice.invoiceId === invoiceId) {
                invoiceItemAndModal.invoice.status = 'paid';
                
                $(`#showInvoiceModal${invoiceId} .pay__action`).hide();
                $(`#showInvoiceModal${invoiceId} .delete__invoice`).hide();
                $(`#showInvoiceModal${invoiceId} .cancel__invoice`).hide();
            }
        });
    });
       
    // $('#searchPersonalInput').on('input', function() {
    //     
    //     var searchValue = $(this).val().toLowerCase();
        
    //    
    //     var filteredPersonalInvoices = personalInvoices.filter(invoice => invoice.id.toString().includes(searchValue) || invoice.sender.toLowerCase().includes(searchValue));
        
    //
    //     $('#personal-invoice .invoice__menu--listWrapper').empty();
        
    //   
    //     filteredPersonalInvoices.forEach(invoice => {
    //         $('#personal-invoice .invoice__menu--listWrapper').append(createInvoiceHTML('personal', invoice));
    //     });
    // });
    
    // $('#searchSocietyInput').on('input', function() {
    //    
    //     var searchValue = $(this).val().toLowerCase();
        
    //  
    //     var filteredSocietyInvoices = societyInvoices.filter(invoice => invoice.id.toString().includes(searchValue) || invoice.receiver.toLowerCase().includes(searchValue));
        
    //  
    //     $('#society-invoice .invoice__menu--listWrapper').empty();
        
    // 
    //     filteredSocietyInvoices.forEach(invoice => {
    //             $('#society-invoice .invoice__menu--listWrapper').append(createInvoiceHTML('society', invoice));
    //     });
    // });   

    // function updateStatistics() {
    //   
    //     var societyInvoices = invoices.society;
    
    //     var totalInvoices = societyInvoices.length;
    //     var paidInvoices = societyInvoices.filter(invoice => invoice.status === 'paid' || invoice.status === 'autopaid');
    //     var unpaidInvoices = societyInvoices.filter(invoice => invoice.status === 'due');
    
    //     var totalIncome = paidInvoices.reduce((total, invoice) => total + parseFloat(invoice.amount.slice(1)), 0);
    //     var unpaidInvoicesCount = unpaidInvoices.length;
    //     var awaitedIncome = unpaidInvoices.reduce((total, invoice) => total + parseFloat(invoice.amount.slice(1)), 0);
    
    //    
    //     $('#totalInvoices').text(totalInvoices);
    //     $('#totalIncome').text(`$${totalIncome}`);
    //     $('#unpaidInvoices').text(unpaidInvoicesCount);
    //     $('#awaitedInvoices').text(`$${awaitedIncome}`);
    // }
    
    // updateStatistics();

    // function payInvoice(id) {
    // 
    //     var personalInvoice = invoices.personal.find(invoice => invoice.id === id);
    //     if (!personalInvoice) {
    //         console.error('Could not find invoice with ID: ' + id);
    //         return;
    //     }
    
    //   
    //     personalInvoice.status = 'paid';
    //     personalInvoice.statusContent = 'đã thanh toán';
    
    //  
    //     var societyInvoice = invoices.society.find(invoice => invoice.id === id);
    //     if (societyInvoice) {
    //         societyInvoice.status = 'paid';
    //         societyInvoice.statusContent = 'đã thanh toán';
    //     }
    
    //  
    //     updateStatistics();
    // } 
    

     
});