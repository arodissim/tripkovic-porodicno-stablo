(function () {
  var MAXS = 0.62, MAXH = 340;
  function fit() {
    var boxes = document.querySelectorAll('.tree-box');
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var natW = parseFloat(box.getAttribute('data-w'));
      var natH = parseFloat(box.getAttribute('data-h'));
      var scaleEl = box.querySelector('.tree-scale');
      if (!scaleEl || !natW) continue;
      var pcs = getComputedStyle(box.parentElement);
      var avail = box.parentElement.clientWidth - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight) - 2;
      var maxh = parseFloat(box.getAttribute('data-maxh')) || MAXH;
      var maxs = parseFloat(box.getAttribute('data-maxs')) || MAXS;
      var fitS = Math.min(avail / natW, maxh / natH);
      var minS = (window.innerWidth <= 760) ? 0.34 : 0;
      var s = Math.min(maxs, Math.max(fitS, minS));
      scaleEl.style.transform = 'scale(' + s + ')';
      box.style.width = (natW * s) + 'px';
      box.style.height = (natH * s) + 'px';
    }
  }
  function reveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add('in');
          io.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.12 });
    for (var k = 0; k < els.length; k++) io.observe(els[k]);
  }
  function init() { fit(); reveal(); }
  window.addEventListener('resize', fit);
  window.addEventListener('load', init);
  var n = 0;
  var iv = setInterval(function () { fit(); if (++n > 25) clearInterval(iv); }, 200);
  if (document.readyState !== 'loading') setTimeout(init, 60);
})();
