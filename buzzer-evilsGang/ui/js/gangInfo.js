const gangLevels = [
  {
    flagSrc: "./imgs/gangBadge/level1.png",
    info: "gang cấp 1",
  },
  {
    flagSrc: "./imgs/gangBadge/level2.png",
    info: "gang cấp 2",
  },
  {
    flagSrc: "./imgs/gangBadge/level3.png",
    info: "gang cấp 3",
  },
  {
    flagSrc: "./imgs/gangBadge/level4.png",
    info: "gang cấp 4",
  },
  {
    flagSrc: "./imgs/gangBadge/level5.png",
    info: "gang cấp 5",
  },
  {
    flagSrc: "./imgs/gangBadge/level6.png",
    info: "gang cấp 6",
  },
  {
    flagSrc: "./imgs/gangBadge/level7.png",
    info: "gang cấp 7",
  },
];

$(function () {
  const $gangUpgradeBtn = $(".gang__upgrade--btn");
  const $gangCloseUpgrade = $("#close-upgrade");
  const $gangAwardBtn = $("#gift-award");
  const $gangCloseAward = $("#close-award");
  const $gangUpgradeWrapper = $(".gang__upgrade--wrapper");
  const $gangAwardWrapper = $(".gang__award--wrapper");
  const $gangUpgradeNavbar = $(".gang__upgrade--navbar");
  const $gangKickMemberBtn = $("#kick-member");
  const $gangExistBtn = $("#gang-exist");
  const $gangDeleteBtn = $("#gang-delete");
  const $editField = $("#editField");
  const $editName = $("#edit-name");
  const $editAnnounce = $("#edit-announce");
  const $acceptEdit = $("#accept-edit");
  const $cancelEdit = $("#cancel-edit");
  const $inviteRequestBtn = $("#gang-request-list");
  const $gangCloseInvite = $("#close-invite");
  const $gangManageBtn = $("#gang-manage");
  const $closeManage = $("#close-manage");
  const $gangMenuBtn = $("#gangMenuBtn");
  const $closeGangMenu = $("#close-gangMenu");
  let player;
  var isAnimating = false;

  $gangUpgradeBtn.on("click", function (e) {
    e.preventDefault();
    $gangUpgradeWrapper.css("animation", "fadeInScale 0.5s forwards");
    $gangUpgradeNavbar.css("animation", "fadeInScale 0.5s forwards");
    $gangUpgradeWrapper.off(
      "webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend"
    );
    $(".gang__upgrade--bottom-btn").addClass("hide");
    $gangUpgradeContainer.fadeIn("100");

    const index = 1;
    $(
      ".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily"
    ).empty();
    for (let i = 0; i < 4; i++) {
      const reward = BZ.Config.Level[index].DailyReward[i];
      $(".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily")
        .append(`
                <div class="gang__upgrade--award-item">
                    <img src="https://cfx-nui-inventory/html/build/assets/items/${reward.name}.png" alt="">
                </div>
            `);
    }

    let requiredUpgradeItem = "";
    for (const key in BZ.Config.Level[index].UpgradeItem) {
      const item = BZ.Config.Level[index].UpgradeItem[key];
      requiredUpgradeItem += `${item.amount} ${item.label.toLowerCase()}, `;
    }
    $(".gang__upgrade--bottom-content").text(
      `Cần ${requiredUpgradeItem.slice(0, -2) + ""} để nâng cấp lên level này`
    );

    $(
      ".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-upgrade"
    ).empty();

    for (let i = 0; i < 4; i++) {
      const reward = BZ.Config.Level[index].UpgradeReward[i];
      if (!reward) {
        continue;
      }
      $(".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-upgrade")
        .append(`
                <div class="gang__upgrade--award-item">
                    <img src="https://cfx-nui-inventory/html/build/assets/items/${reward.name}.png" alt="">
                </div>
            `);
    }
  });

  $gangCloseUpgrade.on("click", function (e) {
    e.preventDefault();
    $gangUpgradeWrapper.css("animation", "fadeOutScale 0.5s forwards");
    $gangUpgradeNavbar.css("animation", "fadeOutScale 0.5s forwards");
    $gangUpgradeWrapper.one(
      "webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend",
      function () {
        $gangUpgradeContainer.fadeOut("50");
      }
    );
    $(".gang__upgrade--navbar-item").removeClass("active");
    $("#firstOpen").addClass("active");
    $(".gang__upgrade--bottom-btn").addClass("hide");

    setTimeout(() => {
      $(".gang__upgrade--flag").attr("src", "./imgs/gangBadge/level1.png");
      $(".gang__upgrade--info").text("gang cấp 1");
    }, 500);
  });

  $(".gang__upgrade--navbar-item").on("click", function () {
    $(".gang__upgrade--navbar-item.active").removeClass("active");
    $(this).addClass("active");

    let index = $(this).index();

    var newImgSrc = gangLevels[index].flagSrc;
    var $flag = $(".gang__upgrade--flag");

    $flag.css("opacity", "0");

    $("<img/>")
      .on("load", function () {
        $flag.attr("src", newImgSrc);
        $flag.animate({ opacity: "1" }, 300);
      })
      .attr("src", newImgSrc);

    $(".gang__upgrade--info").text(gangLevels[index].info);
    index++;
    if (BZ.Gang.gangLevel + 1 == index) {
      $(".gang__upgrade--bottom-btn").removeClass("hide");
    } else {
      $(".gang__upgrade--bottom-btn").addClass("hide");
    }

    $(
      ".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily"
    ).empty();
    for (let i = 0; i < 4; i++) {
      const reward = BZ.Config.Level[index].DailyReward[i];
      $(".gang__upgrade--award-wrapper.gang__upgrade--award-wrapper-daily")
        .append(`
                <div class="gang__upgrade--award-item">
                    <img src="https://cfx-nui-inventory/html/build/assets/items/${reward.name}.png" alt="">
                </div>
            `);
    }
  });

  $gangAwardBtn.on("click", function (e) {
    e.preventDefault();
    $gangAwardWrapper.css("animation", "fadeInScale 0.5s forwards");
    $gangAwardWrapper.off(
      "webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend"
    );

    $gangAwardDaily.fadeIn("100");
  });

  $gangCloseAward.on("click", function (e) {
    e.preventDefault();
    $gangAwardWrapper.css("animation", "fadeOutScale 0.5s forwards");
    $gangAwardWrapper.css("animation", "fadeOutScale 0.5s forwards");
    $gangAwardWrapper.one(
      "webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend",
      function () {
        $gangAwardDaily.fadeOut("50");
      }
    );
  });

  $(document).on("contextmenu", ".gang__info--item", (e) => {
    e.preventDefault();
    playerIdentifier = $(e.currentTarget).attr("identifier");
    player = {};
    player.identifier = playerIdentifier;
    if (BZ.PlayerData.identifier === playerIdentifier) {
      return;
    }
    player.name = $(e.currentTarget)
      .find(".gang__info--item-name:first")
      .text()
      .trim();
    $(".kicked-player-name").text(player.name);
    var newTop =
      $(e.currentTarget).offset().top + $(e.currentTarget).height() - 16;
    var newRight =
      $(window).width() -
      ($(e.currentTarget).offset().left + $(e.currentTarget).width()) -
      228.5;
    $teamAction.css({
      top: newTop + "px",
      right: newRight + "px",
      animation: "none",
      display: "none",
    });

    requestAnimationFrame(function () {
      $teamAction.css("animation", "slideIn 0.5s forwards").show();
    });
  });

  $(document).on("click", function (e) {
    if (!$(e.target).closest(".gang__team--action").length) {
      $teamAction.css({
        animation: "slideOut 0.5s forwards",
      });

      setTimeout(function () {
        $teamAction.hide().css("animation", "");
      }, 500);
      
    }
  });

  $(".setinventory-position").on("click", function (e) {
    e.preventDefault();
    $.post("https://buzzer-evilsGang/setInventoryPos", {}, (retVal) => {
      if (retVal) {
        BZ.Functions.showNotify("Đã đặt vị trí kho đồ")
      }
    });
  });

  $(".setgarage-position").on("click", function (e) {
    e.preventDefault();
    $.post("https://buzzer-evilsGang/setGaragePos", {}, (retVal) => {
      if (retVal) {
        BZ.Functions.showNotify("Đã đặt vị trí kho đồ")
      }
    });
  });

  $(".setcloth-position").on("click", function (e) {
    e.preventDefault();
    $.post("https://buzzer-evilsGang/setClothesPos", {}, (retVal) => {
      if (retVal) {
        BZ.Functions.showNotify("Đã đặt vị trí kho đồ")
      }
    });
  });

  $(".gang__award--daily-btn").on("click", function (e) {
    e.preventDefault();
    $.post("https://buzzer-evilsGang/receiveDailyReward", {}, (retVal) => {
      if (retVal) {
        $(".gift__notify").hide();
        $(".gang__award--daily-btn")
          .text("Đã nhận")
          .prop("disabled", true)
          .css({
            background:
              'url("./imgs/greenBtnHover.png") center center no-repeat',
            "background-size": "100% 100%",
            color: "#C8FF53",
            "text-shadow": "0 0 4px #47C20D",
            "box-shadow": "none",
            cursor: "default",
            "pointer-events": "none",
          });
        BZ.Functions.showNotify(`Bạn đã nhận quà hằng ngày`);
      }
    });
  });

  $gangKickMemberBtn.on("click", function (e) {
    e.preventDefault();
    BZ.Functions.openRequest(
      `bạn có chắc muốn mời người chơi <span>hwan</span> ra khỏi gang?`,
      `Trong vòng 24h, bạn không thể xét duyệt <span>hwan</span> vào gang`,
      [
        {
          type: "btn__danger",
          content: "hủy",
        },
        {
          type: "btn__success",
          content: "kick",
          callback: function () {
            $.post(
              "https://buzzer-evilsGang/kickFromGang",
              JSON.stringify({ indentifier: playerIdentifier }),
              (retVal) => {
                if (retVal) {
                  BZ.Functions.updateGangDetail(retVal);
                  BZ.Functions.showNotify(`Bạn đã kick ${player.name}`);
                }
              }
            );
          },
        },
      ]
    );
  });

  $gangExistBtn.on("click", function (e) {
    e.preventDefault();
    BZ.Functions.openRequest(
      `bạn có chắc muốn <span>thoát</span> khỏi gang?`,
      `Trong vòng 24h, bạn không thể xin vào lại gang`,
      [
        {
          type: "btn__danger",
          content: "hủy",
        },
        {
          type: "btn__success",
          content: "thoát gang",
          callback: function () {
            $.post(
              "https://buzzer-evilsGang/leaveGang",
              JSON.stringify({}),
              (retVal) => {
                if (retVal) {
                  $gangListWrapper.fadeOut("100");
                  $gangInfoWrapper.fadeOut("100");
                  $("body").fadeOut("100");
                  $.post(
                    "https://buzzer-evilsGang/close",
                    JSON.stringify({ msg: "Bạn đã thoát gang" })
                  );
                }
              }
            );
          },
        },
      ]
    );
  });

  $gangDeleteBtn.on("click", function (e) {
    e.preventDefault();
    BZ.Functions.openRequest(
      `bạn có chắc muốn <span>xóa</span> gang?`,
      `Lưu ý: Gang sẽ bị xóa vĩnh viễn`,
      [
        {
          type: "btn__danger",
          content: "hủy",
        },
        {
          type: "btn__success",
          content: "xóa gang",
          callback: function () {
            $.post(
              "https://buzzer-evilsGang/deleteGang",
              JSON.stringify({}),
              (retVal) => {
                if (retVal) {
                  $gangListWrapper.fadeOut("100");
                  $gangInfoWrapper.fadeOut("100");
                  $("body").fadeOut("100");
                  $.post(
                    "https://buzzer-evilsGang/close",
                    JSON.stringify({ msg: "Bạn đã xóa gang" })
                  );
                }
              }
            );
          },
        },
      ]
    );
  });

  $editName.on("click", function (e) {
    e.preventDefault();
    $editFieldContainer
      .fadeIn("100")
      .find(".gang__edit--wrapper")
      .removeClass("animate__fadeOutUp animate__fadeOutDown")
      .addClass("animate__fadeInLeft");
    $editField.attr("data-edit-type", "name");
    $editField.val($(".gang__info--name").text().trim());
    $editField.on("focus", function () {});
  });

  $editAnnounce.on("click", function (e) {
    e.preventDefault();
    $editFieldContainer
      .fadeIn("100")
      .find(".gang__edit--wrapper")
      .removeClass("animate__fadeOutUp animate__fadeOutDown")
      .addClass("animate__fadeInLeft");
    $editField.attr("data-edit-type", "announce");
    $editField.val($(".gang__showNotify--body").text().trim());
    $editField.on("focus", function () {});
  });

  $cancelEdit.on("click", function (e) {
    e.preventDefault();
    let editType = $editField.attr("data-edit-type");

    if (editType === "name") {
      $editFieldContainer
        .find(".gang__edit--wrapper")
        .removeClass("animate__fadeInLeft")
        .addClass("animate__fadeOutUp");
    } else {
      $editFieldContainer
        .find(".gang__edit--wrapper")
        .removeClass("animate__fadeInLeft")
        .addClass("animate__fadeOutDown");
    }

    setTimeout(() => {
      $editFieldContainer.fadeOut("100");
    }, 200);
  });

  $acceptEdit.on("click", function (e) {
    e.preventDefault();
    let editType = $editField.attr("data-edit-type");
    let updateMessage =
      editType === "name"
        ? "Đang cập nhật tên gang..."
        : "Đang cập nhật thông báo gang...";

    if (editType === "name") {
      $.post(
        "https://buzzer-evilsGang/renameGang",
        JSON.stringify({ newGangName: $editField.val() }),
        (retVal) => {
          BZ.Functions.updateGangDetail(retVal);
        }
      );
    } else if (editType === "announce") {
      $.post(
        "https://buzzer-evilsGang/editSlogan",
        JSON.stringify({ newSlogan: $editField.val() }),
        (retVal) => {
          BZ.Functions.updateGangDetail(retVal);
        }
      );
    }

    var $editFieldWrapper = $editFieldContainer.find(".gang__edit--wrapper");
    $editFieldWrapper.removeClass("animate__fadeInLeft");

    var $loaderContent;
    $(".gang__loader--content").remove();

    BZ.Functions.showLoadingMessage = (message, delay) => {
      setTimeout(function () {
        if ($loaderContent) {
          $loaderContent.remove();
        }
        $loaderContent = $("<div>")
          .addClass("gang__loader--content animate__animated animate__fadeInUp")
          .text(message);
        $gangLoadingWrapper.append($loaderContent);
      }, delay);
    };

    $gangLoadingWrapper.fadeIn("100");
    BZ.Functions.showLoadingMessage("Đang tải dữ liệu...", 0);
    BZ.Functions.showLoadingMessage(updateMessage, 2000);
    BZ.Functions.showLoadingMessage("Cập nhật thành công!", 4000);

    setTimeout(() => {
      $gangLoadingWrapper.fadeOut("100", function () {
        if (editType === "name") {
          $editFieldWrapper.addClass("animate__fadeOutUp");
        } else if (editType === "announce") {
          $editFieldWrapper.addClass("animate__fadeOutDown");
        }
      });
    }, 6000);

    $editFieldWrapper.on("animationend", function () {
      $editFieldContainer.fadeOut("100");
      $editFieldWrapper.off("animationend");
    });
  });

  $inviteRequestBtn.on("click", function (e) {
    e.preventDefault();
    $gangInviteContainer
      .fadeIn("100")
      .find(".gang__invite--wrapper")
      .removeClass("animate__zoomOut")
      .addClass("animate__zoomIn");
    $.post("https://buzzer-evilsGang/requestList", {}, (list) => {
      BZ.Functions.UpdateRequestList(list);
    });
  });

  BZ.Functions.animateCSS = (element, speed, animationName, callback) => {
    const $node = $(element);
    $node.addClass("animated " + animationName + " " + speed);

    BZ.Functions.handleAnimationEnd = () => {
      $node.removeClass("animated " + animationName + " " + speed);
      $node.off("animationend", BZ.Functions.handleAnimationEnd);

      if (typeof callback === "function") callback();
    };

    $node.on("animationend", BZ.Functions.handleAnimationEnd);
  };

  $(".manage__btn").on("click", function () {
    if (!$(this).hasClass("active-manage") && !isAnimating) {
      isAnimating = true;
      $(this).addClass("active-manage");
      $(".diary__btn").removeClass("active-diary");
      BZ.Functions.animateCSS(
        "#diary-form",
        "animate__faster",
        "animate__zoomOut",
        function () {
          $("#diary-form").hide();
          $("#manage-form").show();
          BZ.Functions.animateCSS(
            "#manage-form",
            "animate__faster",
            "animate__zoomIn",
            function () {
              isAnimating = false;
            }
          );
        }
      );
    }
  });

  $(".diary__btn").on("click", function () {
    if (!$(this).hasClass("active-diary") && !isAnimating) {
      isAnimating = true;
      $(this).addClass("active-diary");
      $(".manage__btn").removeClass("active-manage");
      BZ.Functions.animateCSS(
        "#manage-form",
        "animate__faster",
        "animate__zoomOut",
        function () {
          $("#manage-form").hide();
          $("#diary-form").show();
          BZ.Functions.animateCSS(
            "#diary-form",
            "animate__faster",
            "animate__zoomIn",
            function () {
              isAnimating = false;
            }
          );
        }
      );

      $.post("https://buzzer-evilsGang/logs", JSON.stringify({}), (retVal) => {
        if (retVal) {
          $(".gang__diary--list").empty();
          for (const data of retVal) {
            const dateTime = moment(data.date * 1000).format(
              "DD-MM-YYYY HH:mm:ss"
            );
            $(".gang__diary--list").append(`
              <div class="gang__diary--listItem">
                <div class="gang__diary--listItem-date">${dateTime}</div>
                <div class="gang__diary--listItem-desc">
                  ${data.log}
                </div>
              </div>
            `);
          }
        }
      });
    }
  });

  // $('.gang__manage--roleList-wrapper').on('scroll', function() {
  //     $('.gang__manage--actionList-wrapper').scrollTop($(this).scrollTop());
  // });

  // $('.gang__manage--actionList-wrapper').on('scroll', function() {
  //     $('.gang__manage--roleList-wrapper').scrollTop($(this).scrollTop());
  // });

  $gangCloseInvite.on("click", function (e) {
    e.preventDefault();
    $gangInviteContainer
      .find(".gang__invite--wrapper")
      .removeClass("animate__zoomIn")
      .addClass("animate__zoomOut");
    setTimeout(() => {
      $gangInviteContainer.fadeOut("100");
    }, 200);
  });

  $gangManageBtn.on("click", function (e) {
    e.preventDefault();
    $gangManageContainer
      .fadeIn("100")
      .find(".gang__manage--wrapper")
      .removeClass("animate__zoomOut")
      .addClass("animate__zoomIn");

    BZ.Functions.resetTabs();
  });

  $closeManage.on("click", function (e) {
    e.preventDefault();
    $gangManageContainer
      .find(".gang__manage--wrapper")
      .removeClass("animate__zoomIn")
      .addClass("animate__zoomOut");

    setTimeout(() => $gangManageContainer.fadeOut("100"), 50);
  });

  $(".gang__mange--roleBtn").on("click", function (e) {
    const grade = Number($(this).attr("role-grade"));
    const memBoss = BZ.Gang.members.sort(
      (m) => m.grade === grade || m.isOnline === true
    );
    $(".gang__mange--roleBtn").removeClass("active");
    $(this).addClass("active");
    if (memBoss.length > 0) {
      $(".gang__manage--roleList-wrapper").empty();
      for (const member of memBoss) {
        const isOnline = member.isOnline ? "online" : "offline";
        $(".gang__manage--roleList-wrapper").append(`
                    <div class="gang__manage--roleList-component">
                        <div class="gang__manage--roleList-item" identifier=${
                          member.identifier
                        }>
                            <div class="gang__manage--roleList-itemComponent">
                                <div class="gang__manage--roleList-itemContent gang__manage--roleList-name">${
                                  member.name
                                }</div>
                            </div>
                            <div class="gang__manage--roleList-itemComponent">
                                <div class="gang__manage--roleList-itemContent gang__manage--roleList-status ${isOnline}">${isOnline}</div>
                            </div>
                            <div class="gang__manage--roleList-itemComponent">
                                <div class="gang__manage--roleList-itemContent gang__manage--roleList-role">${
                                  BZ.Gang.gangGrade[member.grade].label
                                }</div>
                            </div>
                            <div class="gang__manage--roleList-itemComponent">
                                <img src="./imgs/gangBadge/${
                                  BZ.Gang.gangGrade[member.grade].name
                                }Badge.png" alt="" class="gang__manage--roleList-badge">
                            </div>
                        </div>
                        <div class="gang__manage--actionList-item btn-setGrade" is-active="0">
                          <img src="./imgs/checkAction.png" alt="" class="check__icon">
                        </div>
                    </div>

                `);
      }
    }
  });

  BZ.Functions.resetTabs = () => {
    if (!$(".manage__btn").hasClass("active-manage")) {
      $(".diary__btn").removeClass("active-diary");
      $(".manage__btn").addClass("active-manage");
      $("#manage-form").show();
      $("#diary-form").hide();
    }
  };

  BZ.Functions.updateGangDetail = (gang) => {
    console.log(gang);
    gang.members.sort((a, b) => b.grade - a.grade);
    BZ.Gang = gang;
    $(".gang__info--name").text(gang.gangLabel);
    $("#gang-info-bossName").text(gang.bossInfo.name);
    $("#gang-info-managerName").text(gang.bossInfo.name);
    $("#gang-info-level").text(gang.gangLevel);
    $(".current__gang--members").text(gang.gangMembers);
    $(".gang__showNotify--body").text(gang.gangText);
    const numsOnline = gang.members.filter(
      (mem) => mem.isOnline === true
    ).length;
    $("#gang-info-nums-online").text(numsOnline);
    $("#gang-info-nums-offline").text(gang.members.length - numsOnline);
    const gangList = $(".gang__info--list");
    gangList.empty();

    const level = gang.gangLevel;
    $(".gang__info--badge-level").attr(
      "src",
      `./imgs/gangBadge/level${level}.png`
    );
    const maxMember = BZ.Config.Level[Number(level)]?.MaxMember ?? 0;
    $(".total__gang--members").text(maxMember);
    const members = gang.members;
    for (const mem of members) {
      gangList.append(`
                <div class="gang__info--item gang__item--hover" identifier="${
                  mem.identifier
                }">
                    <div class="gang__info--item-component">
                        <div class="gang__info--item-content gang__info--item-name">${
                          mem.name
                        }</div>
                    </div>
                    <div class="gang__info--item-component">
                        <div class="gang__info--item-content gang__info--item-status ${
                          mem.isOnline ? "online" : "offline"
                        }">${mem.isOnline ? "online" : "offline"}</div>
                    </div>
                    <div class="gang__info--item-component">
                        <div class="gang__info--item-content gang__info--item-role">${
                          gang.gangGrade[mem.grade].label
                        }</div>
                    </div>
                    <div class="gang__info--item-component">
                        <img src="./imgs/gangBadge/${
                          gang.gangGrade[mem.grade].name
                        }Badge.png" alt="" class="gang__info--badge">
                    </div>
                </div>
            `);
    }

    $(".gang__info--action").css({
      "justify-content": "flex-end",
    });

    $gangExistBtn.css({
      width: "9.25vw",
    });

    if (BZ.PlayerData.grade >= 3) {
      $gangManageBtn.removeClass("hide");
      $inviteRequestBtn.removeClass("hide");
      $editName.removeClass("hide");
      $editAnnounce.removeClass("hide");
      $(".gang__upgrade--bottom-btn").removeClass("hide");

      $(".gang__info--action").css({
        "justify-content": "center",
      });

      $gangExistBtn.css({
        width: "41%",
      });
    } else {
      $gangManageBtn.addClass("hide");
      $inviteRequestBtn.addClass("hide");
      $editName.addClass("hide");
      $editAnnounce.addClass("hide");
      $(".gang__upgrade--bottom-btn").addClass("hide");
    }

    if (BZ.PlayerData.identifier === gang.bossInfo.identifier) {
      $gangExistBtn.hide();
      $gangDeleteBtn.removeClass("hide");
    }

    BZ.Functions.updateDailyReward(level);
    BZ.Functions.updateManager(gang, { activeFirstButton: true });
  };

  BZ.Functions.updateDailyReward = (level) => {
    $(".gang__award--daily-warpper").empty();
    for (const i in BZ.Config.Level[level].DailyReward) {
      if (Object.hasOwnProperty.call(BZ.Config.Level[level].DailyReward, i)) {
        const reward = BZ.Config.Level[level].DailyReward[i];
        $(".gang__award--daily-warpper").append(`
                    <div class="gang__award--daily-item">
                        <img src="https://cfx-nui-inventory/html/build/assets/items/${reward.name}.png" alt="">
                    </div>
                `);
      }
    }
  };

  BZ.Functions.updateManager = (gang, options) => {
    const memBoss = gang.members.filter((m) => m.grade === 4);
    const memManager = gang.members.filter((m) => m.grade === 3);
    const memSecretary = gang.members.filter((m) => m.grade === 2);
    const memLady = gang.members.filter((m) => m.grade === 1);
    const memRecruit = gang.members.filter((m) => m.grade === 0);
    $(".gang__manage--roleContent.role-boss").text(memBoss.length);
    $(".gang__manage--roleContent.role-manager").text(memManager.length);
    $(".gang__manage--roleContent.role-secretary").text(memSecretary.length);
    $(".gang__manage--roleContent.role-lady").text(memLady.length);
    $(".gang__manage--roleContent.role-recruit").text(memRecruit.length);
    if (options?.activeFirstButton) {
      $(".gang__mange--roleBtn").removeClass("active");
      $(".gang__mange--roleBtn:first").addClass("active");
    }
    $(".gang__manage--roleList-wrapper").empty();
    for (const member of gang.members) {
      const isOnline = member.isOnline ? "online" : "offline";
      $(".gang__manage--roleList-wrapper").append(`
                <div class="gang__manage--roleList-component">
                    <div class="gang__manage--roleList-item" identifier="${
                      member.identifier
                    }" grade="${member.grade}">
                        <div class="gang__manage--roleList-itemComponent">
                            <div class="gang__manage--roleList-itemContent gang__manage--roleList-name">${
                              member.name
                            }</div>
                        </div>
                        <div class="gang__manage--roleList-itemComponent">
                            <div class="gang__manage--roleList-itemContent gang__manage--roleList-status ${isOnline}">${isOnline}</div>
                        </div>
                        <div class="gang__manage--roleList-itemComponent">
                            <div class="gang__manage--roleList-itemContent gang__manage--roleList-role">${
                              gang.gangGrade[member.grade].label
                            }</div>
                        </div>
                        <div class="gang__manage--roleList-itemComponent">
                            <img src="./imgs/gangBadge/${
                              gang.gangGrade[member.grade].name
                            }Badge.png" alt="" class="gang__manage--roleList-badge">
                        </div>
                    </div>
                    <div class="gang__manage--actionList-item btn-setGrade" is-active="0">
                        <img src="./imgs/checkAction.png" alt="" class="check__icon">
                    </div>
                </div>
            `);
    }
  };

  BZ.Functions.UpdateRequestList = (list) => {
    if (list.length === 0) {
      $(".notify_request").hide();
    } else {
      $(".notify_request").show();
    }
    $(".gang__invite--list").empty();
    for (const identifier in list) {
      if (Object.hasOwnProperty.call(list, identifier)) {
        const p = list[identifier];
        $(".gang__invite--list").append(`
            <div class="gang__invite--item" identifier="${identifier}">
                <div class="gang__invite--item-eles">
                    <div class="gang__invite--item-content gang__invite--item-name">${
                      p.name
                    }</div>
                </div>
                <div class="gang__invite--item-eles">
                    <div class="gang__invite--item-content gang__invite--item-status ${
                      p.isOnline ? "online" : "offline"
                    }">${p.isOnline ? "online" : "offline"}</div>
                </div>
                <div class="gang__invite--item-eles">
                    <div class="gang__invite--item-btn" id="accept-invite" identifier="${identifier}">duyệt</div>
                    <div class="gang__invite--item-btn" id="cancel-invite" identifier="${identifier}">từ chối</div>
                </div>
            </div>
        `);
      }
    }
  };

  $(document).on("click", ".btn-setGrade", (e) => {
    const isActive = $(e.currentTarget).attr("is-active");
    if (isActive == 0) {
      $(e.currentTarget).addClass("active");
      $(e.currentTarget).attr("is-active", 1);
    } else {
      $(e.currentTarget).removeClass("active");
      $(e.currentTarget).attr("is-active", 0);
    }
  });

  $(document).on("click", ".gang__manage--actionAccept-btn", (e) => {
    const grade = $(".gang__mange--roleBtn.active").attr("role-grade");
    const memeberList = $(`.gang__manage--roleList-item`);
    const members = [];
    memeberList.each(function (index, element) {
      const $this = $(this);
      const selectedMemeber = $this
        .parent()
        .find(`.gang__manage--actionList-item.active`);
      const identifier = $this.attr("identifier");
      selectedMemeber.each(function (index, element) {
        members.push(identifier);
      });
    });

    if (members.length > 0) {
      $.post(
        "https://buzzer-evilsGang/setGrade",
        JSON.stringify({ members: members, grade: grade }),
        (retVal) => {
          BZ.Gang = retVal;
          BZ.Functions.updateManager(retVal);
          BZ.Functions.updateGangDetail(BZ.Gang);
        }
      );
    }
  });

  $(".gang__upgrade--bottom-btn").on("click", function () {
    $.post(
      "https://buzzer-evilsGang/upgradeGang",
      JSON.stringify({}),
      (retVal) => {
        if (retVal) {
          BZ.Functions.updateGangDetail(retVal);
          $gangCloseUpgrade.trigger("click");
        }
      }
    );
  });

  $(document).on("click", "#accept-invite", (e) => {
    const identifier = $(e.currentTarget).attr("identifier");
    $.post(
      "https://buzzer-evilsGang/approveToGang",
      JSON.stringify({ identifier: identifier }),
      (retVal) => {
        if (retVal) {
          BZ.Functions.showNotify(`Duyệt thành công`);
          BZ.Functions.UpdateRequestList(retVal);
        }
      }
    );
  });

  $(document).on("click", "#cancel-invite", (e) => {
    const identifier = $(e.currentTarget).attr("identifier");
    $.post(
      "https://buzzer-evilsGang/rejectJoinGang",
      JSON.stringify({ identifier: identifier }),
      (retVal) => {
        if (retVal) {
          BZ.Functions.showNotify(`Đã từ chối`);
          BZ.Functions.UpdateRequestList(retVal);
        }
      }
    );
  });

  $gangMenuBtn.on("click", (e) => {
    $.post(
      "https://buzzer-evilsGang/checkHouse",
      JSON.stringify({}),
      (retVal) => {
        if (retVal && retVal.status) {
          e.preventDefault();
          $gangMenuBtn.attr("src", "./imgs/menuGangActive.png");
          $gangMenuContainer.fadeIn("100").find(".gang__menu--wrapper").removeClass("animate__zoomOut").addClass("animate__zoomIn");
        } else {
          BZ.Functions.showNotify(retVal.msg);
        }
      }
    );

  });

  $closeGangMenu.on("click", function (e) {
    e.preventDefault();

    $gangMenuContainer
      .find(".gang__menu--wrapper")
      .removeClass("animate__zoomIn")
      .addClass("animate__zoomOut");
    setTimeout(() => {
      $gangMenuContainer.fadeOut("100");
      $gangMenuBtn.attr("src", "./imgs/menuGang.png");

      $(".gang__menu--sideBar-item").removeClass("active");
      $(".gang__menu--sideBar-item.datKhoGang").addClass("active");
      $(".gang__menu--screen").hide();
      $("#datViTriKho").show();
  
      $('.gang__menu--sideBar-item .arrowBtn').css({
        'opacity': '0',
        'visibility': 'hidden'
      });
      
      $(".gang__menu--sideBar-item.datKhoGang").find('.arrowBtn').css({
        'opacity': '1',
        'visibility': 'visible'
      });
    }, 200);
  });
  
  function handleSidebarItemClick(activeClass, screenId) {
    $(".gang__menu--sideBar-item").removeClass("active");
    activeClass.addClass("active");
  
    $(".gang__menu--screen").not(`#${screenId}`).hide();
  
    $(`#${screenId}`).show().addClass("animate__zoomIn").on("animationend", function () {
      $(this).removeClass("animate__zoomIn");
      $(this).off("animationend");
    });
  
    $('.gang__menu--sideBar-item .arrowBtn').css({
      'opacity': '0',
      'visibility': 'hidden'
    });
    activeClass.find('.arrowBtn').css({
      'opacity': '1',
      'visibility': 'visible'
    });
  };

  $(".gang__menu--sideBar-item.datKhoGang").click(function (e) {
    e.preventDefault();
    handleSidebarItemClick($(this), 'datViTriKho');

    $.post("https://buzzer-evilsGang/logs", JSON.stringify({}), (retVal) => {
        if (retVal) {
          const menuList = $("#datViTriKho .gang__menu--list");
          menuList.empty();

          retVal = retVal.filter(l => l.type === "inventory");
          for (const data of retVal) {
            const time = moment(data.date * 1000).format(
              "HH:mm"
            );

            const date = moment(data.date * 1000).format(
              "DD-MM-YYYY "
            );
            
            menuList.append(`
              <div class="gang__menu--list-item">
                <div class="gang__menu--item-dateWrapper">
                  <div class="gang__menu--item-content" id="datKhoGang-time">${time}</div>
                  <div class="gang__menu--item-content" id="datKhoGang-date">${date}</div>
                </div>
                <div class="gang__menu--item-mainContentWrapper">
                  <img src="./imgs/arrow.png" alt="" class="arrow__icon">
                  <div class="gang__menu--item-mainContent">${data.log}</div>
                </div>
              </div>
            `);
          }
        }
      });
  });

  $(".gang__menu--sideBar-item.dataGarageGang").click(function (e) {
    e.preventDefault();
    handleSidebarItemClick($(this), 'datViTriGarageGang');

    $.post("https://buzzer-evilsGang/logs", JSON.stringify({}), (retVal) => {
      if (retVal) {
        const menuList = $("#datViTriGarageGang .gang__menu--list");
        menuList.empty();

        retVal = retVal.filter(l => l.type === "garage");
        for (const data of retVal) {
          const time = moment(data.date * 1000).format(
            "HH:mm"
          );

          const date = moment(data.date * 1000).format(
            "DD-MM-YYYY "
          );
          
          menuList.append(`
            <div class="gang__menu--list-item">
              <div class="gang__menu--item-dateWrapper">
                <div class="gang__menu--item-content" id="datKhoGang-time">${time}</div>
                <div class="gang__menu--item-content" id="datKhoGang-date">${date}</div>
              </div>
              <div class="gang__menu--item-mainContentWrapper">
                <img src="./imgs/arrow.png" alt="" class="arrow__icon">
                <div class="gang__menu--item-mainContent">${data.log}</div>
              </div>
            </div>
          `);
        }
      }
    });
  });

  $(".gang__menu--sideBar-item.capQuyenMoKhoGang").click(function (e) {
    BZ.Functions.showNotify("Chức năng này đang xây dựng")
    return;
    e.preventDefault();
    handleSidebarItemClick($(this), 'capQuyenMoKho');

    const memBoss = BZ.Gang.members.sort(
      (m) => m.isOnline === true
    );
      $("#capQuyenMoKho").empty();
      for (const member of memBoss) {
        const isOnline = member.isOnline ? "online" : "offline";
        $("#capQuyenMoKho").append(`
          <div class="gang__menu--roleList-component">
            <div class="gang__menu--roleList-item" identifier=${
              member.identifier
            }>
              <div class="gang__menu--roleList-itemComponent">
                <div
                  class="gang__menu--roleList-itemContent gang__menu--roleList-name"
                >
                  ${
                    member.name
                  }
                </div>
              </div>
              <div class="gang__menu--roleList-itemComponent">
                <div
                  class="gang__menu--roleList-itemContent gang__menu--roleList-status ${isOnline}"
                >
                  ${isOnline}
                </div>
              </div>
              <div class="gang__menu--roleList-itemComponent">
                <div
                  class="gang__menu--roleList-itemContent gang__menu--roleList-role"
                >
                ${
                  BZ.Gang.gangGrade[member.grade].label
                }
                </div>
              </div>
              <div class="gang__menu--roleList-itemComponent">
                <img
                  src="./imgs/gangBadge/${
                    BZ.Gang.gangGrade[member.grade].name
                  }Badge.png"
                  alt=""
                  class="gang__menu--roleList-badge"
                />
              </div>
            </div>
            <div class="gang__menu--actionList-item">
              <img
                src="./imgs/checkAction.png"
                alt=""
                class="check__icon"
              />
            </div>
          </div>
                `);
    }
  });

  $(".gang__menu--sideBar-item.datTuDo").click(function (e) {
    e.preventDefault();
    handleSidebarItemClick($(this), 'datViTriTuDo');

    $.post("https://buzzer-evilsGang/logs", JSON.stringify({}), (retVal) => {
      if (retVal) {
        const menuList = $("#datViTriTuDo .gang__menu--list");
        menuList.empty();

        retVal = retVal.filter(l => l.type === "garage");
        for (const data of retVal) {
          const time = moment(data.date * 1000).format(
            "HH:mm"
          );

          const date = moment(data.date * 1000).format(
            "DD-MM-YYYY "
          );
          
          menuList.append(`
            <div class="gang__menu--list-item">
              <div class="gang__menu--item-dateWrapper">
                <div class="gang__menu--item-content" id="datKhoGang-time">${time}</div>
                <div class="gang__menu--item-content" id="datKhoGang-date">${date}</div>
              </div>
              <div class="gang__menu--item-mainContentWrapper">
                <img src="./imgs/arrow.png" alt="" class="arrow__icon">
                <div class="gang__menu--item-mainContent">${data.log}</div>
              </div>
            </div>
          `);
        }
      }
    });
  });
});
