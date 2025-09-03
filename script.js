function toggleFinder(obj, evt) {
  const wrap = obj.closest('.finder-box');

  if (!wrap.classList.contains('open')) {
    wrap.classList.add('open');
    evt.preventDefault();
  } else {
    wrap.classList.remove('open');
    wrap.querySelector('.finder-input').value = '';
  }
}