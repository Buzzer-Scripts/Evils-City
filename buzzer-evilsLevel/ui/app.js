let lastExp = 0;
let startPercentage = 0;
let targetPercentage = 0;
let animationInProgress = false;
let isIncreasing = true;
let Exp = [
    0,
	800, 2100, 3800, 6100, 9500,
	12500, 16000, 19800, 24000, 28500,
	33400, 38700, 44200, 50200, 56400, 
	63000, 69900, 77100, 84700, 92500,
    100700, 109200, 118000, 127100, 136500, 
	146200,	156200, 166500, 177100, 188000, 
	199200, 210700, 222400, 234500, 246800, 
	259400, 272300, 285500, 299000, 312700, 
	326800, 341000, 355600, 370500, 385600, 
	401000, 416600, 432600, 448800, 465200, 
	482000, 499000, 516300, 533800, 551600,
	569600, 588000, 606500, 625400, 644500, 
	663800, 683400, 703300, 723400, 743800, 
	764500, 785400, 806500, 827900, 849600, 
	871500, 893600, 916000, 938700, 961600, 
	984700, 1008100, 1031800, 1055700, 1079800, 
	1104200, 1128800, 1153700, 1178800, 1204200, 
	1229800, 1255600, 1281700, 1308100, 1334600, 
	1361400, 1388500, 1415800, 1443300, 1471100, 
	1499100, 1527300, 1555800, 1584350
]

