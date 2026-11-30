// External scripts run, and can be shared by every page of the mockup.
(function () {
  var btn = document.getElementById('counter');
  if (btn) {
    var n = 0;
    btn.addEventListener('click', function () { btn.textContent = 'Clicked ' + (++n) + ' times'; });
  }
  var checks = document.getElementById('checks');
  if (checks) checks.insertAdjacentHTML('beforeend', '<li class="inline-ok">js/app.js ran</li>');
})();
