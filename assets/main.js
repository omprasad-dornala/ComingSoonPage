(function () {
  var c = window.MRIDDA || {};
  var number = (c.whatsapp || "").replace(/\D/g, "");
  function show(selector, href) {
    document.querySelectorAll(selector).forEach(function (a) {
      a.href = href;
      a.hidden = false;
    });
  }
  if (number) show("[data-whatsapp]", "https://wa.me/" + number);
  if (c.email) show("[data-email]", "mailto:" + c.email);
  if (c.instagram) show("[data-instagram]", c.instagram);
  if (c.facebook) show("[data-facebook]", c.facebook);
  if (number || c.email || c.instagram || c.facebook) {
    document.querySelectorAll("[data-contact-empty]").forEach(function (p) { p.hidden = true; });
  }
})();

// On signage.mridda.com, links to the rest of the site go to mridda.com.
(function () {
  if (location.hostname.indexOf("signage.") !== 0) return;
  document.querySelectorAll('a[href^="/"]').forEach(function (a) {
    var path = a.getAttribute("href");
    a.href = path === "/signage.html" ? "/" : "https://mridda.com" + path;
  });
})();
