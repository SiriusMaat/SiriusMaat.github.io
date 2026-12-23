/*
  SiriusGlobalEditor.js
  Harmonisation globale du header et du footer de Sirius'Maat.

  A charger depuis SiriusMaat.js :
  import "./Utilities/SiriusGlobalEditor.js";

  Le script ne modifie pas les fichiers HTML sur GitHub.
  Il harmonise uniquement la page affichee dans le navigateur.
*/

(() => {
  "use strict";

  const EDITOR_KEY = "sirius-global-editor-v1";
  const STYLE_ID = "sirius-global-editor-styles";
  const HEADER_CLASS = "sge-global-header";
  const FOOTER_CLASS = "sge-global-footer";
  const BRAND_CLASS = "sge-global-brand";

  // Evite de lancer deux fois le meme editeur si le fichier est importe plusieurs fois.
  if (window[EDITOR_KEY]) return;
  window[EDITOR_KEY] = true;

  const TEXT = {
    brand: {
      fr: "SIRIUS’MAAT",
      en: "SIRIUS’MAAT"
    },
    subtitle: {
      fr: "PORTAIL OFFICIEL",
      en: "OFFICIAL PORTAL"
    },
    footerLine: {
      fr: "Portail officiel de l’univers Sirius’Maat.",
      en: "Official portal of the Sirius’Maat universe."
    },
    legal: {
      fr: "© Sirius’Maat — Tous droits réservés. L’univers, les noms, les textes et les illustrations sont la propriété intellectuelle de T.T et N.Z",
      en: "© Sirius’Maat — All rights reserved. The universe, names, texts and illustrations are the intellectual property of T.T and N.Z"
    }
  };

  function currentLanguage() {
    const saved = (localStorage.getItem("siriusmaat-language") || "").toLowerCase();
    const page = (document.documentElement.lang || "").toLowerCase();
    return saved.startsWith("en") || page.startsWith("en") ? "en" : "fr";
  }

  function translatedText(key) {
    return TEXT[key]?.[currentLanguage()] || TEXT[key]?.fr || "";
  }

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      :root {
        --sge-night: #080f20;
        --sge-night-soft: #0d1930;
        --sge-gold: #c9a96a;
        --sge-gold-light: #ead7a5;
        --sge-ivory: #eee9dc;
        --sge-muted: #a9b1bf;
        --sge-line: rgba(201,169,106,.24);
        --sge-display: "Cinzel", Georgia, serif;
        --sge-serif: "Crimson Pro", Georgia, serif;
        --sge-sans: "Montserrat", Arial, sans-serif;
      }

      /* Header : on harmonise le cadre, sans imposer de navigation ni de musique. */
      header.${HEADER_CLASS} {
        box-sizing: border-box;
        width: 100%;
        min-height: 78px;
        padding: 12px clamp(20px, 5vw, 78px);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        color: var(--sge-ivory);
        background: rgba(6,12,24,.88);
        border-bottom: 1px solid rgba(201,169,106,.22);
        -webkit-backdrop-filter: blur(18px);
        backdrop-filter: blur(18px);
        isolation: isolate;
      }

      header.${HEADER_CLASS} .${BRAND_CLASS},
      header.${HEADER_CLASS} .brand {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        color: var(--sge-gold-light);
        text-decoration: none;
      }

      header.${HEADER_CLASS} .sge-brand-name,
      header.${HEADER_CLASS} .brand-name {
        display: block;
        color: var(--sge-gold-light);
        font: 600 16px/1.35 var(--sge-display);
        letter-spacing: .2em;
      }

      header.${HEADER_CLASS} .sge-brand-sub,
      header.${HEADER_CLASS} .brand-sub {
        display: block;
        margin-top: 5px;
        color: #929cad;
        font: 8px/1.4 var(--sge-sans);
        letter-spacing: .25em;
      }

      /* Les elements deja presents dans le header restent en place. */
      header.${HEADER_CLASS} > * { min-width: 0; }

      /* Footer : meme palette, typographie et respiration que le portail. */
      footer.${FOOTER_CLASS} {
        box-sizing: border-box;
        width: 100%;
        padding: 36px 24px 43px;
        text-align: center;
        color: #858fa0;
        background: transparent;
        font: 9px/1.9 var(--sge-sans);
        letter-spacing: .08em;
      }

      footer.${FOOTER_CLASS} .sge-footer-rule {
        width: 55px;
        height: 1px;
        margin: 0 auto 21px;
        background: var(--sge-gold);
        opacity: .5;
      }

      footer.${FOOTER_CLASS} .sge-footer-brand,
      footer.${FOOTER_CLASS} > strong {
        display: block;
        color: var(--sge-gold);
        font: 500 13px/1.5 var(--sge-display);
        letter-spacing: .18em;
      }

      footer.${FOOTER_CLASS} .sge-footer-line {
        margin: 8px auto 0;
        color: #858fa0;
        font: 9px/1.9 var(--sge-sans);
        letter-spacing: .08em;
      }

      footer.${FOOTER_CLASS} .sge-legal-notice {
        max-width: 900px;
        margin: 14px auto 0;
        color: #aab2c0;
        font: 10px/1.7 var(--sge-sans);
        letter-spacing: .025em;
      }

      @media (max-width: 560px) {
        header.${HEADER_CLASS} {
          min-height: 68px;
          padding: 10px 17px;
          gap: 10px;
        }
        header.${HEADER_CLASS} .sge-brand-name,
        header.${HEADER_CLASS} .brand-name {
          font-size: 13px;
          letter-spacing: .12em;
        }
        header.${HEADER_CLASS} .sge-brand-sub,
        header.${HEADER_CLASS} .brand-sub { font-size: 7px; }
        footer.${FOOTER_CLASS} { padding: 30px 18px 36px; }
      }

      @media (prefers-reduced-motion: reduce) {
        header.${HEADER_CLASS}, footer.${FOOTER_CLASS} { scroll-behavior: auto; }
      }
    `;

    (document.head || document.documentElement).appendChild(style);
  }

  function findGlobalHeader() {
    return document.querySelector(
      "body > header.topbar, body > header#siteHeader, body > header#site-header, body > header.site-header, body > header[data-site-header], body > header"
    );
  }

  function makeBrand() {
    const brand = document.createElement("a");
    brand.className = BRAND_CLASS;
    brand.href = "/";
    brand.setAttribute("aria-label", "Sirius’Maat — accueil");

    const wrapper = document.createElement("span");
    const name = document.createElement("span");
    name.className = "sge-brand-name";
    name.textContent = translatedText("brand");

    const subtitle = document.createElement("span");
    subtitle.className = "sge-brand-sub";
    subtitle.textContent = translatedText("subtitle");
    subtitle.dataset.sgeText = "subtitle";

    wrapper.append(name, subtitle);
    brand.appendChild(wrapper);
    return brand;
  }

  function prepareHeader() {
    let header = findGlobalHeader();

    // Si une page n'a pas de header global, on ajoute seulement la marque.
    // Aucun lien de navigation ni bouton musical n'est cree.
    if (!header) {
      header = document.createElement("header");
      header.className = HEADER_CLASS;
      header.appendChild(makeBrand());
      const main = document.querySelector("main");
      if (main?.parentNode) main.parentNode.insertBefore(header, main);
      else document.body.insertBefore(header, document.body.firstChild);
    }

    header.classList.add(HEADER_CLASS);

    const hasBrand = header.querySelector(
      ".brand, .brand-name, .sge-brand-name, [data-site-brand], .logo, .site-logo"
    );

    if (!hasBrand) header.insertBefore(makeBrand(), header.firstChild);

    // On ne supprime et ne deplace aucun element existant (navigation, langue, musique, etc.).
    return header;
  }

  function makeFooterElement(tag, className, key) {
    const el = document.createElement(tag);
    el.className = className;
    el.dataset.sgeText = key;
    el.textContent = translatedText(key);
    return el;
  }

  function prepareFooter() {
    let footer = document.querySelector(
      "body > footer#siteFooter, body > footer#site-footer, body > footer.site-footer, body > footer[data-site-footer], body > footer"
    );

    if (!footer) {
      footer = document.createElement("footer");
      const main = document.querySelector("main");
      if (main?.parentNode) main.parentNode.appendChild(footer);
      else document.body.appendChild(footer);
    }

    footer.classList.add(FOOTER_CLASS);

    if (!footer.querySelector(".footer-rule, .sge-footer-rule")) {
      const rule = document.createElement("div");
      rule.className = "sge-footer-rule";
      rule.setAttribute("aria-hidden", "true");
      footer.insertBefore(rule, footer.firstChild);
    }

    if (!footer.querySelector("strong, .sge-footer-brand, [data-site-footer-brand]")) {
      const brand = document.createElement("strong");
      brand.className = "sge-footer-brand";
      brand.textContent = translatedText("brand");
      footer.appendChild(brand);
    }

    if (!footer.querySelector("[data-i18n='footerLine'], .sge-footer-line, [data-site-footer-line]")) {
      footer.appendChild(makeFooterElement("p", "sge-footer-line", "footerLine"));
    }

    if (!footer.querySelector(".legal-notice, .sge-legal-notice, [data-i18n='legalNotice'], [data-site-legal]")) {
      footer.appendChild(makeFooterElement("p", "sge-legal-notice", "legal"));
    }

    // La classe permet de styler aussi les mentions legales deja presentes.
    footer.querySelectorAll(".legal-notice, [data-i18n='legalNotice'], [data-site-legal]")
      .forEach(el => el.classList.add("sge-legal-notice"));

    return footer;
  }

  function refreshAddedTranslations() {
    document.querySelectorAll("[data-sge-text]").forEach(el => {
      const key = el.dataset.sgeText;
      if (TEXT[key]) el.textContent = translatedText(key);
    });
  }

  function init() {
    if (!document.body) return;
    addStyles();
    prepareHeader();
    prepareFooter();
    refreshAddedTranslations();

    // Suit les changements de langue sans prendre la main sur le systeme de traduction du site.
    const langObserver = new MutationObserver(refreshAddedTranslations);
    langObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });

    window.addEventListener("storage", event => {
      if (event.key === "siriusmaat-language") refreshAddedTranslations();
    });

    window.addEventListener("siriusmaat:language-changed", refreshAddedTranslations);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  // Petit point d'entree pour les futurs modules globaux, sans exposer le DOM entier.
  window.SiriusGlobalEditor = Object.freeze({
    version: "1.0.0",
    refresh: () => {
      addStyles();
      prepareHeader();
      prepareFooter();
      refreshAddedTranslations();
    }
  });
})();
