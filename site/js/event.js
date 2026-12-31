// 이벤트 팝업을 띄웁니다. "오늘 하루 띄우지 않기"를 체크하고 닫으면 자정까지 숨깁니다.
const popup = document.getElementById('event');
const now = new Date();
const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

let hiddenOn = null;
try { hiddenOn = localStorage.getItem('event-hidden-on'); } catch { /* 저장소를 못 쓰면 매번 띄웁니다 */ }
popup.hidden = hiddenOn === today;

popup.querySelector('form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (event.target.today.checked) {
    try { localStorage.setItem('event-hidden-on', today); } catch { /* 무시 */ }
  }
  popup.hidden = true;
});