$(function() {

    window.addEventListener('message', function(e) {
        let item = e.data;

		switch (item.action) {
			case 'toggle':
				toggle(item.status);
				break;
			case 'setExp':
				setExp(item.amount);
				break;
			case 'addExp':
				addExp(item.amount);
				break;
			case 'removeExp':
				removeExp(item.amount);
				break;
		}
    });

	async function setExp(amount) {
		let currentLevel = getCurrentLevel(amount);
		let cExp = Exp[currentLevel];
		let nExp = Exp[currentLevel + 1] || "MAX";

		toggle(true);
	
		$("#current-level").html(currentLevel);
		$("#next-level").html(currentLevel < Exp.length - 1 ? currentLevel + 1 : "MAX");
	
		if (nExp !== "MAX") {
			await new Promise(resolve => animateProgressWithDuration(500, 0, (amount - cExp) / (nExp - cExp) * 100, new Date().getTime(), 'increase', resolve));
		} else {
			await new Promise(resolve => animateProgressWithDuration(500, 0, 100, new Date().getTime(), resolve));
		}

		lastExp = amount;

		setTimeout(() => {
			toggle(false);
		}, 10000);
	};	
	
	async function addExp(amount) {
		let newExp = lastExp + amount;
		let currentLevel = getCurrentLevel(newExp);
		let prevLevel = getCurrentLevel(lastExp);
		let cExp = Exp[currentLevel];
		let nExp = Exp[currentLevel + 1] || "MAX";

		toggle(true);
	
		if (prevLevel < currentLevel) {
			for (let level = prevLevel; level < currentLevel; level++) {
				let prevLevelExp = Exp[level];
				let nextLevelExp = Exp[level + 1];
				$("#current-level").html(level);
				$("#next-level").html(level + 1);
	
				animateLevelUp();
	
				await new Promise(resolve => animateProgressWithDuration(500, (lastExp - prevLevelExp) / (nextLevelExp - prevLevelExp) * 100, 100, new Date().getTime(), 'increase', resolve));
				lastExp = nextLevelExp;
	
				console.log(`Chúc mừng! Bạn đã đạt cấp ${level + 1}`);
			}
		}
	
		$("#current-level").html(currentLevel);
		$("#next-level").html(currentLevel < Exp.length - 1 ? currentLevel + 1 : "MAX");
	
		if (nExp !== "MAX") {
			await new Promise(resolve => animateProgressWithDuration(500, (lastExp - cExp) / (nExp - cExp) * 100, (newExp - cExp) / (nExp - cExp) * 100, new Date().getTime(), 'increase', resolve));
		} else {
			await new Promise(resolve => animateProgressWithDuration(500, (lastExp - cExp) / (Exp[Exp.length - 1] - cExp) * 100, 100, new Date().getTime(), 'increase', resolve));
		}

		lastExp = newExp;

		setTimeout(() => {
			toggle(false);
		}, 10000);
	};
			
	async function removeExp(amount) {
		let newExp = lastExp - amount;
		if (newExp < 0) {
			newExp = 0;
		};
	
		let currentLevel = getCurrentLevel(newExp);
		let prevLevel = getCurrentLevel(lastExp);
	
		toggle(true);
	
		if (prevLevel > currentLevel) {
			for (let level = prevLevel; level > currentLevel; level--) {
				let prevLevelExp = Exp[level - 1];
				let nextLevelExp = Exp[level];
				$("#current-level").html(level);
				$("#next-level").html(level - 1);
	
				$(".level__content").animate({ 'zoom': 1.25 }, 400).delay(100).animate({ 'zoom': 1 }, 400);
	
				let cExp = Exp[level - 1];
				let nExp = Exp[level] || "MAX";
	
				let percentageFrom = (lastExp - cExp) / (nExp - cExp) * 100;
				let percentageTo = (prevLevelExp - cExp) / (nExp - cExp) * 100;
	
				await new Promise(resolve => animateProgressWithDuration(500, percentageFrom, percentageTo, new Date().getTime(), 'decrease', resolve));
				lastExp = prevLevelExp;
			}
		}
	
		let cExp = Exp[currentLevel];
		let nExp = Exp[currentLevel + 1] || "MAX";
	
		$("#current-level").html(currentLevel);
		$("#next-level").html(currentLevel < Exp.length - 1 ? currentLevel + 1 : "MAX");
	
		let percentageFrom = (lastExp - cExp) / (nExp - cExp) * 100;
		let percentageTo = (newExp - cExp) / (nExp - cExp) * 100;
	
		// Kiểm tra và xử lý giá trị NaN
		if (isNaN(percentageFrom)) {
			percentageFrom = 0;
		}
		if (isNaN(percentageTo)) {
			percentageTo = 0;
		}
	
		await new Promise(resolve => animateProgressWithDuration(500, percentageFrom, percentageTo, new Date().getTime(), 'decrease', resolve));
		lastExp = newExp;
	
		if (prevLevel > currentLevel) {
			$("#current-level").html(currentLevel);
			$("#next-level").html(currentLevel < Exp.length - 1 ? currentLevel + 1 : "MAX");
			$(".level__content").animate({ 'zoom': 1.25 }, 400).delay(100).animate({ 'zoom': 1 }, 400);
		}
	
		setTimeout(() => {
			toggle(false);
		}, 10000);
	};				
		
	function getCurrentLevel(exp) {
		let level = -1;
		while (level < Exp.length) {
			level++;
			if (exp < Exp[level]) break;
		}
		return level - 1;
	};

	function updateProgressTextPosition(direction) {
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
			progressArrow.css("left", `${leftPos}px`);
		} else {
			progressText.css("left", "3.74vw");
			progressArrow.css("left", "3.74vw");
		}
	}	

	function setProgress(percentage, direction) {
		const progressItems = $(".progress__value");
		const progressText = $(".progress__text--anim");
		const totalItems = progressItems.length;
		const itemsToFill = Math.round((percentage / 100) * totalItems);
	
		progressItems.each(function (index) {
			if (index < itemsToFill) {
				$(this).attr("fill-opacity", "1");
			} else {
				$(this).attr("fill-opacity", "0.24");
			}
		});
	
		progressText.text(`${percentage.toFixed(0)}%`);
		updateProgressTextPosition(direction);
	}	

	function animateProgressWithDuration(duration, percentageFrom, percentageTo, initialTime, direction, callback) {
		const isIncreasing = direction === 'increase';
	
		const elapsedTime = new Date().getTime() - initialTime;
		const progress = isIncreasing
					   ? percentageFrom + (elapsedTime / duration) * (percentageTo - percentageFrom)
			 		   : percentageFrom - (elapsedTime / duration) * (percentageFrom - percentageTo);
	
	
		if (elapsedTime >= duration) {
			setProgress(percentageTo);
			if (callback) {
				callback();
			}
			return;
		}
						
		setProgress(progress);
		requestAnimationFrame(() => animateProgressWithDuration(duration, percentageFrom, percentageTo, initialTime, direction, callback));
	};	
		
	function setTargetProgress(percentage, duration, callback) {
		targetPercentage = percentage;
		if (!animationInProgress) {
			animationInProgress = true;
			const startTime = new Date().getTime();
			requestAnimationFrame(() => animateProgressWithDuration(duration, startPercentage, targetPercentage, startTime, callback));
		} else {
			animationInProgress = false;
		}
	};
	
	function toggle(bool) {
		if (bool) {
			$(".level__container").show();
		} else {
			$(".level__container").fadeOut(100);
		}
	};

	function animateLevelUp() {
		$("#next-level").addClass("animate__animated animate__heartBeat level-up");
	
		$("#next-level").one("animationend", () => {
			$("#next-level").removeClass("animate__animated animate__heartBeat level-up");
		});
	}
	
	// function sleep(ms) {
	// 	return new Promise(resolve => setTimeout(resolve, ms));
	// };

	// Gọi hàm updateProgressTextPosition khi trang tải xong
	$(document).ready(updateProgressTextPosition);

	// Gọi hàm updateProgressTextPosition khi thay đổi kích thước cửa sổ
	$(window).resize(updateProgressTextPosition);

	// setExp(90400)
	// addExp(80000)
    // removeExp(5000)
	// addExp(85000)
	// addExp(85000)
	// Cập nhật thanh tiến trình và số cấp độ

	// toggle(true)
	// addExp(10000)
	// setTimeout(() => {
	// 	removeExp(5000)
	// }, 5000);
})