(function () {
  var TIMEOUT_MS = 5000;
  var startTime = Date.now();

  function hideWrapper(wrapper) {
    try {
      wrapper.style.opacity = '0';
      wrapper.style.transition = 'opacity 0.3s ease';
    } catch (e) {}
  }

  function revealWrapper(wrapper) {
    try {
      wrapper.style.opacity = '1';
    } catch (e) {}
  }

  function waitForZIMapped(formEl, wrapper) {
    var start = Date.now();
    function check() {
      try {
        if (formEl.hasAttribute('data-zi-mapped-form')) {
          revealWrapper(wrapper);
          return;
        }
        if (Date.now() - start >= TIMEOUT_MS) {
          revealWrapper(wrapper);
          return;
        }
        setTimeout(check, 100);
      } catch (e) {
        revealWrapper(wrapper);
      }
    }
    check();
  }

  function init() {
    if (typeof window.MktoForms2 === 'undefined') {
      if (Date.now() - startTime < TIMEOUT_MS) setTimeout(init, 100);
      return;
    }
    window.MktoForms2.whenRendered(function (form) {
      var formEl = form.getFormElem()[0];
      var wrapper = formEl.closest('.marketoform_wrapper');
      if (!wrapper) return;

      // Excluir formularios tipo selector
      if (wrapper.querySelector('select')) return;

      hideWrapper(wrapper);
      waitForZIMapped(formEl, wrapper);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
