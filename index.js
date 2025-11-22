console.log('안녕');
const searchEl = document.querySelector('.search');
// 겹치지 않았을때는 이렇게 간단하게 가능 
// 상수 선언 >> search element
const searchInputEl = document.querySelector('.search input');
// const searchInputEl = searchEl.querySelector('input') 응용가능
// console.log(searchEl); 
// null >> body가 실행되기 전 >> html에 defer 속성값 사용해서 body먼저 실행
// console.log(searchInputEl);
searchEl.addEventListener('click', function(){
  searchInputEl.focus();
});
searchInputEl.addEventListener('focus', function(){
  searchInputEl.setAttribute('placeholder', '통합검색');
  searchEl.classList.add('focused');
});
searchInputEl.addEventListener('blur', function(){
  searchEl.classList.remove('focused');
  searchInputEl.setAttribute('placeholder', '');
});
// click 전까지 대기, function(){}: 익명함수 >> 이벤트 발생(기능적 수행)
// blur(블러): 끝마침


// document: 소스코드를 의미
// window: 화면의 높이 값(즉, 화면을 의미)
const badgesEl = document.querySelector('#head_layout .badges');
const totopEl = document.querySelector('#to-top');
window.addEventListener('scroll',_.throttle(function(){ // _.throttle: 로다시 기능 불러오기(잘 사용안함)
  if(window.scrollY > 500){
    // 배지 숨기기
    // badgesE1.style.display = 'none';
    // gsap.to(요소, 지속시간, 옵션);
    gsap.to(badgesEl,.6,{
      opacity:0
    })
    //상단버튼 보이기
    gsap.to(totopEl,.5,{
      x:0
    })
  }else{
    // 배지 보이기
    // badgesE1.style.display = 'block';
    gsap.to(badgesEl,.6,{
      opacity:1
    })
    //상단버튼 숨기기
    gsap.to(totopEl,.5,{
      x:100
    })
  } 
},300)); // 300ms >> 0.3s

//상단으로 이동
totopEl.addEventListener('click',function(){
  gsap.to(window,.7,{
    scrollTo:0 //외부기능(gsap 검색하면 scrollto 있음. 좀 밑에)
  })
});

const fadeinEls = document.querySelectorAll('section.banner .fade-in'); 
// console.log(fadeinE1); // 가장 먼저 해당하는 거 하나만 나오기 때문에 All을 붙여서 여러개를 다 리스트로 불러옴
fadeinEls.forEach(function(fadeEl,index){
  gsap.to(fadeEl,.5,{
    opacity:1,
    delay:(index +1) *.3
  })
}); // forEach(): 리스트 길이만큼 반복

new Swiper('.notice-line .swiper-container',{ // 단일 선택자(251115)
  direction: 'vertical', // 수직 슬라이드
  autoplay:true, // 자동 재생 여부
  loop:true // 반복재생 여부
});



// 251115
// promotion
new Swiper('.promotion .swiper-container',{ // swiper의 기본은 수평
  autoplay : {
    delay:5000 // 5s마다 다음 슬라이드 재생
  },
  loop:true,
  slidesPerView : 3, // 한번에 보여줄 슬라이드 개수
  spaceBetween : 10, // 슬라이드 사이 여백
  centeredSlides : true, // 1번 슬라이드가 가운데 보이기
  loop : true,
  // 페이지네이션(하단 페이지 수)
  pagination:{
    el:'.promotion .swiper-pagination',
    clickable : true
  },
  navigation:{
    prevEl:'.promotion .swiper-prev',
    nextEl:'.promotion .swiper-next'
  }
});

//promotion 슬라이드 토글 기능
// 슬라이드 영역
const promotionEl = document.querySelector('.promotion');
// 슬라이드 영역 토글하는 버튼
const promotionToggleEl = document.querySelector('.toggle-promotion');

// console.log(promotionEl);
// console.log(promotionToggleEl);
promotionToggleEl.addEventListener('click',function(){
  // console.log(promotionEl.classList.contains('hide'));
  if(promotionEl.classList.contains('hide')){
    // 요소에 hide 클래스 존재
    promotionEl.classList.remove('hide');
  }else{
    // 요소에 hide 클래스
    promotionEl.classList.add('hide');
  }
});
// contains() >> 클래스 확인



// 스크롤 영역 감지
// 감지할 요소들 검색
const spyEls = document.querySelectorAll('section.scroll-spy');
// console.log(spyEls);
// 각 요소들의 기능 처리
spyEls.forEach(function(spyEl){
  // console.log(spyEl);
  new ScrollMagic.Scene({ // Scene 감지할 요소 추가
    triggerElement:spyEl // 보여짐 여부를 감지할 요소
    ,triggerHook:0.8 // 화면 80% 지점에서 보여짐 여부 감지
  }).setClassToggle(spyEl,'show') // 요소가 화면에 감지되면 show 클래스 추가
    .addTo(new ScrollMagic.Controller()); // 코드 내부에 기능 할당(필수!)
}); // 자료형의 길이만큼 반복


// AWARDS SWIPER
new Swiper('.awards .swiper-container',{
  slidesPerView:5,
  loop:true,
  spaceBetween:30,
  autoplay:{
    delay:3000
  },
  navigation:{
    prevEl : '.awards .swiper-prev', //div 영역에 활성화(버튼 크기만큼)
    nextEl : '.awards .swiper-next'
  }
});