/* ===========================================================================
   Gideok Moon — full performance archive
   Renders every date in data.js, grouped by year. No build step.
   =========================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  var $ = function (s) { return document.querySelector(s); };

  var dates   = S.live.dates;
  var vidOnly = false;

  /* First and last year come from the data, so a new date never leaves the
     count line out of step. */
  var years = dates.map(function (d) { return +d.date.slice(0, 4); });
  var span  = Math.min.apply(null, years) + " – " + Math.max.apply(null, years);

  function render() {
    var list = vidOnly ? dates.filter(function (d) { return d.video; }) : dates;
    var host = $("#years");
    host.innerHTML = "";

    var split = window.liveSplit(list);
    var groups = window.liveByYear(split.past);
    if (split.next.length) groups.unshift(["Upcoming", split.next]);

    groups.forEach(function (grp) {
      var wrap = document.createElement("section");
      wrap.className = "yr";

      var h = document.createElement("h2");
      h.className = "yr__h";
      h.textContent = grp[0];
      wrap.appendChild(h);

      var ul = document.createElement("ul");
      ul.className = "dates dates--all" + (grp[1] === split.next ? " dates--next" : "");
      grp[1].forEach(function (d) { ul.appendChild(window.liveRow(d, "all")); });
      wrap.appendChild(ul);

      host.appendChild(wrap);
    });

    $("#empty").hidden = list.length > 0;
    $("#count").textContent =
      list.length + (list.length === 1 ? " date" : " dates") +
      (vidOnly ? " with video" : ", " + span);
  }

  /* Through the shared boot so this page gets the same nav state and footer
     contact as every other one. */
  window.GM.boot(function () {
    render();
    $("#venues").textContent = S.live.venues;

    var btn = $("#vidOnly");
    btn.addEventListener("click", function () {
      vidOnly = !vidOnly;
      btn.setAttribute("aria-pressed", String(vidOnly));
      btn.classList.toggle("is-on", vidOnly);
      render();
    });
  });
})();
