(function () {
  'use strict';
  var W = window.WhatsAppLink;
  var phone = document.getElementById('phone');
  var message = document.getElementById('message');
  var label = document.getElementById('label');
  var phoneError = document.getElementById('phoneError');
  var linkOut = document.getElementById('linkOut');
  var testLink = document.getElementById('testLink');
  var buttonCode = document.getElementById('buttonCode');
  var previewBtn = document.getElementById('previewBtn');
  var stats = document.getElementById('stats');
  var toast = document.getElementById('toast');
  var currentUrl = '';

  function showToast(text) {
    toast.textContent = text;
    setTimeout(function () { toast.textContent = ''; }, 2500);
  }

  function copyText(text, done) {
    if (!text) { showToast('Nothing to copy yet — check the number.'); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(done); }, function () { showToast('Copy failed — select and copy manually.'); });
    } else {
      showToast('Copy not available — select and copy manually.');
    }
  }

  function render() {
    var link = W.buildLink(phone.value, message.value);
    var code = W.buildButtonHtml(phone.value, message.value, label.value);
    var s = W.messageStats(message.value);
    stats.textContent = s.characters + ' characters · ' + s.words + ' words';
    if (phone.value.trim() === '') {
      phoneError.textContent = '';
    } else {
      phoneError.textContent = link.ok ? '' : link.error;
    }
    if (link.ok) {
      currentUrl = link.url;
      linkOut.textContent = link.url;
      testLink.href = link.url;
      testLink.classList.remove('disabled');
      buttonCode.value = code.html;
      previewBtn.innerHTML = code.html;
    } else {
      currentUrl = '';
      linkOut.textContent = 'Enter a valid number to generate your link.';
      testLink.href = '#';
      testLink.classList.add('disabled');
      buttonCode.value = '';
      previewBtn.innerHTML = '';
    }
  }

  document.getElementById('templates').addEventListener('click', function (event) {
    var key = event.target.getAttribute('data-template');
    if (key && W.TEMPLATES[key]) {
      message.value = W.TEMPLATES[key];
      render();
    }
  });
  [phone, message, label].forEach(function (el) { el.addEventListener('input', render); });
  document.getElementById('copyLink').addEventListener('click', function () { copyText(currentUrl, 'Link copied.'); });
  document.getElementById('copyCode').addEventListener('click', function () { copyText(buttonCode.value, 'Button code copied.'); });
  testLink.addEventListener('click', function (event) { if (!currentUrl) event.preventDefault(); });

  message.value = W.TEMPLATES.general;
  render();
})();
