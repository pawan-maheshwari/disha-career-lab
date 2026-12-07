/* ===========================================================================
   DISHA — OFFER & TRUST PANEL  (window.DISHA_TRUST)

   Sits under the hero buttons. Built from Shoal visitor feedback
   (Dec 2026: "unclear offer", "price hidden", "privacy worry",
   "weak trust signals"). It answers, in this order, the four questions a
   parent asks before paying:
     1. What exactly do I get?            -> three steps, plain words
     2. What does it cost, in total?      -> one price, read from DISHA_GLOBAL
     3. What happens to my child's data?  -> one plain promise
     4. Who is behind this?               -> legal entity, GSTIN, founders, support

   The price is never typed here. It comes from DISHA_GLOBAL.price(), the same
   source as the header and the payment screen, so the panel cannot drift.
   =========================================================================== */
window.DISHA_TRUST = (function () {
  "use strict";

  var P = { cardinal: "#8C1515", ink: "#2E2D29", grey: "#53565A", fog: "#F4F4F4",
            line: "#D5D5D0", gold: "#C9A227" };
  var WHATSAPP = "+91 63607 40608";
  var WA_LINK = "https://wa.me/916360740608";
  var FOUNDERS = { en: "Megha Maheshwari & Bhavin Maheshwari",
                   hi: "मेघा माहेश्वरी और भाविन माहेश्वरी" };

  function G() { return window.DISHA_GLOBAL || {}; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safe(fn, d) { try { return fn(); } catch (e) { return d; } }

  function mount(node, uiLang) {
    if (!node) return;
    var hi = uiLang === "hi";
    function T(en, h) { return hi ? h : en; }

    var price = safe(function () { return G().price(hi); }, "");
    var entity = safe(function () { return G().entity(); }, "PlanetAI LLP");
    var gst = safe(function () { return G().gstId(); }, "");
    var isIndia = safe(function () { return G().isIndia(); }, true);
    var country = safe(function () { return G().home(); }, "India");

    var steps = [
      [T("Take the 5-D test", "5-D टेस्ट दें"),
       T("75–200 questions on interest, aptitude, personality, orientation and emotional skill — tuned to your class.",
         "रुचि, योग्यता, व्यक्तित्व, कार्य-दृष्टि और भावनात्मक कौशल पर 75–200 प्रश्न — आपकी कक्षा के अनुसार।")],
      [T("Get your 20+ page report", "20+ पेज की रिपोर्ट पाएँ"),
       T("Your best-fit careers with a match %, and the stream and subjects to choose.",
         "मैच % के साथ आपके सबसे उपयुक्त करियर, और चुनने लायक स्ट्रीम व विषय।")],
      [T("Get your college shortlist", "कॉलेज शॉर्टलिस्ट पाएँ"),
       T("Dream, Strong and Sure colleges in " + country + ", the entrance exams and cut-offs to aim for, and the scholarships to apply for.",
         "ड्रीम, स्ट्रॉन्ग और श्योर कॉलेज, लक्ष्य करने योग्य प्रवेश परीक्षाएँ व कट-ऑफ़, और आवेदन योग्य छात्रवृत्तियाँ।")]
    ];

    var stepsHtml = steps.map(function (s, i) {
      return '<li><span class="dt-n">' + (i + 1) + '</span><div><b>' + esc(s[0]) +
             '</b><span>' + esc(s[1]) + "</span></div></li>";
    }).join("");

    var trust = [
      T("Billed by ", "विक्रेता: ") + esc(entity) + (isIndia && gst ? " · GSTIN " + esc(gst) : ""),
      T("Founded by ", "संस्थापक: ") + esc(hi ? FOUNDERS.hi : FOUNDERS.en),
      T("WhatsApp support: ", "व्हाट्सऐप सहायता: ") +
        '<a href="' + WA_LINK + '" target="_blank" rel="noopener">' + esc(WHATSAPP) + "</a>"
    ];

    node.innerHTML =
      "<style>" +
      "#dt-box{max-width:620px;margin:22px auto 0;text-align:left;font-family:'Source Sans 3',Arial,sans-serif;color:" + P.ink + "}" +
      "#dt-offer{background:#fff;border:1px solid " + P.line + ";border-top:4px solid " + P.cardinal + ";padding:18px 18px 14px}" +
      "#dt-offer h3{font-family:Georgia,'Times New Roman',serif;font-size:19px;margin:0 0 12px;color:" + P.ink + "}" +
      "#dt-offer ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}" +
      "#dt-offer li{display:flex;gap:12px;align-items:flex-start;font-size:14.5px;line-height:1.45}" +
      "#dt-offer li b{display:block;font-size:15px}" +
      "#dt-offer li div span{color:" + P.grey + "}" +
      "#dt-offer .dt-n{flex:none;width:26px;height:26px;border-radius:50%;background:" + P.cardinal + ";color:#fff;" +
      "font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center}" +
      "#dt-price{margin-top:14px;padding-top:12px;border-top:1px solid " + P.line + ";font-size:14px;color:" + P.grey + "}" +
      "#dt-price b{color:" + P.cardinal + ";font-size:18px}" +
      "#dt-sample{background:none;border:none;color:" + P.cardinal + ";font-weight:700;font-size:14px;" +
      "padding:0;margin-top:8px;cursor:pointer;font-family:inherit;text-decoration:underline}" +
      "#dt-priv{margin-top:12px;background:" + P.fog + ";padding:12px 14px;font-size:13.5px;line-height:1.5;color:" + P.ink + "}" +
      "#dt-priv b{color:" + P.ink + "}" +
      "#dt-trust{margin-top:10px;font-size:12.5px;line-height:1.6;color:" + P.grey + ";display:flex;flex-wrap:wrap;gap:2px 14px}" +
      "#dt-trust a{color:" + P.cardinal + ";font-weight:700;text-decoration:none}" +
      "@media(max-width:560px){#dt-offer{padding:14px}#dt-offer h3{font-size:17px}}" +
      "@media print{#dt-box{display:none}}" +
      "</style>" +
      '<div id="dt-box">' +
        '<section id="dt-offer" aria-label="' + T("What you get", "आपको क्या मिलेगा") + '">' +
          "<h3>" + T("What you get", "आपको क्या मिलेगा") + "</h3>" +
          "<ol>" + stepsHtml + "</ol>" +
          '<div id="dt-price">' +
            T("One-time price: ", "एकमुश्त मूल्य: ") + "<b>" + esc(price) + "</b>" +
            (isIndia
              ? T(" — the full amount, nothing added at checkout. Free for students on a school-sponsored seat.",
                  " — पूरी राशि, भुगतान पर कुछ अतिरिक्त नहीं। स्कूल-प्रायोजित सीट वाले छात्रों के लिए निःशुल्क।")
              : T(" — the exact total with VAT is shown before you pay. Free for students on a school-sponsored seat.",
                  " — VAT सहित सटीक कुल राशि भुगतान से पहले दिखाई जाती है। स्कूल-प्रायोजित सीट वाले छात्रों के लिए निःशुल्क।")) +
            '<br><button id="dt-sample" type="button">' + T("See a sample report first →", "पहले सैंपल रिपोर्ट देखें →") + "</button>" +
          "</div>" +
        "</section>" +
        '<div id="dt-priv"><b>' + T("Your data stays private.", "आपका डेटा निजी रहता है।") + "</b> " +
          T("We never sell or share student data. No ads and no third-party tracking. You sign in with a one-time email code (no password) only so your report is saved to your account. Full details are on the Privacy page in the menu.",
            "हम छात्रों का डेटा कभी नहीं बेचते या साझा करते। कोई विज्ञापन नहीं, कोई थर्ड-पार्टी ट्रैकिंग नहीं। ईमेल पर आए एक-बार के कोड से लॉगिन (कोई पासवर्ड नहीं) केवल आपकी रिपोर्ट आपके खाते में सहेजने के लिए है। पूरी जानकारी मेन्यू में गोपनीयता पेज पर है।") +
        "</div>" +
        '<div id="dt-trust">' + trust.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" +
      "</div>";

    var b = node.querySelector("#dt-sample");
    if (b) b.onclick = function () {
      var inv = document.getElementById("disha-sample-invite");
      if (window.DISHA_SAMPLE && typeof window.DISHA_SAMPLE.open === "function") {
        try { window.DISHA_SAMPLE.open(hi ? "hi" : "en"); return; } catch (e) {}
      }
      if (inv) inv.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  }

  return { mount: mount };
})();
