'use client';

/**
 * AEGIX Language Context & Automatic Bilingual DOM Translator
 * Provides:
 * - LanguageSelector component (`English 🇬🇧 | العربية 🇪🇬`) for the top-right header
 * - Full LTR (`dir="ltr"`) and RTL (`dir="rtl"`) synchronization
 * - Reversible DOM text node & form attribute translation across all views
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppLanguage, getDirectionForLang, translateText } from './translations';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  isRtl: boolean;
  dir: 'ltr' | 'rtl';
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  isRtl: false,
  dir: 'ltr',
  t: (text: string) => text
});

export const useLanguage = () => useContext(LanguageContext);

// Custom property on DOM Text nodes & Elements to store original English text for lossless switching
interface TranslatableTextNode extends Text {
  __aegixOrigEn?: string;
  __aegixLastAr?: string;
}

interface TranslatableElement extends HTMLElement {
  __aegixOrigAttrs?: Record<string, string>;
}

const TRANSLATABLE_ATTRS = ['placeholder', 'title', 'aria-label'] as const;

function applyDomTranslation(root: HTMLElement, lang: AppLanguage) {
  // 1. Translate attributes (placeholder, title, aria-label)
  const elements = root.querySelectorAll<TranslatableElement>('[placeholder], [title], [aria-label]');
  elements.forEach(el => {
    if (el.closest('[data-no-translate="true"]')) return;
    if (!el.__aegixOrigAttrs) {
      el.__aegixOrigAttrs = {};
    }
    for (const attr of TRANSLATABLE_ATTRS) {
      const currentVal = el.getAttribute(attr);
      if (!currentVal) continue;
      if (el.__aegixOrigAttrs[attr] === undefined) {
        el.__aegixOrigAttrs[attr] = currentVal;
      }
      const origEn = el.__aegixOrigAttrs[attr];
      const targetVal = lang === 'ar' ? translateText(origEn, 'ar') : origEn;
      if (currentVal !== targetVal) {
        el.setAttribute(attr, targetVal);
      }
    }
  });

  // 2. Translate text nodes
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes: TranslatableTextNode[] = [];
  let currentNode = walker.nextNode() as TranslatableTextNode | null;
  while (currentNode) {
    textNodes.push(currentNode);
    currentNode = walker.nextNode() as TranslatableTextNode | null;
  }

  for (const node of textNodes) {
    const parent = node.parentElement;
    if (!parent) continue;
    const tag = parent.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
    if (parent.closest('[data-no-translate="true"]')) continue;

    const currentText = node.nodeValue || '';
    if (!currentText.trim()) continue;

    // If we haven't stored the original English text yet, or if React updated the node with new English text
    if (
      node.__aegixOrigEn === undefined ||
      (lang === 'ar' && currentText !== node.__aegixLastAr && currentText !== node.__aegixOrigEn) ||
      (lang === 'en' && currentText !== node.__aegixOrigEn && currentText !== node.__aegixLastAr)
    ) {
      node.__aegixOrigEn = currentText;
    }

    if (lang === 'ar') {
      const translated = translateText(node.__aegixOrigEn, 'ar');
      node.__aegixLastAr = translated;
      if (node.nodeValue !== translated) {
        node.nodeValue = translated;
      }
    } else {
      if (node.nodeValue !== node.__aegixOrigEn) {
        node.nodeValue = node.__aegixOrigEn;
      }
    }
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>('en');

  const setLang = useCallback((nextLang: AppLanguage) => {
    setLangState(nextLang);
  }, []);

  const dir = getDirectionForLang(lang);
  const isRtl = dir === 'rtl';

  const t = useCallback(
    (text: string) => translateText(text, lang),
    [lang]
  );

  useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.setAttribute('dir', dir);
    htmlEl.setAttribute('lang', lang);
    document.body.setAttribute('dir', dir);

    const rootEl = document.getElementById('root');
    if (!rootEl) return;

    let isApplying = false;
    const runTranslation = () => {
      if (isApplying) return;
      isApplying = true;
      try {
        applyDomTranslation(rootEl, lang);
      } finally {
        isApplying = false;
      }
    };

    runTranslation();

    const observer = new MutationObserver(() => {
      runTranslation();
    });

    observer.observe(rootEl, {
      childList: true,
      subtree: true,
      characterData: false
    });

    return () => observer.disconnect();
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, isRtl, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

/**
 * Visible Top-Right Language Selector (English 🇬🇧 | العربية 🇪🇬)
 */
export const LanguageSelector: React.FC = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div
      data-no-translate="true"
      data-testid="language-selector"
      role="group"
      aria-label="Language Selector"
      className="inline-flex items-center bg-[#163B5C]/90 border border-slate-600/80 rounded-md p-0.5 text-xs font-semibold shadow-xs shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2 sm:px-2.5 py-1 rounded transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1 ${
          lang === 'en'
            ? 'aegix-primary text-white shadow-xs font-bold'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        <span>English</span>
        <span aria-hidden="true">🇬🇧</span>
      </button>
      <span className="text-slate-500 px-0.5 select-none" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        className={`px-2 sm:px-2.5 py-1 rounded transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1 ${
          lang === 'ar'
            ? 'aegix-primary text-white shadow-xs font-bold'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        <span>العربية</span>
        <span aria-hidden="true">🇪🇬</span>
      </button>
    </div>
  );
};
