// 월요일의 수국 — 공통 스크립트

// 1) [지어냄] 표시 토글
//    인터뷰에서 나오지 않아 임의로 채운 부분에 .fic 클래스가 붙어 있다.
//    사장님이 확인하고 고칠 수 있도록 화면에서 바로 켜고 끌 수 있게 한다.
(function () {
  var btn = document.getElementById('ficToggle');
  if (!btn) return;

  var KEY = 'mh-show-fic';
  var on = false;
  try { on = localStorage.getItem(KEY) === '1'; } catch (e) {}

  function render() {
    document.body.classList.toggle('show-fic', on);
    btn.textContent = on ? '지어낸 부분 숨기기' : '지어낸 부분 보기';
    btn.setAttribute('aria-pressed', String(on));
  }

  btn.addEventListener('click', function () {
    on = !on;
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
    render();
  });

  render();
})();

// 2) 소식 구독 폼 — 아직 받는 곳이 없으므로 화면에서만 응답한다.
(function () {
  var form = document.getElementById('subscribeForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = form.querySelector('input[type="email"]');
    var done = document.getElementById('subscribeDone');
    if (!input.value) return;
    form.hidden = true;
    done.hidden = false;
    done.textContent = '적어두었습니다. 다음 월요일 아침에 뵐게요.';
  });
})();
