(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var rows = Array.prototype.slice.call(document.querySelectorAll("#outdated-table tbody tr"));
  var current = "all";

  function applyFilter(value) {
    current = value;
    buttons.forEach(function (btn) {
      var on = btn.getAttribute("data-filter") === value;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    rows.forEach(function (row) {
      var show = value === "all" || row.getAttribute("data-priority") === value;
      row.style.display = show ? "" : "none";
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  window.addEventListener("beforeprint", function () {
    rows.forEach(function (row) { row.style.display = ""; });
  });
  window.addEventListener("afterprint", function () {
    applyFilter(current);
  });

  var links = Array.prototype.slice.call(document.querySelectorAll('.side-nav a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          var on = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", on);
        });
      });
    }, { rootMargin: "-20% 0px -70% 0px", threshold: 0 });
    sections.forEach(function (section) { observer.observe(section); });
  }
})();
