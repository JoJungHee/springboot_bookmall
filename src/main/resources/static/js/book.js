// book.js


document.addEventListener("DOMContentLoaded", function() {
	// 상품 주문
	let memberId = document.querySelector("#memberId");
	let bookId = document.querySelector("#bookId");
	let quantity = document.querySelector("#quantity");
	let btnOrderAdd = document.querySelector("#btnOrderAdd");
	
	if(btnOrderAdd != null) {
		btnOrderAdd.addEventListener("click", function() {
			location.href = "/BookMarket/order/" + memberId.value + "/" + bookId.value + "/" + quantity.value;
		});
	}
	
	// 리뷰 내용 펼치기, 접기
	// 한라인 글자수 : 66글자(공백 포함)
	// 4줄 84(height - padding) -> 1줄에 21의 height
	
	let rContent = document.querySelectorAll(".d-r-3");
	
	let rBtn1 = document.querySelectorAll(".a-r-3"); // 펼치기
	let rBtn2 = document.querySelectorAll(".a-r-4"); // 접기
	let rCount = new Array(rContent.length);
	
	for(let i=0; i<rContent.length; i++) {
		// 글자수 파악
		rCount[i] = 0;
		
		setInterval(() => {rCount = rContent[i].textContent.length}, 100);
		setInterval(() => {
			rCount = rContent[i].textContent.length;
			if(rCount < 66 * 4) {
				// 4줄, 264글자 미만 
				rBtn1[i].style.display = "none";
				rBtn2[i].style.display = "none";
				let rHeight = Math.ceil(rCount[i] % 66);	// 66: 1줄 글자수
				rContent[i].style.height = rHeight * 21;	// 21: 1줄 height
			} else {
				// 4줄, 264글자를 초과할 때 
				rBtn1[i].addEventListener("click", function() {
					let rHeight = Math.ceil(rCount[i] % 66);	// 66: 1줄 글자수
					rContent[i].style.height = rHeight * 21;	// 21: 1줄 height
					
					rContent[i].style.overflow = "visible";
					rBtn1[i].style.display = "none";
					rBtn2[i].style.display = "inline-block";
				});
				
				rBtn2[i].addEventListener("click", function() {
					rContent[i].style.height = 104;
					rContent[i].style.overflow = "hidden";
					rBtn2[i].style.display = "none";
					rBtn1[i].style.display = "inline-block";
				});
			}
		}, 100);
		
	}
	
});

// 리뷰 평점 API
$(document).ready(() => {
	$(".my-rating-4").starRating({
		initialRating: 3.5,
		disableAfterRate: false,
		totalStars: 5,
		starShape: 'rounded',
		starSize: 25,
		emptyColor: 'lightgray',
		hoverColor: 'hotpink',
		activeColor: 'crimson',
		useGradient: true,
		onHover: function(currentIndex, currentRating, $el){
			$('.live-rating').text(currentIndex);
			$('.live-rating-2').val(currentIndex);
		},
		onLeave: function(currentIndex, currentRating, $el){
			$('.live-rating').text(currentRating);
			$('.live-rating-2').val(currentRating);
		}
	});
});
