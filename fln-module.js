/* ===========================================================================
   DISHA — FLN COURSE, MODULE 0  (window.DISHA_FLN)

   Opens the first module of the DISHA Foundational Literacy and Numeracy
   course, aligned with the Government of India's NIPUN Bharat mission. The
   module itself is a standalone page, fln/module0.html, so it keeps its own
   seven-language switch (EN, HI, MR, BN, KN, TA, TE) and Listen buttons; this
   file only shows it full screen over the app.

   · open(lang) passes the app's language ("en" or "hi") as ?lang=, and the
     page falls back to English for anything it does not know.
   · Marathi, Bengali, Kannada, Tamil and Telugu are draft translations; the
     page itself tells teachers they need a native-speaker review.
   =========================================================================== */
window.DISHA_FLN = (function () {
  "use strict";

  var overlay = null;

  function close() {
    if (!overlay) return;
    document.removeEventListener("keydown", onKey);
    overlay.parentNode && overlay.parentNode.removeChild(overlay);
    overlay = null;
    document.body.style.overflow = "";
    document.body.classList.remove("disha-fln-open");
  }

  function onKey(e) { if (e.key === "Escape") close(); }

  function open(lang) {
    close();
    var l = (lang === "hi") ? "hi" : "en";
    if (!document.getElementById("disha-fln-css")) {
      var st = document.createElement("style");
      st.id = "disha-fln-css";
      st.textContent =
        "#disha-fln{position:fixed;inset:0;z-index:99996;background:#fff;display:flex;flex-direction:column}" +
        "#disha-fln .fln-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;" +
        "padding:8px 12px;background:#8C1515;color:#fff;font:600 15px/1.3 system-ui,sans-serif}" +
        "#disha-fln .fln-bar button{background:#fff;color:#8C1515;border:0;border-radius:8px;" +
        "padding:8px 14px;font:600 14px system-ui,sans-serif;cursor:pointer;min-height:40px}" +
        "#disha-fln iframe{flex:1;width:100%;border:0}" +
        /* keep the floating country button off the course page */
        "body.disha-fln-open #dg-pill{display:none!important}";
      document.head.appendChild(st);
    }
    overlay = document.createElement("div");
    overlay.id = "disha-fln";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    var title = l === "hi" ? "FLN कोर्स · मॉड्यूल 0" : "FLN Course · Module 0";
    var shut = l === "hi" ? "बंद करें" : "Close";
    overlay.setAttribute("aria-label", title);
    var bar = document.createElement("div");
    bar.className = "fln-bar";
    var t = document.createElement("span");
    t.textContent = title;
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = shut;
    b.onclick = close;
    bar.appendChild(t);
    bar.appendChild(b);
    var fr = document.createElement("iframe");
    fr.title = title;
    fr.src = "fln/module0.html?lang=" + l;
    fr.setAttribute("allow", "autoplay");
    overlay.appendChild(bar);
    overlay.appendChild(fr);
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    document.body.classList.add("disha-fln-open");
    document.addEventListener("keydown", onKey);
    b.focus();
  }

  return { open: open, close: close };
})();
