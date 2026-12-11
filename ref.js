/* Source tags for the waitlist (marketing plan, week 0). A launch post links here with
   ?ref=<place> (e.g. ?ref=hn); this copies that tag into each waitlist form's hidden
   "source" field, so a signup says where it came from. Only a short lowercase tag is
   accepted (a place, never a person). Nothing is stored or sent anywhere else. */
(function () {
  var m = /[?&]ref=([^&#]*)/.exec(window.location.search);
  if (!m) return;
  var tag;
  try { tag = decodeURIComponent(m[1]).toLowerCase(); } catch (e) { return; }
  if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(tag)) return;
  var fields = document.querySelectorAll('input[name="source"]');
  for (var i = 0; i < fields.length; i++) fields[i].value = tag;
})();
