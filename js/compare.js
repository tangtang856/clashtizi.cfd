(function () {
  "use strict";

  var data = window.CLASHTIZI_DATA;
  if (!data || !data.airports) return;

  var rootPrefix = document.documentElement.getAttribute("data-root") || "../";
  var chipsWrap = document.getElementById("compareChips");
  var tableWrap = document.getElementById("compareResultWrap");
  var countHint = document.getElementById("compareCountHint");
  var resetBtn = document.getElementById("compareResetBtn");

  if (!chipsWrap || !tableWrap) return;

  var selectedIds = ["breezenet", "muguang", "feimaoyun"];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderChips() {
    chipsWrap.innerHTML = data.airports
      .map(function (a) {
        var active = selectedIds.indexOf(a.id) !== -1;
        return (
          '<button type="button" class="chip-btn' +
          (active ? " selected" : "") +
          '" data-id="' +
          escapeHtml(a.id) +
          '" aria-pressed="' +
          String(active) +
          '">' +
          (active ? "✓ " : "+ ") +
          escapeHtml(a.name) +
          "</button>"
        );
      })
      .join("");

    chipsWrap.querySelectorAll("button[data-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id");
        var idx = selectedIds.indexOf(id);
        if (idx !== -1) {
          selectedIds.splice(idx, 1);
        } else {
          if (selectedIds.length >= 4) {
            alert("每次最多同时对比 4 家机场，请先取消勾选其中 1 家。");
            return;
          }
          selectedIds.push(id);
        }
        renderChips();
        renderTable();
      });
    });
  }

  function renderTable() {
    if (countHint) {
      countHint.textContent = "已选择 " + selectedIds.length + " 家（支持在 14 家中任选 2–4 家对比）";
    }

    if (selectedIds.length < 2) {
      tableWrap.innerHTML =
        '<div class="empty-state"><h3>请至少选择 2 家机场进行横向对比</h3><p>点击上方品牌标签即可添加或移除候选机场，最多支持同时对比 4 家。</p></div>';
      return;
    }

    var selected = selectedIds
      .map(function (id) {
        return data.airports.find(function (a) {
          return a.id === id;
        });
      })
      .filter(Boolean);

    var rows = [
      { label: "计费模式", fn: function (a) { return escapeHtml(a.billingType); } },
      { label: "起步套餐与价格", fn: function (a) { return "<strong>" + escapeHtml(a.startingPlanText) + "</strong>"; } },
      { label: "套餐流量说明", fn: function (a) { return escapeHtml(a.billingSummary); } },
      { label: "参考每 GB 成本", fn: function (a) { return escapeHtml(a.perGbText); } },
      { label: "专属优惠码", fn: function (a) { return a.couponCode ? "<code>" + escapeHtml(a.couponCode) + "</code>" : "官方直供价（无额外券）"; } },
      { label: "线路类型", fn: function (a) { return escapeHtml(a.lineType); } },
      { label: "支持协议", fn: function (a) { return escapeHtml(a.protocols.join("、")); } },
      { label: "节点地区", fn: function (a) { return escapeHtml(a.regions.join("、")); } },
      { label: "设备数量限制", fn: function (a) { return escapeHtml(a.deviceLimit); } },
      { label: "AI 服务支持", fn: function (a) { return escapeHtml(a.aiSupport); } },
      { label: "流媒体解锁参考", fn: function (a) { return escapeHtml(a.streamingSupport); } },
      {
        label: "主要优点",
        fn: function (a) {
          return (
            '<ul style="margin:0;padding-left:1.1rem;">' +
            a.advantages
              .map(function (item) {
                return "<li>" + escapeHtml(item) + "</li>";
              })
              .join("") +
            "</ul>"
          );
        }
      },
      {
        label: "缺点 / 注意事项",
        fn: function (a) {
          return (
            '<ul style="margin:0;padding-left:1.1rem;">' +
            a.disadvantages
              .map(function (item) {
                return "<li>" + escapeHtml(item) + "</li>";
              })
              .join("") +
            "</ul>"
          );
        }
      },
      { label: "核验与测速状态", fn: function (a) { return '<span class="badge badge-amber">' + escapeHtml(a.testStatusLabel) + "</span>"; } },
      {
        label: "官网直达与详情",
        fn: function (a) {
          return (
            '<a class="btn btn-primary btn-sm" href="' + escapeHtml(a.affiliateUrl) + '" target="_blank" rel="noopener noreferrer nofollow sponsored">前往官网</a> ' +
            '<a href="' + escapeHtml(rootPrefix + a.profileUrl) + '" style="margin-left:0.35rem;">档案</a> · ' +
            '<a href="' + escapeHtml(rootPrefix + a.reviewUrl) + '">评测</a>'
          );
        }
      }
    ];

    var thead =
      "<thead><tr><th>对比维度</th>" +
      selected
        .map(function (a) {
          return (
            "<th>" +
            escapeHtml(a.name) +
            ' <button type="button" class="btn btn-outline btn-sm" style="margin-left:0.4rem;padding:0.12rem 0.45rem;font-size:0.75rem;" data-remove="' +
            escapeHtml(a.id) +
            '" aria-label="移除 ' +
            escapeHtml(a.name) +
            '">移除</button></th>'
          );
        })
        .join("") +
      "</tr></thead>";

    var tbody =
      "<tbody>" +
      rows
        .map(function (r) {
          return (
            "<tr><th>" +
            escapeHtml(r.label) +
            "</th>" +
            selected
              .map(function (a) {
                return "<td>" + r.fn(a) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    tableWrap.innerHTML = '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";

    tableWrap.querySelectorAll("button[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-remove");
        selectedIds = selectedIds.filter(function (x) {
          return x !== id;
        });
        renderChips();
        renderTable();
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedIds = ["breezenet", "muguang", "feimaoyun"];
      renderChips();
      renderTable();
    });
  }

  renderChips();
  renderTable();
})();
