let seatbeltChanged = false;

$(function() {
    $(".crosshair").hide();
    $('.player__gunHud--wrapper').hide();

    $("#seatbelt").attr("fill-opacity", ".24");

    var takebeltSound = CreateSound("sounds/thatdayantoan.mp3", 0.4);
    window.addEventListener("message", function (e) {
        const item = e.data;
        switch (item.action) {
            case "toggleUi":

                if (!item.mapHUD) {
                    $('.player__status--wrapper').hide()
                }

                if (item.value) {
                    $('body').show();
                }
                else {
                    $('body').hide();
                }
                break;
            case "toggleGuideUi":
                if (item.value) {
                    $('.player__tutorial--wrapper .player__tutorial--container')
                        .removeClass('animate__fadeOutLeft')
                        .addClass('animate__fadeInLeft');
                    $('.player__tutorial--wrapper').show();
                } else {
                    $('.player__tutorial--wrapper .player__tutorial--container')
                        .removeClass('animate__fadeInLeft')
                        .addClass('animate__fadeOutLeft');
                    setTimeout(() => {
                        $('.player__tutorial--wrapper').hide();
                    }, 2000); // Thời gian chờ trước khi ẩn, tương ứng với thời gian chuyển động
                }  
                break;
            case "setInfoPlayer":
                setInfoPlayer(item.value);
                break;
            case "setInfoServer":
                setInfoServer(item.value);
                break;
            case "setVoice":
                setVoice(item.value);
                break;
            case "updateVehicle":
                updateVehicle(item.value);
                break;
            case "setStreetInfo":
                setStreetInfo(item.value);
                break;
            case "setDateTime":
                setDateTime();
                break;
            case "updateWeapon":
                toggleWeaponHud(item.value);
                break;
            case "setAmmoText":
                $("#" + item.id).text(item.value);
                break;
            default:
                break;
        }
    });

    function setVoice(value) {
        if (value) {
            $(".player__voiceChat").find(".circle-1").addClass("active");
        } else {
            $(".player__voiceChat").find(".circle-1").removeClass("active");
        }
    }

    function setStreetInfo(value) {
        $('.minimap__location--content').html(value.street);
    }

    function setInfoServer(value) {
        $('#totalPlayers').text(`${value.totalPlayers}`);
        $('#playerId').text(`${value.id}`);
        $('#totalPolice').text(`${value.jobs.police}`);
        $('#totalArmy').text(`${value.jobs.army}`);
        $('#totalMed').text(`${value.jobs.ambulance}`);
        $('#totalMechanic').text(`${value.jobs.mechanic}`);
    }
    
    function setInfoPlayer(value) {
        $('.player__infoBot--content#player-job1').html(`${value.job1}`);
        $('.player__infoBot--content#player-job2').html(`${value.job2}`);
        $('#player-money').html(MoneyFormat(value.money));
        $('#player-bank').html(MoneyFormat(value.bank));
        $('#player-black-money').html(MoneyFormat(value.black_money));
        $('#player-coin').html(MoneyFormat(value.ecoin));
        // $("#player-hunger").html(parseInt(value.hunger));
        // $("#player-thirst").html(parseInt(value.thrist));
        svgStatus($("#hunger"), value.hunger);
        svgStatus($("#thirst"), value.thrist);

        if (value.showOxigen) {
            svgStatus($("#stamina"), value.oxigen / 4);
        } else {
            svgStatus($("#stamina"), value.stamina);
        }

        const healthPercentage = value.health;
        const armorPercentage = (value.armour / 100) * 100;
    
        // console.log(Math.round(value.health / 2)  + "%");
        updatePlayerStatus(healthPercentage, armorPercentage);
        // updatePlayerStatus(healthPercentage, armorPercentage);

    }
    
    function updateVehicle(value) {
        if (value.status) {
            $('.player__speedometer--wrapper').css("display", "flex");
            
            $('#speedometer-value').html(value.speed);
            // Update speed
            for (let i = 1; i <= 112; i++) {
                const speedValue = parseInt(value.speed);
                i <= speedValue ? $(`.speedometer__stats-${i}`).addClass("active") : $(`.speedometer__stats-${i}`).removeClass("active");
            };

            function getItemCount(fuelValue) {
                if (fuelValue >= 85 && fuelValue <= 100) return 8;
                if (fuelValue >= 70 && fuelValue <= 84) return 7;
                if (fuelValue >= 55 && fuelValue <= 69) return 6;
                if (fuelValue >= 44 && fuelValue <= 54) return 5;
                if (fuelValue >= 34 && fuelValue <= 43) return 4;
                if (fuelValue >= 24 && fuelValue <= 33) return 3;
                if (fuelValue >= 14 && fuelValue <= 23) return 2;
                if (fuelValue >= 1 && fuelValue <= 13) return 1;
                return 0;
            }

            // Blink effect
            function blink(selector) {
                $(selector).fadeOut(500, function() {
                    $(selector).fadeIn(500);
                });
            }

            const fuelValue = Math.floor(value.fuel + 0.5);
            const itemCount = getItemCount(fuelValue);
            $('#speedometer-fuel').html(fuelValue + "L");

            for (let i = 1; i <= 8; i++) {
                if (i <= itemCount) {
                    $(`.fuel__stats-${i}`).attr("fill-opacity", "1");
                    if (itemCount === 1) blink(`.fuel__stats-${i}`);
                } else {
                    $(`.fuel__stats-${i}`).attr("fill-opacity", "0.24");
                }
            }

            $(".gear__text").html(value.gear.toString());

            // Update động cơ ở đây: ${value.health}
            const healthLength = 16;
            const carHealthValue = parseInt(value.health);
            const healthPercentage = (carHealthValue / 10); // Chia tỷ lệ giá trị health với tổng số item engine__stats
            const maxHealthPercentageRatio = 100 / healthLength;
            for (let i = 1; i <= healthLength; i++) {
                i * maxHealthPercentageRatio <= healthPercentage ? $(`.engine__stats-${i}`).attr("fill-opacity", "1") : $(`.engine__stats-${i}`).attr("fill-opacity", "0.24");
            }            
            
            //update cửa khỏa: ${value.lockStatus} 1
            // Unlocked = 1,
            // Locked = 2,
            // Else = other numbers

            if (value.lockStatus == 2) {
                $("#car-lock").attr("fill-opacity", "1");
            } else if (value.lockStatus == 1) {
                $("#car-lock").attr("fill-opacity", ".24");
            }

            if (value.seatbelt && !seatbeltChanged) {
                takebeltSound.play();
                $("#seatbelt").attr("fill-opacity", "1");
                seatbeltChanged = true;
            } else if (!value.seatbelt && seatbeltChanged) {
                takebeltSound.stop();
                $("#seatbelt").attr("fill-opacity", ".24");
                seatbeltChanged = false;
            }

        } else {
            $('.player__speedometer--wrapper').hide("slow");
        }
    }

    function svgStatus(obj, value) {
        let progressBar = $(obj).find(".progressbar");
        let progressBar2 = $(obj).find(".progressbar2");
        
        let maxValue = 100;
        let circleLength = 2 * Math.PI * 18;
        // console.log(circleLength)
        
        if (value > maxValue) {
            value = maxValue;
        } else if (value < 0) {
            value = 0;
        };
        
        let currentStrokePercentage = parseFloat($(progressBar).attr("data-percentage") || 0);
        let strokePercentage = (value / maxValue) * circleLength; 
        let strokeDashoffset = circleLength - strokePercentage;        
        let transitionDuration = Math.abs(currentStrokePercentage - strokePercentage) / 100 * 2;
        
        function updateProgressBar() {
            progressBar.css({
                "stroke": (value <= 25) ? "#F30F00" : "#00D6F3",
                "transition": `stroke-dashoffset ${transitionDuration}s ease`,
                "filter": (value <= 25) ? "drop-shadow(0px 0px 4px #F30F00)" : "drop-shadow(0px 0px 4px #59EBFF)",
                "stroke-dashoffset": strokeDashoffset
            });
    
            progressBar.attr("data-percentage", strokePercentage);
            
            if (value <= 25) {
                progressBar.addClass("blink");
                progressBar2.css("stroke", "#5B1809");
                $(obj).find(".backgroundColor2").attr("stop-color", "#280902");
                $(obj).find(".backgroundColor1").attr("stop-color", "#210302");
                $(obj).find(".status__icon1, .status__icon2").attr("fill", "#F30F00");
            } else {
                progressBar.removeClass("blink");
                progressBar2.css("stroke", "#007080");
                $(obj).find(".backgroundColor2").attr("stop-color", "#022428");
                $(obj).find(".backgroundColor1").attr("stop-color", "#073F47");
                $(obj).find(".status__icon1, .status__icon2").attr("fill", "#00D6F3");
            }
    
            if (value === 0) {
                $(obj).find(".status__icon1, .status__icon2").attr("fill", "#F30F00");
            }
        }
    
        progressBar.css({
            "stroke": "#007080",
            "stroke-dasharray": `${circleLength} ${circleLength}`, 
            "filter": 'none',
            "stroke-dashoffset": maxValue
        });
    
        progressBar2.css({
            "stroke": "#007080",
        });
        
        if (currentStrokePercentage == 0) {
            setTimeout(updateProgressBar, 100);
        } else {
            updateProgressBar();
        }
    };    
    
    function updatePlayerStatus(healthPercentage, armorPercentage) {
        const totalHealthItems = 10;
        const totalArmorItems = 8;
        const healthItemsToShow = Math.round((healthPercentage / 100) * totalHealthItems);
        const armorItemsToShow = Math.round((armorPercentage / 100) * totalArmorItems);

        for (let i = 1; i <= totalHealthItems; i++) {
            const healthElement = $(`.status__health-${i}`);
            if (healthElement.length > 0) {
                if (i <= healthItemsToShow) {
                    healthElement.removeClass('hidden');
                } else {
                    healthElement.addClass('hidden');
                }
            }
        }

        for (let i = 1; i <= totalArmorItems; i++) {
            const armorElement = $(`.status__armor-${i}`);
            if (armorElement.length > 0) {
                if (i <= armorItemsToShow) {
                    armorElement.removeClass('hidden');
                } else {
                    armorElement.addClass('hidden');
                }
            }
        }
    }
    
    function toggleWeaponHud(status) {
        if (status.armed) {
            status.isAim ? $(".crosshair").show() : $(".crosshair").hide();

            status.melee ? $('.player__gunHud--wrapper').fadeOut("100") : $('.player__gunHud--wrapper').show();
    
            // if (status.weapon) {

            // }
    
            $("#weapon_clip").html(status.ammoClip);
            // $("#weapon_ammo").html(status.ammoRemaining);
        } else {
            $(".crosshair").hide();
            $('.player__gunHud--wrapper').fadeOut("100");
        }
    }
    
    function setDateTime() {
        const curDateTime = new Date();
        $('.player__infoTop--content#time').html(("0" + curDateTime.getHours()).slice(-2) + ":" + ("0" + curDateTime.getMinutes()).slice(-2))
    }
    
    function MoneyFormat(number, n, x) {
        var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\D' : '$') + ')';
        return  "$ " + parseFloat(number).toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,' );
    }  
    
    function CreateSound(file, volume) {
        let obj = {}
    
        obj.sound = new Audio(file);
        obj.sound.volume = volume;
        obj.isPlaying = false;
        obj.play = function () {
            if (!obj.isPlaying) {
                obj.sound.currentTime = 0;
                obj.sound.volume = volume;
                obj.sound.play();
                obj.isPlaying = true;
                obj.sound.addEventListener('ended', function () {
                    obj.isPlaying = false;
                }, false);
            }
        }
        obj.stop = function () {
            if (obj.isPlaying) {
                obj.sound.pause();
                obj.sound.currentTime = 0;
                obj.sound.volume = volume;
                obj.isPlaying = false;
            }
        }
        return obj
    }    
});
