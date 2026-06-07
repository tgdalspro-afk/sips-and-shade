/* Sips & Shade — tiny zero-dependency renderer.
   Posts live as JSON files in /posts/. index.json lists them newest-first. */

(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function fmtDate(iso) {
    try {
      return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
        month: "long", day: "numeric", year: "numeric"
      });
    } catch (e) { return iso; }
  }

  // ---------- Homepage: render the grid of post cards ----------
  var grid = document.getElementById("post-grid");
  if (grid) {
    fetch("posts/index.json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (posts) {
        if (!posts.length) { grid.innerHTML = '<div class="loading">No posts yet — check back tomorrow morning. ☕</div>'; return; }
        grid.innerHTML = posts.map(function (p) {
          return (
            '<a class="card" href="post.html?id=' + encodeURIComponent(p.slug) + '">' +
              '<div class="thumb"><span class="emoji">' + (p.emoji || "🍷") + '</span></div>' +
              '<div class="body">' +
                '<span class="tag-pill">' + esc(p.tag || "Bravo") + '</span>' +
                '<h3>' + esc(p.title) + '</h3>' +
                '<p class="dek">' + esc(p.dek || "") + '</p>' +
                '<div class="meta">' + fmtDate(p.date) + ' • ' + esc(p.readTime || "3 min read") + '</div>' +
              '</div>' +
            '</a>'
          );
        }).join("");
      })
      .catch(function () {
        grid.innerHTML = '<div class="loading">Couldn\'t load posts. If you\'re opening this file directly, run a local server (see README). 🍷</div>';
      });
  }

  // ---------- Single post page ----------
  var article = document.getElementById("article");
  if (article) {
    var id = new URLSearchParams(window.location.search).get("id");
    if (!id) { article.innerHTML = '<p>Post not found.</p>'; return; }
    fetch("posts/" + id + ".json", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("404"); return r.json(); })
      .then(function (p) {
        document.title = p.title + " — Sips & Shade";
        var heroTag = document.getElementById("hero-tag");
        if (heroTag) heroTag.textContent = p.tag || "Bravo";
        var shade = p.shade ? (
          '<div class="shade-meter"><div class="label">Shade Meter</div><div class="stars">' +
          "🔥".repeat(Math.max(0, Math.min(5, p.shade))) +
          "·".repeat(Math.max(0, 5 - p.shade)) + '</div></div>'
        ) : "";
        article.innerHTML =
          '<span class="tag-pill">' + esc(p.tag || "Bravo") + '</span>' +
          '<h1>' + esc(p.title) + '</h1>' +
          '<div class="byline">By the Sips &amp; Shade desk • ' + fmtDate(p.date) + ' • ' + esc(p.readTime || "3 min read") + '</div>' +
          shade +
          '<div class="article-body">' + p.body + '</div>';
      })
      .catch(function () {
        article.innerHTML = '<p>Couldn\'t load this post. If you\'re opening the file directly, run a local server (see README). 🍷</p>';
      });
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
})();
