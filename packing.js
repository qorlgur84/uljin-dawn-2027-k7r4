// 같은 브라우저에서 여행별, 항목별로 체크 여부만 보관한다.
(() => {
  const list = document.querySelector('.packing');
  if (!list) return;
  const trip = location.pathname.replace(/\/(?:index\.html)?$/, '');
  const prefix = 'family-travel:packing:v1:' + trip + ':';
  const items = [...list.querySelectorAll('input[type="checkbox"][data-item]')];
  const key = item => prefix + item.dataset.item;
  let unavailable = false;

  function warn() {
    if (unavailable) return;
    unavailable = true;
    const notice = document.createElement('p');
    notice.setAttribute('role', 'status');
    notice.textContent = '이 브라우저에서는 준비물 체크를 저장할 수 없어요. 지금 화면에서만 표시됩니다.';
    list.after(notice);
  }

  function restore() {
    if (unavailable) return;
    try {
      for (const item of items) item.checked = localStorage.getItem(key(item)) === '1';
    } catch {
      warn();
    }
  }

  for (const item of items) {
    item.addEventListener('change', () => {
      if (unavailable) return;
      try {
        if (item.checked) localStorage.setItem(key(item), '1');
        else localStorage.removeItem(key(item));
      } catch {
        warn();
      }
    });
  }

  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === null || event.key.startsWith(prefix)) restore();
  });
})();
