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

  // ---- Back to top ----
  var btn = document.querySelector(".to-top");
  if (btn) {
    window.addEventListener("scroll", function () { btn.hidden = window.scrollY < 600; }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  }
})();
