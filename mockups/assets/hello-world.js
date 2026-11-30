(function () {
  var n = 0, btn = document.getElementById('btn');
  btn.addEventListener('click', function () { btn.textContent = 'Clicked ' + (++n) + ' times'; });
  document.getElementById('checks').insertAdjacentHTML('beforeend', '<li>External script ran</li>');
})();
