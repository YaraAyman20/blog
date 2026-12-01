// Small helpers: table of contents, tag filter, back-to-top button.
(function () {
  // ---- Wrap tables so they get the rounded box and scroll on small screens ----
  document.querySelectorAll(".post-body table").forEach(function (t) {
    if (t.parentElement.classList.contains("table-wrap")) return;
    var wrap = document.createElement("div");
    wrap.className = "table-wrap";
    t.parentNode.insertBefore(wrap, t);
    wrap.appendChild(t);
  });

  // ---- Table of contents (built from the post's h2 / h3 headings) ----
  var tocList = document.getElementById("toc-list");
  var body = document.querySelector(".post-body");
  if (tocList && body) {
    var heads = Array.prototype.filter.call(
      body.querySelectorAll("h2[id], h3[id]"),
      function (h) { return !h.closest(".papers-box"); }
    );
    if (heads.length < 2) {
      document.querySelector(".toc").style.visibility = "hidden";
    }
    var links = heads.map(function (h) {
      var li = document.createElement("li");
      li.className = "lvl-" + h.tagName.substring(1);
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/^✿\s*/, "");
      li.appendChild(a);
      tocList.appendChild(li);
      return a;
    });
    var onScroll = function () {
      var current = 0;
      heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) current = i; });
      links.forEach(function (a, i) { a.classList.toggle("current", i === current); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---- Tag filter on the home page ----
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll(".post-card");
  var empty = document.querySelector(".empty-filter");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var tag = chip.getAttribute("data-tag");
      chips.forEach(function (c) { c.classList.toggle("active", c === chip); });
      var shown = 0;
      cards.forEach(function (card) {
        var tags = (card.getAttribute("data-tags") || "").split(" ");
        var show = tag === "all" || tags.indexOf(tag) !== -1;
        card.hidden = !show;
        if (show) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  });

  // ---- White flower burst when the blog title is clicked ----
  var brand = document.querySelector(".brand");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (brand && !calm) {
    brand.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      var x = e.clientX, y = e.clientY;
      if (e.detail === 0) { // keyboard: burst from the little flower
        var r = brand.querySelector(".brand-flower").getBoundingClientRect();
        x = r.left + r.width / 2; y = r.top + r.height / 2;
      }
      for (var i = 0; i < 14; i++) {
        var f = document.createElement("span");
        f.className = "petal";
        f.textContent = "\u273F";
        f.style.left = x + "px";
        f.style.top = y + "px";
        f.style.fontSize = (14 + Math.random() * 14) + "px";
        document.body.appendChild(f);
        var angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
        var dist = 60 + Math.random() * 90;
        var dx = Math.cos(angle) * dist, dy = Math.sin(angle) * dist + 30;
        var spin = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360);
        f.animate([
          { transform: "translate(-50%,-50%) scale(0.3) rotate(0deg)", opacity: 1 },
          { transform: "translate(calc(-50% + " + dx * 0.8 + "px), calc(-50% + " + dy * 0.8 + "px)) scale(1) rotate(" + spin * 0.7 + "deg)", opacity: 1, offset: 0.65 },
          { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + (dy + 25) + "px)) scale(0.9) rotate(" + spin + "deg)", opacity: 0 }
        ], { duration: 900 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)" })
          .onfinish = (function (el) { return function () { el.remove(); }; })(f);
      }
      var href = brand.href;
      var here = location.href.split("#")[0].split("?")[0];
      if (here !== href) setTimeout(function () { location.href = href; }, 650);
    });
  }

  // ---- Back to top ----
  var btn = document.querySelector(".to-top");
  if (btn) {
    window.addEventListener("scroll", function () { btn.hidden = window.scrollY < 600; }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  }
})();
