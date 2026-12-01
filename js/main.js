(function () {
  "use strict";

  var rootPrefix = document.documentElement.getAttribute("data-root") || "./";

  // 1. 移动端折叠菜单
  var menuBtn = document.getElementById("menuToggleBtn");
  var mobileDrawer = document.getElementById("mobileDrawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mobileDrawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. 全站搜索弹窗（兼容 file:// 与线上部署）
  var searchModal = document.getElementById("searchModal");
  var openSearchBtns = document.querySelectorAll("[data-open-search]");
  var closeSearchBtn = document.getElementById("closeSearchBtn");
  var searchInput = document.getElementById("siteSearchInput");
  var searchResultsEl = document.getElementById("siteSearchResults");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSearchResults(query) {
    if (!searchResultsEl || !window.CLASHTIZI_DATA) return;
    var items = window.CLASHTIZI_DATA.searchIndex || [];
    var q = (query || "").trim().toLowerCase();
    var matched = q
      ? items.filter(function (item) {
          return (
            item.title.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q) ||
            item.tag.toLowerCase().includes(q)
          );
        })
      : items.slice(0, 8);

    if (matched.length === 0) {
      searchResultsEl.innerHTML =
        '<div style="padding:1rem;color:#64748b;font-size:0.9rem;">未找到相关内容，请尝试搜索“机场推荐”、“性价比”、“FlyingBird”、“魔戒”、“Windows”或“IEPL”。</div>';
      return;
    }

    searchResultsEl.innerHTML = matched
      .slice(0, 12)
      .map(function (item) {
        var href = rootPrefix + item.url;
        return (
          '<a class="search-result-item" href="' +
          escapeHtml(href) +
          '">' +
          '<div class="search-result-title"><span class="badge badge-blue" style="margin-right:0.4rem;">' +
          escapeHtml(item.tag) +
          "</span>" +
          escapeHtml(item.title) +
          "</div>" +
          '<div class="search-result-desc">' +
          escapeHtml(item.desc) +
          "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add("open");
    searchModal.setAttribute("aria-hidden", "false");
    renderSearchResults(searchInput ? searchInput.value : "");
    if (searchInput) {
      setTimeout(function () {
        searchInput.focus();
      }, 40);
    }
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove("open");
    searchModal.setAttribute("aria-hidden", "true");
  }

  openSearchBtns.forEach(function (btn) {
    btn.addEventListener("click", openSearch);
  });

  if (closeSearchBtn) {
    closeSearchBtn.addEventListener("click", closeSearch);
  }

  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearchResults(searchInput.value);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });
})();
