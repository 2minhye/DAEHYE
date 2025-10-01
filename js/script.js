$(function(){
    $('.animate').scrolla({
        mobile: true, //모바일버전시 활성화
		once: false //스크롤시 딱 한번만 하고싶을땐 true
    })
});

 //splitting.js
$(function(){
    Splitting();  //대문자로쓴다!!!
});


$(document).ready(function() {
    // 스크롤할 때
    $(window).scroll(function() {
      if ($(this).scrollTop() > 400) { // 300px 넘으면 버튼 표시
        $('.topBtn').fadeIn();
      } else {
        $('.topBtn').fadeOut();
      }
    });

    // 버튼 클릭하면 부드럽게 위로 스크롤
    $('.topBtn').click(function() {
      $('html, body').animate({ scrollTop: 0 }, 500); // 0.5초 동안 이동
      return false;
    });
  });
