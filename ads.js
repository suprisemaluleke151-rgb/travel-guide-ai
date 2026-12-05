(() => {
  const config = window.TRAVEL_AD_CONFIG;
  if (!config?.enabled || !config.consentConfigured || !/^ca-pub-\d+$/.test(config.publisherId || "")) return;

  const adSlots = [
    { element: document.getElementById("adTop"), id: config.slots?.top },
    { element: document.getElementById("adExplore"), id: config.slots?.explore }
  ].filter(slot => slot.element && /^\d+$/.test(slot.id || ""));
  if (!adSlots.length) return;

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(config.publisherId)}`;
  script.onload = () => {
    adSlots.forEach(({ element, id }) => {
      const ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.display = "block";
      ad.dataset.adClient = config.publisherId;
      ad.dataset.adSlot = id;
      ad.dataset.adFormat = "auto";
      ad.dataset.fullWidthResponsive = "true";
      element.replaceChildren(ad);
      element.hidden = false;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); }
      catch { element.hidden = true; }
    });
  };
  script.onerror = () => adSlots.forEach(({ element }) => { element.hidden = true; });
  document.head.appendChild(script);
})();
