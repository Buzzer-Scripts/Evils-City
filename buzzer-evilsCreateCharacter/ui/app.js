var isLocked = {};
var isLocked2 = false; 
let error = false;

$(function() {
    toggleUI(false);
    $(".create__genCharacter--wrapper").hide();
    $(".create__headCharacter--wrapper").hide();
    $(".create__bodyCharacter--wrapper").hide();
    $(".create__headCharacter--matSection").hide();
    $(".create__headCharacter--muiSection").hide();
    $(".create__headCharacter--moiSection").hide();
    $(".create__headCharacter--longMaySection").hide();
    $(".create__headCharacter--maHamCamSection").hide();
    $(".create__headCharacter--khuonMatSection").hide();
    $(".create__headCharacter--trangDiemSection").hide();
    $(".create__headCharacter--khacSection").hide();
    var svg = $('.choose__momDad--face');
    var paths = svg.find('path');
    
    svg.on('mousemove', function(event) {
        if (isLocked2) return;
    
        var svgRect = this.getBoundingClientRect();
    
        var mouseX = event.clientX - svgRect.left;
    
        var progress = Math.min(Math.max(mouseX / svgRect.width, 0), 1).toFixed(2);
    
        var currentPathIndex = Math.round(progress * paths.length);
    
        paths.each(function(index, path) {
            if (index < currentPathIndex) {
                $(path).removeClass('mom-color').addClass('dad-color');
            } else {
                $(path).removeClass('dad-color').addClass('mom-color');
            }
        });

        const value = currentPathIndex * 100 / paths.length;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "face_md_weight", value: value}));

    });
    
    svg.on('click', function() {
        isLocked2 = !isLocked2;
        if (isLocked2) {
            $(this).addClass('locked');
        } else {
            $(this).removeClass('locked');
        }
    });
    
    function getProgressFromEvent(svgElement, event) {
        var boundingRect = svgElement.getBoundingClientRect();
        var width = boundingRect.width;
        var offsetX = event.clientX - boundingRect.left;
        return (offsetX / width) * 100;
    };
    
    $('.progressbar').on('mousemove', function(event) {
        var svgId = $(this).attr('id');
        if (!isLocked[svgId]) {
            var progress = getProgressFromEvent(this, event);
            updateProgressBarColors(svgId, progress);
            console.log(progress);
        }
    });
    
    function updateProgressBarColors(svgId, progressValue) {
        var svg = $('#' + svgId);
        var paths = svg.find('path');
        var totalPaths = paths.length;
        
        paths.each(function(index, path) {
            if (index < Math.floor(totalPaths * (progressValue / 100))) {
                $(path).css('fill', '#00D6F3');
            } else {
                $(path).css('fill', '#646464');
            }
        });
    };    

    function handleProgressBarClick(event) {
        var svgId = $(this).attr('id');
        
        var progress = getProgressFromEvent(this, event);
        let value = progress / 100;

        if (isLocked[svgId]) {
            isLocked[svgId] = false;
            $(this).css('cursor', 'pointer');
            $(this).css('outline', 'none');
        } else {
            isLocked[svgId] = true;
        }

        switch (svgId) {
            case "doMin":
                // $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eye_size", value : value }));
                break;
            case "tanNhang":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "moles_1", value : value }));
                break;
            case "kickCoMat": 
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eye_squint", value : value }));
                break;
            case "doMoMat":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eye_squint", value : value }));
                break;
            case "doCaoMui":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "nose_1", value : value }));
                break;
            case "chieuRongMui":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "nose_2", value : value }));
                break;
            case "chieuDaiMui":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "nose_3", value : value }));
                break;
            case "songMui":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "nose_4", value : value }));
                break;
            case "dauMui":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "nose_5", value : value }));
                break;
            case "doGayMui":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "nose_6", value : value }));
                break;
            case "doDayMoi":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "lip_thickness", value : value }));
                break;
            case "doDamSonMoi":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "lipstick_1", value : value }));
                break;
            case "doCaoLongMay":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eyebrows_1", value : value }));
                break;
            case "doSauLongMay":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eyebrows_2", value : value }));
                break;
            case "doDayLongMay":
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eyebrows_3", value : value }));
                break;
            case "doDaiHam":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "jaw_1", value : value }));
                break;
            case "chieuRongHam":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "jaw_2", value : value }));
                break;
            case "chieuDaiCam":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "chin_1", value : value }));
                break;
            case "chieuRongCam":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "chin_2", value : value }));
                break;
            case "doSauCam":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "chin_3", value : value }));
                break;
            case "doSauRanhGiuaCam":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "chin_4", value : value }));
                break;
            case "doDayRau":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "beard_1", value : value }));
                break;
            case "mucDoVetTham":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "blemishes_1", value : value }));
                break;
            case "mucDoNepNhan":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "wrinkle_thickness", value : value }));
                break;
            case "doDayTrangDiem":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "makeup_1", value : value }));
                break;
            case "mucDoTanNhang":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "moles_1", value : value }));
                break;
            case "mucDoMaHong":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "blush_1", value : value }));
                break;
            case "doCaoGoMa":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "cheeks_1", value : value })); 
                break;
            case "chieuRongGoMa":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "cheeks_2", value : value }));
                break;
            case "doHopGoMa":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "cheeks_3", value : value }));
                break;
            case "kichThuocCo":
                value = value*2.0 - 1.0;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "neck_thickness", value : value }));
                break;
            case "doMoLongNguc":
                value = value * 10;
                $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "chest_1", value : value }));
                break;
            default:
                break;
        }
    };
    
    $("#doMin, #tanNhang, #kickCoMat, #doMoMat, #doCaoMui, #chieuRongMui, #chieuDaiMui, #songMui, #dauMui, #doGayMui, #doDayMoi, #doDayMoi, #doDamSonMoi, #doCaoLongMay, #doSauLongMay, #doDayLongMay, #doDaiHam, #chieuRongHam, #chieuDaiCam, #chieuRongCam, #doSauCam, #doSauRanhGiuaCam, #doDayRau, #mucDoVetTham, #mucDoNepNhan, #doDayTrangDiem, #mucDoTanNhang, #mucDoMaHong, #doCaoGoMa, #chieuRongGoMa, #doHopGoMa, #kichThuocCo, #doMoLongNguc").on("click", handleProgressBarClick);

    $("#genBtn").addClass('active');

    // Handle click event for genBtn
    $("#genBtn").click(function(){
        $(".create__navbar--item").removeClass('active');
        $(this).addClass('active');
        $(".create__genCharacter--wrapper").show();
        $(".create__headCharacter--wrapper").hide();
        $(".create__bodyCharacter--wrapper").hide();
        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "tabchange" }));
        $.post("https://buzzer-evilsCreateCharacter/set_cam", JSON.stringify({ view : "body" }));
    });

    // Handle click event for headBtn
    $("#headBtn").click(function(){
        $(".create__navbar--item").removeClass('active');
        $(".create__headCharacter--navbarItem").removeClass('active'); 
        $(this).addClass('active');
        $(".create__genCharacter--wrapper").hide();
        $(".create__headCharacter--wrapper").show();
        $(".create__bodyCharacter--wrapper").hide();
        
        // Reset to default
        hideAllSections();
        $("#matBtn").addClass('active');
        $(".create__headCharacter--matSection").show();
        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "tabchange" }));
        $.post("https://buzzer-evilsCreateCharacter/set_cam", JSON.stringify({ view : "head" }));
    });

    // Handle click event for bodyBtn
    $("#bodyBtn").click(function(){
        $(".create__navbar--item").removeClass('active');
        $(this).addClass('active');
        $(".create__genCharacter--wrapper").hide();
        $(".create__headCharacter--wrapper").hide();
        $(".create__bodyCharacter--wrapper").show();

        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "tabchange" }));
        $.post("https://buzzer-evilsCreateCharacter/set_cam", JSON.stringify({ view : "body" }));
    });

    $(".create__genCharacter--random").on("click", function() {
        $.post("https://buzzer-evilsCreateCharacter/random_data", JSON.stringify({}));
        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "panelbuttonclick" }));
    });

    $(".create__genCharacter--actionItem").on("click", function() {
        $.post("https://buzzer-evilsCreateCharacter/reset_data", JSON.stringify({}));
        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "panelbuttonclick" }));
    });

    $("#matBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--matSection").show();
    });
    
    // Handle click event for muiBtn
    $("#muiBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--muiSection").show();
    });

    // Handle click event for moiBtn
    $("#moiBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--moiSection").show();
    });

    // Handle click event for longMayBtn
    $("#longMayBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--longMaySection").show();
    });

    // Handle click event for maHamCamBtn
    $("#maHamCamBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--maHamCamSection").show();
    });

    // Handle click event for khuonMatBtn
    $("#khuonMatBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--khuonMatSection").show();
    });

    // Handle click event for trangDiemBtn
    $("#trangDiemBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--trangDiemSection").show();
    });

    // Handle click event for khacBtn
    $("#khacBtn").click(function(){
        $(".create__headCharacter--navbarItem").removeClass('active');
        $(this).addClass('active');
        hideAllSections();
        $(".create__headCharacter--khacSection").show();
    });
    
    // trigger click event for matBtn on page load
    $("#matBtn").trigger('click');
    
    function hideAllSections() {
        $(".create__headCharacter--matSection").hide();
        $(".create__headCharacter--muiSection").hide();
        $(".create__headCharacter--moiSection").hide();
        $(".create__headCharacter--longMaySection").hide();
        $(".create__headCharacter--maHamCamSection").hide();
        $(".create__headCharacter--khuonMatSection").hide();
        $(".create__headCharacter--trangDiemSection").hide();
        $(".create__headCharacter--khacSection").hide();
        hideAllPickers();
    };

    function hideAllPickers() {
        $(".colorPicker__wrapper").removeClass('showChooseMenu');
    }

    $("#openLipStick1").click(function() {
        hideAllPickers();
        $("#lipStick1-wrapper").addClass('showChooseMenu');
    });

    $("#openLipStick2").click(function() {
        hideAllPickers();
        $("#lipStick2-wrapper").addClass('showChooseMenu');
    });

    $("#openEyeBrow1").click(function() {
        hideAllPickers();
        $("#eyeBrow1-wrapper").addClass('showChooseMenu');
    });

    $("#openEyeBrow2").click(function() {
        hideAllPickers();
        $("#eyeBrow2-wrapper").addClass('showChooseMenu');
    });

    $("#openRau1").click(function() {
        hideAllPickers();
        $("#rau1-wrapper").addClass('showChooseMenu');
    });

    $("#openRau2").click(function() {
        hideAllPickers();
        $("#rau2-wrapper").addClass('showChooseMenu');
    });

    $("#openMakeUp1").click(function() {
        hideAllPickers();
        $("#makeup1-wrapper").addClass('showChooseMenu');
    });

    $("#openMakeUp2").click(function() {
        hideAllPickers();
        $("#makeup2-wrapper").addClass('showChooseMenu');
    });

    $("#openBluses").click(function() {
        hideAllPickers();
        $("#blushes-wrapper").addClass('showChooseMenu');
    });

    $("#openHair1").click(function() {
        hideAllPickers();
        $("#hair1-wrapper").addClass('showChooseMenu');
    });

    $("#openHair2").click(function() {
        hideAllPickers();
        $("#hair2-wrapper").addClass('showChooseMenu');
    });

    $("#openLongNguc").click(function() {
        hideAllPickers();
        $("#longnguc-wrapper").addClass('showChooseMenu');
    });

    $(document).click(function(event) {
        var target = $(event.target);
    
        if (!target.closest('.colorPicker__wrapper').length && 
            !target.closest('.moiPicker__color--item').length && 
            !target.closest('.longMayPicker__color--item').length && 
            !target.closest('.khuonMatPicker__color--item').length && 
            !target.closest('.trangDiemPicker__color--item').length && 
            !target.closest('.khacPicker__color--item').length && 
            !target.closest('.bodyPicker__color--item').length) {
            
            hideAllPickers();
        }
    });

    $("#chooseDadBtn").click(function(e) {
        e.stopPropagation();
        $("#dad-wrapper").css("visibility", "visible").animate({opacity: 1}, 500);
        $("#mom-wrapper").animate({opacity: 0}, 500, function(){
            $(this).css("visibility", "hidden");
        });
        $("#skin-wrapper").animate({opacity: 0}, 500, function(){
            $(this).css("visibility", "hidden");
        });
    });
    
    $("#chooseMomBtn").click(function(e) {
        e.stopPropagation();
        $("#mom-wrapper").css("visibility", "visible").animate({opacity: 1}, 500);
        $("#dad-wrapper").animate({opacity: 0}, 500, function(){
            $(this).css("visibility", "hidden");
        });
        $("#skin-wrapper").animate({opacity: 0}, 500, function(){
            $(this).css("visibility", "hidden");
        });
    });

    $(".mom-item").on("click", function() {
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "mother_heritage", value: $(this).find("img").data("value")}));
    });
    
    $(".dad-item").on("click", function() {
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "mother_heritage", value: $(this).find("img").data("value")}));
    });

    $(".color-item").click(function() {
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "skin", value : $(this).data("color")}));
    });

    $(".moi-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "lipstick_color_1", value : $(this).data("color")}));
    });

    $(".moi2-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "lipstick_color_2", value : $(this).data("color")}));
    });

    $(".longmay1-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eyebrow_color_1", value : $(this).data("color")}));
    });

    $(".longmay2-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eyebrow_color_2", value : $(this).data("color")}));
    });

    $(".rau1-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "beard_color_1", value : $(this).data("color")}));
    });

    $(".rau2-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "beard_color_2", value : $(this).data("color")}));
    });

    $(".trangdiem1-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "makeup_color_1", value : $(this).data("color")}));
    });

    $(".trangdiem2-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "makeup_color_2", value : $(this).data("color")}));
    });

    $(".mahong-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "blush_color", value : $(this).data("color")}));
    });

    $(".hair1-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({ name : "hair_color_1", value : $(this).data("color")}));
    });

    $(".hair2-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({ name : "hair_color_2", value : $(this).data("color")}));
    });

    $(".longnguc-color-item").click(function() {
        if (!$(this).data("color")) return;
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({ name : "chest_color", value : $(this).data("color")}));
    });

    $("#maleBtn").on("click", function() {
        $(this).addClass("active");
        $("#femaleBtn").removeClass("active");
        $.post("https://buzzer-evilsCreateCharacter/set_gender", JSON.stringify({ isMale : true }));
    });
    
    $("#femaleBtn").on("click", function() {
        $(this).addClass("active");
        $("#maleBtn").removeClass("active");
        $.post("https://buzzer-evilsCreateCharacter/set_gender", JSON.stringify({ isMale : false }));
    });    

    function AddRangeSeclect(div, max, textData) {
        let getText = (index) => {
            index = parseInt(index)
            index = (index == 255) ? 0 : (index + 1) 
            return (textData && textData[index]) ? textData[index] : "Kiểu " + index
        }

        let lastSelected = parseInt(div.prop('selectedIndex') || -1)
        if (!lastSelected || lastSelected < 0 || lastSelected > max)
            lastSelected = 0 

        div.empty();
        div.append(`<option value="255">${getText(255)}</option>`)
        for (let value = 0; value <= max; value++)
            div.append(`<option value="${value}">${getText(value)}</option>`)

        div.find('option').eq(lastSelected).attr('selected', 'selected')
    };

    $("#userSkinBox").click(function(e) {
        e.stopPropagation();
        $("#skin-wrapper").css("visibility", "visible").animate({opacity: 1}, 500);
        $("#dad-wrapper").animate({opacity: 0}, 500, function(){
            $(this).css("visibility", "hidden");
        });
        $("#mom-wrapper").animate({opacity: 0}, 500, function(){
            $(this).css("visibility", "hidden");
        });
    });

    $(document).click(function(event) {
        var target = $(event.target);

        if (!target.closest('#dad-wrapper').length && 
            !target.closest('#mom-wrapper').length &&
            !target.closest('#skin-wrapper').length &&
            !target.is("#chooseDadBtn") && 
            !target.is("#chooseMomBtn") &&
            !target.is("#userSkinBox")) {
            
            $("#dad-wrapper").animate({opacity: 0}, 500, function(){
                $(this).css("visibility", "hidden");
            });
            $("#mom-wrapper").animate({opacity: 0}, 500, function(){
                $(this).css("visibility", "hidden");
            });
            $("#skin-wrapper").animate({opacity: 0}, 500, function(){
                $(this).css("visibility", "hidden");
            });
        }
    });

    $("#dad-wrapper").click(function(e){
        e.stopPropagation();
    });

    $("#mom-wrapper").click(function(e){
        e.stopPropagation();
    });

    $("#skin-wrapper").click(function(e){
        e.stopPropagation();
    });

    window.addEventListener('message', function(e) {
        let data = e.data;
        switch(data.action) {
            case "show":
                toggleUI(true);
                break;
            case "hide":
                toggleUI(false);
                break;
            case "updateSkin":
                let currentPlayerSkin = data.skin;

                // updateProgressBarColors($("#percent-look"), currentPlayerSkin.face);
                updateProgressBarColors($("#kickCoMat"), currentPlayerSkin.eye_size);
                updateProgressBarColors($("#doDayLongMay"), currentPlayerSkin.eyebrow_size);
                updateProgressBarColors($("#doDayRau"), currentPlayerSkin.beard_size/10);
                updateProgressBarColors($("#doDayTrangDiem"), currentPlayerSkin.makeup_thickness/10);
                updateProgressBarColors($("#mucDoMaHong"), currentPlayerSkin.blush_1/10);
                updateProgressBarColors($("#mucDoVetTham"), currentPlayerSkin.blemishes_size/10);
                updateProgressBarColors($("#doMoLongNguc"), currentPlayerSkin.chest_hair_1/10);
                updateProgressBarColors($("#mucDoTanNhang"), currentPlayerSkin.freckles_1/10);
                updateProgressBarColors($("#mucDoNepNhan"), currentPlayerSkin.wrinkle_thickness/10);
                updateProgressBarColors($("#doDamSonMoi"), currentPlayerSkin.lipstick_thickness/10);
                updateProgressBarColors($("#kichThuocCo"), (currentPlayerSkin.neck_thick + 1)/2);
                updateProgressBarColors($("#doDayMoi"), (currentPlayerSkin.lips_thick + 1)/2);
                updateProgressBarColors($("#doDaiHam"), (currentPlayerSkin.jaw_length + 1)/2);
                updateProgressBarColors($("#chieuRongHam"), (currentPlayerSkin.jaw_width + 1)/2);
                updateProgressBarColors($("#chieuDaiCam"), (currentPlayerSkin.chin_height + 1)/2);
                updateProgressBarColors($("#chieuRongCam"), (currentPlayerSkin.chin_width + 1)/2);
                updateProgressBarColors($("#doSauCam"), (currentPlayerSkin.chin_lenght + 1)/2);
                updateProgressBarColors($("#doSauRanhGiuaCam"), (currentPlayerSkin.chin_hole + 1)/2);
                updateProgressBarColors($("#doCaoGoMa"), (currentPlayerSkin.cheekbones_height + 1)/2);
                updateProgressBarColors($("#chieuRongGoMa"), (currentPlayerSkin.cheekbones_width + 1)/2);
                updateProgressBarColors($("#doCaoLongMay"), (currentPlayerSkin.eyebrows_height + 1)/2);
                updateProgressBarColors($("#doSauLongMay"), (currentPlayerSkin.eyebrows_depth + 1)/2);
                updateProgressBarColors($("#doGayMui"), (currentPlayerSkin.nose + 1)/2);
                updateProgressBarColors($("#dauMui"), (currentPlayerSkin.nose_peak_2 + 1)/2);
                updateProgressBarColors($("#songMui"), (currentPlayerSkin.nose_bone + 1)/2);
                updateProgressBarColors($("#chieuDaiMui"), (currentPlayerSkin.nose_peak + 1)/2);
                updateProgressBarColors($("#percent-chieurongmui"), (currentPlayerSkin.nose_width + 1)/2);
                updateProgressBarColors($("#chieuRongMui"), (currentPlayerSkin.nose_height + 1)/2);
                updateProgressBarColors($("#doMoMat"), (currentPlayerSkin.opening_eyes + 1)/2);
                updateProgressBarColors($("#doHopGoMa"), (currentPlayerSkin.cheek_width + 1)/2);


                $("#toc1-type").val(currentPlayerSkin.hair_1);
                $("#toc2-type").val(currentPlayerSkin.hair_2);
                $("#longmay-type").val(currentPlayerSkin.eyebrow_type);
                $("#trangdiem-type").val(currentPlayerSkin.makeup_type);
                $("#rau-type").val(currentPlayerSkin.beard_type);
                $("#vettham-type").val(currentPlayerSkin.blemishes);
                $("#chest_1").val(currentPlayerSkin.chest_hair);
                $("#nepnhan-type").val(currentPlayerSkin.wrinkles);
                $("#tannhang-type").val(currentPlayerSkin.freckles);
                $("#mahong-type").val(currentPlayerSkin.blush);
                $("#moi-type").val(currentPlayerSkin.lipstick_type);
                $("#mat-type").val(currentPlayerSkin.eye_color);
                
                $(`.color-item[data-color="${currentPlayerSkin.skin}"]`).data("color");
                $(`.moi-color-item[data-color="${currentPlayerSkin.lipstick_color_1}"]`).data("color");
                $(`.moi2-color-item[data-color="${currentPlayerSkin.lipstick_color_2}"]`).data("color");
                $(`.longmay1-color-item[data-color="${currentPlayerSkin.eyebrow_color_1}"]`).data("color");
                $(`.longmay2-color-item[data-color="${currentPlayerSkin.eyebrow_color_2}"]`).data("color");
                $(`.rau1-color-item[data-color="${currentPlayerSkin.beard_color_1}"]`).data("color");
                $(`.rau2-color-item[data-color="${currentPlayerSkin.beard_color_2}"]`).data("color");
                $(`.trangdiem1-color-item[data-color="${currentPlayerSkin.makeup_color_1}"]`).data("color");
                $(`.trangdiem2-color-item[data-color="${currentPlayerSkin.makeup_color_2}"]`).data("color");
                $(`.mahong-color-item[data-color="${currentPlayerSkin.blush_color}"]`).data("color");
                $(`.hair1-color-item[data-color="${currentPlayerSkin.hair_color_1}"]`).data("color");
                $(`.hair2-color-item[data-color="${currentPlayerSkin.hair_color_2}"]`).data("color");
                $(`.longnguc-color-item[data-color="${currentPlayerSkin.chest_color}"]`).data("color");

                break;

            case "updateMax":
                let maxSkin = data.max;
                AddRangeSeclect($("#toc1-type"), maxSkin.hair_1);
                AddRangeSeclect($("#toc2-type"), maxSkin.hair_2);
                AddRangeSeclect($("#longmay-type"), maxSkin.eyebrow_type);
                AddRangeSeclect($("#trangdiem-type"), maxSkin.makeup_type);
                AddRangeSeclect($("#rau-type"), maxSkin.beard_type);
                AddRangeSeclect($("#vettham-type"), maxSkin.blemishes);
                AddRangeSeclect($("#chest_1"), maxSkin.chest_hair, [
                    // Mảng
                    "Cạo",
                    "Tự Nhiên",
                    "Dải",
                    "Cây",
                    "Nhiều Lông",
                    "Ghê Sợ",
                    "Ape",
                    "Groomed Ape",
                    "Bikini",
                    "Tia CHớp",
                    "Tia Chớp Ngược",
                    "Trái Tim Tình Yêu",
                    "Đau Ngực",
                    "Khuôn Mặt Hạnh Phúc",
                    "Đầu lâu",
                    "Snail Trail",
                    "Slug and Nips",
                    "Nhiều Lông Tay"
                ]);
                AddRangeSeclect($("#nepnhan-type"), maxSkin.wrinkles);
                AddRangeSeclect($("#tannhang-type"), maxSkin.freckles);
                AddRangeSeclect($("#mahong-type"), maxSkin.blush);
                AddRangeSeclect($("#moi-type"), maxSkin.lipstick_type);
                AddRangeSeclect($("#mat-type"), maxSkin.eye_color);
                break;
            default:
                break;
        };
    });

    $("#create-character").on('click', function(e) {
        e.preventDefault();
        let limitName = 20;

        if ($("#userName").val() == "") {
            $(".create__momDad--top label").html("nhập tên"); 
            error = true;
        } else if ($("#userName").val().length > limitName) {
            $(".create__momDad--top label").html(`tối đa ${limitName} ký tự`).css("color", "#ff4d5c");
            error = true;
        } else if ($("#userName").val().length < 2)  {
            $(".create__momDad--top label").html(`tối thiểu 2 ký tự`).css("color", "#ff4d5c");
            error = true;
        } else {
            $(".create__momDad--top label").html("tên").css("color", "#FFFFFF");
        };

        if (error) return $("#genBtn").click();

        const sex = $(".genderSelect__item.active").attr("data");
        const fullName = $("#userName").val().split(" ");
        $.post("https://buzzer-evilsCreateCharacter/close", JSON.stringify({
            save : true, 
            firstName: fullName[0],
            lastName : fullName.slice(1).join(' '),
            age : $("#userAge").val(),
            sex: sex
        }));

        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "panelbuttonclick" }));
    });

    $("#userName").on("input", checkInput);
    $("#userAge").on("input", checkAge);

    function non_vietnamese(vietnamese_text) {
        return vietnamese_text.normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd').replace(/Đ/g, 'D');
    };

    function checkInput() {
        userNameValue = non_vietnamese(($("#userName").val().trim() || "").toLowerCase()); 
        validName = /^[A-Z a-z]+$/;
        let camChuiTheList = ["duma", "dit", "dit me may", "con cac", "cc", "oc cho", "lon", "loz", "du ma", "vcl", "vkl", "vai lon", "vai loz", "cho", "ngu vcl"];
        
        for (let i = 0; i < camChuiTheList.length; i++) {
            var cauChuiThe = camChuiTheList[i].trim().toLowerCase();
            if (userNameValue.indexOf(cauChuiThe) != -1) {
                $(".create__momDad--top label").css("color", "#ff4d5c").html("Sao lại để ký tự nhạy cảm vậy :)");
                return false;
            };
        }; 
    
        if (userNameValue == "") {
            $(".create__momDad--top label").css("color", "#ff4d5c").html("Không được để tên trống");
        } else if (!validName.test(userNameValue)) {
            $(".create__momDad--top label").css("color", "#ff4d5c").html("Tên không hợp lệ");
        } else {
            $(".create__momDad--top label").css("color", "#FFFFFF").html("Tên");
            return true;
        };
    };

    function checkAge() {
        var validAge = 18;
        var limitAge = 60;
        if (userAge.value == "" || userAge.value < validAge || userAge.value >= limitAge) {
            $(".userAge__wrapper label").css("color", "#ff4d5c").html("Hmm");
            return false;
        };
        $(".userAge__wrapper label").css("color", "#FFFFFF").html("Tuổi");
        return true;
    };    

    $('.select__controls').on('click', 'div.arrow', function(e) {
        let list = $(this).siblings('select').first();
        let newIndex = list.prop('selectedIndex');
        let length = list.children('option').length 

        if ($(this).hasClass('left')) {

            if (list.prop('selectedIndex') <= 0) 
                newIndex = length - 1
            else 
                newIndex--;
        }
        else if ($(this).hasClass('right')) {
            if (list.prop('selectedIndex') >= length - 1) 
                newIndex = 0
            else 
                newIndex++;
        }
        list.prop('selectedIndex', newIndex);
        list.find(":selected").trigger('change');
        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "optionchange"}));
    });

    $(".btn__success").on("click", function() {
        $("#modal-taoNhanVatWrapper").find(".modal__taoNhanVat--wrapper").removeClass('animate__fadeInDown animate__fadeOutUp').addClass('animate__zoomOut');
        $.post("https://buzzer-evilsCreateCharacter/close", JSON.stringify({ save : false }));
        setTimeout(function() {
            $("#modal-taoNhanVatWrapper").fadeOut("100");
        }, 250);
        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "panelbuttonclick" }));
    });

    $(".btn__danger").on("click", function() {
        $("#modal-taoNhanVatWrapper").find(".modal__taoNhanVat--wrapper").removeClass('animate__fadeInDown animate__zoomOut').addClass('animate__fadeOutUp');
        setTimeout(function() {
            $("#modal-taoNhanVatWrapper").fadeOut("100");
        }, 250);
        $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "panelbuttonclick" }));
    });

    $(document).keydown(function(event){
        var keycode = (event.keyCode ? event.keyCode : event.which);
        if (keycode == '37') {
            $.post("https://buzzer-evilsCreateCharacter/rot_cam", JSON.stringify({ rot_z : -5}));
            $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "panelbuttonclick" }));
        }
        if (keycode == '39') {
            $.post("https://buzzer-evilsCreateCharacter/rot_cam", JSON.stringify({ rot_z : 5}));
            $.post("https://buzzer-evilsCreateCharacter/play_sound", JSON.stringify({ sound : "panelbuttonclick" }));
        }
        if (keycode == '27') {
            $("#modal-taoNhanVatWrapper").fadeIn("100").find(".modal__taoNhanVat--wrapper").removeClass('animate__fadeOutUp animate__zoomOut').addClass('animate__fadeInDown');
        }
    });    

    function toggleUI(bool) {
        if (bool) {
            $("body").show();
            $("#genBtn").trigger('click');
        } else {
            $("body").hide();
        };
    };
    
    $("#mat-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eye_color", value : value}));
    });

    $("#toc1-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "hair_1", value : value}));
    });

    $("#toc2-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "hair_2", value : value}));
    });

    $("#longmay-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "eyebrows_1", value : value}));
    });

    $("#trangdiem-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "makeup_1", value : value}));
    });

    $("#rau-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "beard_1", value : value}));
    });

    $("#vettham-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "blemishes_1", value : value}));
    });

    $("#chest_1").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "chest_1", value : value}));
    });

    $("#nepnhan-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "wrinkles", value : value}));
    });

    $("#tannhang-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "moles_1", value : value}));
    });

    $("#mahong-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "blush_1", value : value}));
    });

    $("#moi-type").on("change", function() {
        let value = $(this).val();
        $.post("https://buzzer-evilsCreateCharacter/set_data", JSON.stringify({name : "lipstick_1", value : value}));
    });
});