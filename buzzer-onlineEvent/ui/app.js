$(function () {
    let reward;
    $(document).on("click", ".tab-links", (e) => {
        var i, bMenu, tabMenu;
        var dist = $(e.currentTarget).attr(`data-opendiv`);
        bMenu = document.getElementsByClassName("bz-menu");
        for (i = 0; i < bMenu.length; i++) {
            bMenu[i].classList.remove("active");
            bMenu[i].style.display = "none";
        }

        tabMenu = document.getElementsByClassName("b-menu-btn");
        for (i = 0; i < tabMenu.length; i++) {
            tabMenu[i].className = tabMenu[i].className.replace(" active", "");
        }

        document.getElementById(dist).classList.add("active");

        if (dist === "dailyCheck") {
            document.getElementById(dist).style.display = "block";
            $(".prop1").attr("src", "./imgs/person3.png");
            $(".prop2").attr("src", "./imgs/person4.png").css("height", "84vh");;
        } else {
            document.getElementById(dist).style.display = "flex";
            $(".prop1").attr("src", "./imgs/person1.png");
            $(".prop2").attr("src", "./imgs/person2.png").css("height", "70.2vh");
        }

        setTimeout(() => document.getElementById(dist).classList.add("animate__animated", "animate__fadeInUp"), 10);
        $(".tab-links").filter(e => this).removeClass(" active");
        $(e.currentTarget).addClass(" active");

        if (dist === "dailyMission") {
            $(".prop3-first").show();
            $(".prop3-second").hide();
        } else {
            $(".prop3-first").hide();
            $(".prop3-second").show();
        };
    });
    document.getElementById("defaultOpen").click();

    $(document).on("click", ".dailyCheck__item.in__progress", (e) => {
        e.preventDefault();
        const day = $(e.currentTarget).attr('id').split('-', 2)[1];
        $.post('https://buzzer-onlineEvent/claim', JSON.stringify({day: day}), (retVal) => {
                if (retVal) {
                    $(e.currentTarget).removeClass('in__progress');
                    $(e.currentTarget).addClass('done');
                    $(e.currentTarget).append(`<div class="check__box"></div>`)
                    $(e.currentTarget).find('img').attr("src","imgs/check.png");
                } else {
                    console.log("Đã qua");
                }
        });
    });

    $(document).on("click", ".dailyCheck__list--item-action.in__progress.receive-play-time", (e) => {
        const timeReward = $(e.currentTarget).attr('time-reward');
        if (timeReward) {
            $.post('https://buzzer-onlineEvent/claimPlayTime', JSON.stringify({timeReward: timeReward}), (retVal) => {
                if (retVal) {
                    
                    const $target = $(e.currentTarget);
                    const $timeReward = $(`#timeReward-${timeReward}`);
                    $target.empty()
                        .removeClass('in__progress')
                        .addClass('done')
                        .append(`<p>đã nhận</p>`);
                    $timeReward.removeClass('in__progress').addClass('done')
                        .find(".dailyCheck__list--item-badge")
                        .empty()
                        .append(`<img src="imgs/check.png " alt="" class="icon__online"><div class="check__box"></div>`);
                }
            });
        }
    });

    $(document).on("click", ".wrapper__daily--event-action:not(.done)", (e) => {
        const eventName = $(e.currentTarget).attr('event-name');
        $.post('https://buzzer-onlineEvent/joinActivityHourly', JSON.stringify({eventName: eventName}), (retVal) => {
            
        });
    });

    window.addEventListener('message', function (e) {
        const item = e.data;
        if (item.toggle) {
            $("body").fadeIn(250);
            $(".tab-links").eq(0).click();
        } else if (item.eventData) {
            handleEventData(item.eventData);
        } else {
            $("body").fadeOut(250);
        }
    });

    function handleEventData(eventData) {
        if (!reward) {
            reward = eventData.reward;
        }
        
        const mondayContainer = $("#dailyCheck-monday .dailyCheck__check--container");
        const tuesdayContainer = $("#dailyCheck-tuesday .dailyCheck__check--container");
        const wednesdayContainer = $("#dailyCheck-wednesday .dailyCheck__check--container");
        const thursdayContainer = $("#dailyCheck-thursday .dailyCheck__check--container");
        const fridayContainer = $("#dailyCheck-friday .dailyCheck__check--container");
        const saturdayContainer = $("#dailyCheck-saturday .dailyCheck__check--container");
        const sundayContainer = $("#dailyCheck-sunday .dailyCheck__check--container");

        mondayContainer.empty();
        tuesdayContainer.empty();
        wednesdayContainer.empty();
        thursdayContainer.empty();
        fridayContainer.empty();
        saturdayContainer.empty();
        sundayContainer.empty();

        const newStartDate = eventData.daily.startDate.replace(/(\d+[/])(\d+[/])/, '$2$1');
        const newEndDate = eventData.daily.endDate.replace(/(\d+[/])(\d+[/])/, '$2$1');
        const startDate = new Date(newStartDate);
        const endDate = new Date(newEndDate);

        const dailyCheckHeaderMonth = $(".dailyCheck__header--month");
        const dailyCheckContentFrom = $("#dailyCheck__content--from");
        const dailyCheckContentTo = $("#dailyCheck__content--to");

        dailyCheckHeaderMonth.text(`${eventData.daily.title}`);
        dailyCheckContentFrom.text(`${startDate.getDate()}/${startDate.getMonth() + 1}`);
        dailyCheckContentTo.text(`${endDate.getDate()}/${endDate.getMonth() + 1}`);

        let firstDayofMonth = new Date(startDate.getFullYear(), startDate.getMonth(), 1).getDay();
        
        firstDayofMonth = (firstDayofMonth === 0) ? 7 : firstDayofMonth;
        
        const weekOfMonth = (0 | startDate.getDate() / 7) + 1;
        
        const daysOfWeek = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
        
        for (let i = weekOfMonth; i > 0; i--) {
            for (let j = firstDayofMonth - 1; j > 0; j--) {
              addDateElementEmpty(daysOfWeek[j]);
            }
        };

        const currentDay = new Date().getDate();
        let loop = new Date(startDate);
        while (loop <= endDate) {
            // const weekOfMonth = (0 | loop.getDate() / 7) + 1;
            const date = loop.getDate();
            const claimData = eventData.daily.claimData ? JSON.parse(eventData.daily.claimData) : [];
            let isReceived = false;

            if (claimData.length !== 0) {
                isReceived = claimData[date - 1]["claimed"];
            }

            const rewardItem = eventData.daily.reward[date - 1];

            switch (loop.getDay()) {
                case 0:
                    addDateElement("sunday", date, currentDay, isReceived, rewardItem);
                    break;
                case 1:
                    addDateElement("monday", date, currentDay, isReceived, rewardItem);
                    break;
                case 2:
                    addDateElement("tuesday", date, currentDay, isReceived, rewardItem);
                    break;
                case 3:
                    addDateElement("wednesday", date, currentDay, isReceived, rewardItem);
                    break;
                case 4:
                    addDateElement("thursday", date, currentDay, isReceived, rewardItem);
                    break;
                case 5:
                    addDateElement("friday", date, currentDay, isReceived, rewardItem);
                    break;
                case 6:
                    addDateElement("saturday", date, currentDay, isReceived, rewardItem);
                    break;
            }
            const newDate = loop.setDate(date + 1);
            loop = new Date(newDate);
        }

        //Handle Time Reward

        // const $dailyCheckList = $(".dailyCheck__list");
        // for (let i = 0; i < eventData.timeReward.reward.length; i++) {
        //     const timeReward = eventData.timeReward.reward[i];
        //     const $timeReward = $(`#timeReward-${timeReward.time}`);
        //     const status = $timeReward.hasClass('done') ? 'received' : ($timeReward.hasClass('in__progress') ? 'available' : 'not-yet');
        //     const $itemAction = $(`button[time-reward="${timeReward.time}"]`);
        //     $itemAction.addClass(status === 'available' ? 'in__progress receive-play-time' : (status === 'received' ? 'done' : ''));
        //     $itemAction.find('p').text(status === 'available' ? 'nhận' : (status === 'received' ? 'đã nhận' : 'chưa đến'));
        // }

        const $dailyCheckList = $(".dailyCheck__list");
        $dailyCheckList.empty();

        const playTime = eventData.timeReward.playTime;
        const receivedTime = eventData.timeReward.receivedTime ?? 0;
        for (let i = 0; i < eventData.timeReward.reward.length; i++) {
            const timeReward = eventData.timeReward.reward[i];
            let imgUrl = '';
            let status = 'received'
            if (receivedTime < timeReward.time && playTime >= timeReward.time) {
                status = 'available'
            } else if (playTime < timeReward.time) {
                status = 'not-yet'
            }

            if (status === 'received') {
                imgUrl = "imgs/check.png";
            } else {
                imgUrl = reward[timeReward.name] ? reward[timeReward.name].img : '';
            }

            $(".dailyCheck__list").append(`
                <div id="timeReward-${timeReward.time}" class="dailyCheck__list--item ${status === 'available' ? 'in__progress' : (status === 'received') ? 'done' : ''}">
                    <div class="dailyCheck__list--item-badge">
                        <img src="${imgUrl} " alt="" class="icon__online">
                        ${(status === 'received') ? '<div class="check__box"></div>' : ''}
                    </div>
                    <div class="dailyCheck__list--item-content">
                        <h2>${timeReward.time} phút</h2>
                        <button class="dailyCheck__list--item-action ${status === 'available' ? 'in__progress receive-play-time' : (status === 'received') ? 'done' : ''}" time-reward="${timeReward.time}">
                            <p>${status === 'available' ? 'nhận' : (status === 'received') ? 'đã nhận' : 'chưa đến'}</p>
                        </button>
                    </div>
                </div>
            `)
        }

        //Handle hour activities
        const today = new Date();
        $(".wrapper__daily--event-list").empty();
        for (let i = 0; i < eventData.hourlyActivity.length; i++) {
            const activity = eventData.hourlyActivity[i];

            const date = new Date(today.getFullYear(), today.getMonth(), today.getDate(), activity.startTime.split(":")[0], activity.startTime.split(":")[1], 0);

            const end = new Date(today.getFullYear(), today.getMonth(), today.getDate(), activity.startTime.split(":")[0], activity.startTime.split(":")[1], 0);
            end.setMinutes(date.getMinutes() + activity.duration);

            let isAvailable = false;
            let buttonText = "chưa đến";
            if(end - today < 0)
            {
                buttonText = "kết thúc";
            } else if (date < today && end > today) {
                isAvailable = true;
                buttonText = "tham gia";
            }

            $(".wrapper__daily--event-list").append(`
                <div class="wrapper__daily--event-item ${!isAvailable && 'done'}">
                    <div class="wrapper__daily--event-badge">
                        <img src="./imgs/icons/gun.png" alt="" class="icon__badge">
                    </div>
                    <div class="wrapper__daily--event--content">
                        <h2>${activity.label}</h2>
                        <p class="wrapper__daily--event-time">Thời gian: ${activity.startTime} - ${end.getHours()}:${('0' + end.getMinutes()).slice(-2)}</p>
                        <button class="wrapper__daily--event-action ${!isAvailable && 'done'}" event-name="${activity.name}">
                            <p>${buttonText}</p>
                        </button>
                    </div>
                </div>
            `)
        }

        //Handle daily activities
        $(".wrapper__child--left-list").empty();
        let rowId = 0;
        for (let i = 0; i < eventData.dailyActivity.activities.length; i++) {
            const activity = eventData.dailyActivity.activities[i];
            if (i % 3 === 0) {
                rowId = i % 3 + i / 3;
                $(".wrapper__child--left-list").append(`
                    <div class="row" id="row-${rowId}"></div>
                `)
            }

            const isDone = activity.currentAmount >= activity.needAmount;

            const popup = `<div class="wrapper__mission--detail"> <p>Bạn cần phải làm đủ <span class="mission__current">${activity.currentAmount}</span><span class="mission__max">/${activity.needAmount}</span> <span class="mission__name">${activity.types.typeName}</span> để hoàn thành nhiệm vụ này.</p> </div>`;

            $(`.wrapper__child--left-list #row-${rowId}`).append(`
                <div class="wrapper__mission--event-item">
                    <div class="wrapper__child--left-item ${isDone ? 'done' : 'in__progress'}">
                        <div class="wrapper__daily--event-badge">
                            <img src="./imgs/icons/${activity.name}.png" alt="" class="icon__badge">
                        </div>
                        <h2>${activity.label}</h2>
                        <p class="wrapper__mission--count">Số Lần:
                            <span>${activity.currentAmount}</span>/<span>${activity.needAmount}</span></p>
                        <button class="wrapper__mission-btn ${isDone ? 'done' : 'in__progress'}">
                            <p>${isDone ? 'hoàn thành' : 'đang làm'}</p>
                        </button>
                    </div>
                    ${!isDone ? popup : ''}
                </div>
            `)
        }

        $(".wrapper__child--award-list").empty();
        const maximumReward = 4;
        for (let i = 0; i < maximumReward; i++) {
            const rewardItem = eventData.dailyActivity.reward[i];
            if (!rewardItem) continue;

            const imgUrl = reward[rewardItem.name] ? reward[rewardItem.name].img : '';

            $(".wrapper__child--award-list").append(`
                <div class="wrapper__child--award-item">
                    <img src="${imgUrl}" alt="">
                </div>
            `)
        }
    };

    function addDateElementEmpty(dayOfWeek) {
        $(`#dailyCheck-${dayOfWeek} .dailyCheck__check--container`).append(`
            <div class="dailyCheck__item--empty"></div>
        `);
    };

    function addDateElement(dayOfWeek, date, currentDay, isReceived, rewardItem) {
        let imgUrl = "";
        const isDone = date < currentDay || isReceived;
        const isCurrent = date === currentDay;

        if (isDone) {
            imgUrl = 'imgs/check.png';
        } else {
            imgUrl = reward[rewardItem[0].name] ? reward[rewardItem[0].name].img : '';
        }
        $(`#dailyCheck-${dayOfWeek} .dailyCheck__check--container`).append(`
            <div class="dailyCheck__item ${isDone ? 'done' : isCurrent ? 'in__progress' : 'is__coming'}" id="ngay-${date}">
                <img src="${imgUrl}" alt="" class="icon__daily">
                ${isDone ? '<div class="check__box"></div>' : ''}
            </div>
        `);
    };

    // <div class="check__box"></div>

    $("body").on("keyup", function (event) {
        if (event.which == 27) {
            $.post('https://buzzer-cusInventory/closeinv', JSON.stringify({}), (retVal) => {
                if (retVal) {
                    "Bỏ function toggle false vào đây"
                }
            });
        }
    });
});
