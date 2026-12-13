// Store button for the game pages. Instagram's and Facebook's in-app browsers on Android can drop
// Play Store links (normal links still open), so there we ask Android to reopen this page in Chrome,
// where the Play Store link works. Everywhere else the button goes straight to Google Play.
(function () {
  var pkg = document.currentScript.getAttribute("data-pkg");
  var store = "https://play.google.com/store/apps/details?id=" + pkg;
  var ua = navigator.userAgent;
  var go = document.getElementById("go");
  if (/android/i.test(ua) && /Instagram|FBAN|FBAV|FB_IAB/.test(ua)) {
    go.href = "intent://" + location.host + location.pathname +
      "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(store) + ";end";
    document.getElementById("hint").hidden = false;
    location.href = go.href;
  } else {
    go.href = store;
    location.replace(store);
  }
})();
