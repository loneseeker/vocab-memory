'use strict';

(() => {
  const isNode = typeof module !== 'undefined' && module.exports;
  const messages = isNode ? require('./translations') : globalThis.englishMessages;
  let locale = 'zh-CN';

  function normalizeLocale(value) {
    return value === 'en' ? 'en' : 'zh-CN';
  }

  function setLocale(value) {
    locale = normalizeLocale(value);
  }

  function t(source) {
    return locale === 'en' && Object.hasOwn(messages, source) ? messages[source] : source;
  }

  function msg(parts, ...values) {
    if (locale !== 'en') {
      return parts.reduce((text, part, index) => text + (index === 0 ? '' : String(values[index - 1])) + part, '');
    }
    const key = parts.map((part, index) => index < values.length ? `${part}{${index}}` : part).join('');
    return t(key).replace(/\{(\d+)\}/g, (token, index) =>
      Number(index) < values.length ? String(values[index]) : token);
  }

  // Only the original application markup is translated here. User-entered
  // words, meanings, titles and paths are added separately.
  function createDocumentLocalizer(document) {
    const normalized = (text) => text.trim().replace(/\s+/g, ' ');
    const bindings = [];
    const walker = document.createTreeWalker(document.documentElement, 4);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const original = node.nodeValue;
      const key = normalized(original);
      if (Object.hasOwn(messages, key)) bindings.push({ node, original, key });
    }
    for (const element of document.querySelectorAll('[title], [aria-label], [placeholder], [alt]')) {
      for (const attribute of ['title', 'aria-label', 'placeholder', 'alt']) {
        const original = element.getAttribute(attribute);
        if (original && Object.hasOwn(messages, normalized(original))) {
          bindings.push({ element, attribute, original, key: normalized(original) });
        }
      }
    }
    return (next) => {
      setLocale(next);
      document.documentElement.lang = locale;
      for (const { node, element, attribute, original, key } of bindings) {
        const translated = locale === 'en' ? t(key) : original;
        if (node) {
          node.nodeValue = locale === 'en'
            ? original.match(/^\s*/)[0] + translated + original.match(/\s*$/)[0]
            : original;
        } else {
          element.setAttribute(attribute, translated);
        }
      }
    };
  }

  const i18n = { normalizeLocale, setLocale, t, msg, createDocumentLocalizer };
  if (isNode) module.exports = i18n;
  else globalThis.vocabI18n = i18n;
})();
