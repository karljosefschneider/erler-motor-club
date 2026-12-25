(function () {
  var STORAGE_KEY = "emc-consent";
  var GA_ID = "G-W3Q2BMKKBF";

  function readConsent() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch (error) {
      return null;
    }
  }

  function writeConsent(analytics) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ analytics: Boolean(analytics), updated: Date.now() })
    );
  }

  function loadAnalytics() {
    if (window.__emcAnalyticsLoaded) {
      return;
    }
    window.__emcAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);
  }

  function banner() {
    return document.getElementById("consent-banner");
  }

  function showBanner() {
    var element = banner();
    if (element) {
      element.hidden = false;
    }
  }

  function hideBanner() {
    var element = banner();
    if (element) {
      element.hidden = true;
    }
  }

  function applyConsent(analytics) {
    writeConsent(analytics);
    hideBanner();
    if (analytics) {
      loadAnalytics();
    }
  }

  function setupMap() {
    var button = document.getElementById("load-map");
    var embed = document.getElementById("map-embed");
    var placeholder = document.getElementById("map-consent");
    if (!button || !embed || !placeholder) {
      return;
    }
    button.addEventListener("click", function () {
      var iframe = embed.querySelector("iframe");
      if (iframe && !iframe.getAttribute("src")) {
        iframe.setAttribute("src", iframe.getAttribute("data-src"));
      }
      placeholder.hidden = true;
      embed.hidden = false;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var consent = readConsent();
    var accept = document.getElementById("consent-accept");
    var decline = document.getElementById("consent-decline");
    var settings = document.getElementById("consent-settings");

    if (accept) {
      accept.addEventListener("click", function () {
        applyConsent(true);
      });
    }
    if (decline) {
      decline.addEventListener("click", function () {
        applyConsent(false);
      });
    }
    if (settings) {
      settings.addEventListener("click", function (event) {
        event.preventDefault();
        showBanner();
      });
    }

    if (!consent) {
      showBanner();
    } else if (consent.analytics) {
      loadAnalytics();
    }

    setupMap();
  });
})();
