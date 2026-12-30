(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WhatsAppLink = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TEMPLATES = {
    general: 'Hello! I found your business online and I would like to know more.',
    order: 'Hello! I would like to place an order. Please share the details.',
    booking: 'Hello! I would like to book an appointment. Please share the available times.',
    support: 'Hello! I need help with my recent order. Please guide me.'
  };

  function normalizePhone(raw) {
    var digits = String(raw == null ? '' : raw).replace(/\D/g, '');
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    return digits;
  }

  function validatePhone(raw) {
    var digits = normalizePhone(raw);
    if (!digits) return { ok: false, digits: digits, error: 'Enter a phone number with country code.' };
    if (digits.length < 7) return { ok: false, digits: digits, error: 'Number looks too short — include the country code (for India, start with 91).' };
    if (digits.length > 15) return { ok: false, digits: digits, error: 'Number is too long — international numbers have at most 15 digits.' };
    if (digits[0] === '0') return { ok: false, digits: digits, error: 'Remove the leading 0 and start with the country code (for India, 91).' };
    return { ok: true, digits: digits, error: '' };
  }

  function buildLink(rawPhone, message) {
    var check = validatePhone(rawPhone);
    if (!check.ok) return { ok: false, error: check.error, url: '' };
    var text = String(message == null ? '' : message).trim();
    var url = 'https://wa.me/' + check.digits;
    if (text) url += '?text=' + encodeURIComponent(text);
    return { ok: true, error: '', url: url, digits: check.digits };
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function buildButtonHtml(rawPhone, message, label) {
    var link = buildLink(rawPhone, message);
    if (!link.ok) return { ok: false, error: link.error, html: '' };
    var text = String(label == null || String(label).trim() === '' ? 'Chat on WhatsApp' : label).trim();
    var html = '<a href="' + escapeHtml(link.url) + '" target="_blank" rel="noopener" ' +
      'style="display:inline-block;padding:12px 20px;background:#25D366;color:#ffffff;' +
      'border-radius:999px;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold;">' +
      escapeHtml(text) + '</a>';
    return { ok: true, error: '', html: html, url: link.url };
  }

  function messageStats(message) {
    var text = String(message == null ? '' : message);
    return {
      characters: text.length,
      words: text.trim() === '' ? 0 : text.trim().split(/\s+/).length,
      lines: text === '' ? 0 : text.split('\n').length
    };
  }

  return {
    TEMPLATES: TEMPLATES,
    normalizePhone: normalizePhone,
    validatePhone: validatePhone,
    buildLink: buildLink,
    buildButtonHtml: buildButtonHtml,
    escapeHtml: escapeHtml,
    messageStats: messageStats
  };
});
