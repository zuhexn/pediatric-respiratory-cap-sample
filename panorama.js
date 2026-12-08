/* 儿科呼吸图谱 · 全病谱图谱（ECharts 力导向 · 全量节点与关系）
 *
 * 客户要的是「一大页面把所有的节点和关系都展示」，所以这里画的是全量图：
 * 4 条临床主线 + 21 个病种 + 366 个知识节点 + 44 篇文献 + 20 个共同点，
 * 共 455 个节点、910 条关系。
 *
 * 做法跟仓里另外两个图谱交付一致（钱学森知识图谱、CT 辐射防护知识图谱）：
 *   · ECharts graph + force，跑完「定型」（坐标写回、切 layout:'none'），图不再抖；
 *   · 节点按类型给形状与配色，大小按连接度算；
 *   · 标签只给关键节点，排完布局再算避让 —— ECharts 的 labelLayout 对 graph 不生效；
 *   · 左侧图例既是说明也是开关：点一下隐藏该类型（不是翻页，是隐藏）；
 *   · 选中节点时邻域高亮、其余淡出。
 */
(function () {
  "use strict";

  var DATA = window.KG_DATA || {};
  var PAN = DATA.panorama || null;

  /* ---------- 节点样式：形状 + 配色（沿用本图谱原有色系） ---------- */
  var STYLE = {
    mainline:  { label: "临床主线", shape: "diamond",   color: "#145c52", base: 30, text: "#0f3f38" },
    disease:   { label: "病种",     shape: "roundRect", color: "#b5573c", base: 20, text: "#5a3a2c" },
    concept:   { label: "共同点",   shape: "circle",    color: "#3a6ea5", base: 13, text: "#24405c" },
    reference: { label: "文献",     shape: "square",    color: "#8a9aa8", base: 7, text: "#5d7c90" }
  };
  // 知识节点按原类型着色（与单病种视图同一套颜色）
  var TYPE_STYLE = {
    Pathogen:          { label: "病原",     shape: "circle", color: "#9b7bb8", base: 9 },
    Cause:             { label: "病因",     shape: "circle", color: "#9b7bb8", base: 9 },
    SymptomSign:       { label: "症状体征", shape: "circle", color: "#c98a4b", base: 9 },
    Exam:              { label: "检查",     shape: "circle", color: "#517f9f", base: 9 },
    NursingAssessment: { label: "护理评估", shape: "circle", color: "#247a6b", base: 9 },
    NursingMeasure:    { label: "护理措施", shape: "circle", color: "#2f8f7a", base: 9 },
    Treatment:         { label: "治疗",     shape: "circle", color: "#b98a2e", base: 9 },
    Drug:              { label: "药物",     shape: "circle", color: "#a8741d", base: 8 },
    Complication:      { label: "并发症",   shape: "circle", color: "#b25442", base: 9 },
    Prevention:        { label: "预防",     shape: "circle", color: "#5c8b57", base: 9 },
    Definition:        { label: "定义",     shape: "circle", color: "#54758a", base: 9 },
    Anatomy:           { label: "解剖",     shape: "circle", color: "#8a5a2b", base: 10 }
  };

  // 图例分组（house 风格：分组标题 + 每类一行可点开关）
  var LEGEND_GROUPS = [
    { group: "骨架", keys: ["mainline", "disease", "concept"] },
    { group: "知识节点", keys: ["Pathogen", "Cause", "SymptomSign", "Exam", "NursingAssessment",
                               "NursingMeasure", "Treatment", "Drug", "Complication",
                               "Prevention", "Definition", "Anatomy"] },
    { group: "证据", keys: ["reference"] }
  ];

  var ACCENT = "#c8860d";
  var EDGE_TREE = "#8fb3a6";
  var EDGE_KNOW = "#b9c7d8";
  var EDGE_EVID = "#d6dfe8";
  var EDGE_COMMON = "#9db6d6";

  var chart = null;
  var byId = {};
  var degree = {};
  var maxDeg = 1;
  var state = {
    frozen: false,
    labelsAll: false,
    hidden: {},
    groupFilter: "ALL",
    selected: null,
    labelOff: {},
    labelSide: {},
    pos: {}
  };
  var onSelect = null;

  function styleOf(n) {
    if (n.panoType === "knowledge") {
      var t = TYPE_STYLE[n.type] || TYPE_STYLE.Exam;
      return { label: t.label, shape: t.shape, color: t.color, base: t.base, text: "#3d4f5a", key: n.type };
    }
    var s = STYLE[n.panoType] || STYLE.concept;
    return { label: s.label, shape: s.shape, color: n.color || s.color, base: s.base, text: s.text, key: n.panoType };
  }
  function legendKey(n) { return styleOf(n).key; }

  function computeDegrees() {
    degree = {};
    PAN.edges.forEach(function (e) {
      degree[e.source] = (degree[e.source] || 0) + 1;
      degree[e.target] = (degree[e.target] || 0) + 1;
    });
    maxDeg = 1;
    Object.keys(degree).forEach(function (k) { if (degree[k] > maxDeg) maxDeg = degree[k]; });
  }

  function symbolSize(n) {
    var st = styleOf(n);
    var d = degree[n.id] || 0;
    return Math.round(st.base * (0.72 + 0.7 * Math.sqrt(d / maxDeg)));
  }

  /* 某条主线下的节点：主线本身 + 它的病种 + 直接挂在这些病种上的知识节点与文献 */
  function inGroup(n, key) {
    if (n.panoType === "mainline" || n.panoType === "disease") return n.group === key;
    if (n.panoType === "concept") {
      return PAN.edges.some(function (e) {
        if (e.type !== "COMMON") return false;
        var other = e.source === n.id ? e.target : (e.target === n.id ? e.source : null);
        return other && byId[other] && byId[other].group === key;
      });
    }
    if (n.panoType === "knowledge" || n.panoType === "reference") {
      return PAN.edges.some(function (e) {
        var other = e.source === n.id ? e.target : (e.target === n.id ? e.source : null);
        if (!other) return false;
        var o = byId[other];
        return o && o.panoType === "disease" && o.group === key;
      });
    }
    return true;
  }

  function visibleNode(n) {
    if (state.hidden[legendKey(n)]) return false;
    if (state.groupFilter !== "ALL" && !inGroup(n, state.groupFilter)) return false;
    return true;
  }

  function shouldShowLabel(n) {
    if (state.labelsAll) return true;
    if (n.panoType === "mainline") return true;
    if (n.panoType === "disease") return true;
    if (n.panoType === "concept") return (degree[n.id] || 0) >= 6;
    return (degree[n.id] || 0) >= 20;
  }

  function shortLabel(s) {
    return s && s.length > 14 ? s.slice(0, 13) + "…" : s;
  }

  function buildNodes() {
    return PAN.nodes.filter(visibleNode).map(function (n) {
      var st = styleOf(n);
      var it = {
        id: n.id,
        name: n.name,
        value: n.name,
        symbol: st.shape,
        symbolSize: symbolSize(n),
        itemStyle: {
          color: st.color,
          borderColor: "rgba(255,255,255,.92)",
          borderWidth: n.panoType === "mainline" ? 2.2 : 1.1,
          shadowBlur: 8,
          shadowColor: "rgba(30,60,90,.14)"
        },
        label: {
          show: state.frozen && shouldShowLabel(n) && !state.labelOff[n.id],
          fontSize: n.panoType === "mainline" ? 13 : 11.5,
          fontWeight: n.panoType === "mainline" ? "bold" : "normal",
          color: st.text,
          position: state.labelSide[n.id] || "right",
          distance: 5,
          formatter: shortLabel(n.name),
          textBorderColor: "#ffffff",
          textBorderWidth: 3
        },
        _panoType: n.panoType
      };
      var p = state.pos[n.id];
      if (p) { it.x = p[0]; it.y = p[1]; }
      return it;
    });
  }

  function edgeStyle(e) {
    if (e.type === "TREE") return { color: EDGE_TREE, opacity: .8, width: 1.4, curveness: .04 };
    if (e.type === "COMMON") return { color: EDGE_COMMON, opacity: .5, width: 1.1, curveness: .1 };
    if (e.type === "SUPPORTED_BY") return { color: EDGE_EVID, opacity: .5, width: .8, curveness: .08 };
    return { color: EDGE_KNOW, opacity: .5, width: 1, curveness: .06 };
  }

  function buildLinks() {
    var vis = {};
    PAN.nodes.forEach(function (n) { if (visibleNode(n)) vis[n.id] = true; });
    return PAN.edges.filter(function (e) { return vis[e.source] && vis[e.target]; }).map(function (e) {
      return { source: e.source, target: e.target, value: e.label, lineStyle: edgeStyle(e) };
    });
  }

  function buildOption() {
    return {
      backgroundColor: "transparent",
      animationDuration: 700,
      animationEasingUpdate: "quinticInOut",
      tooltip: {
        confine: true,
        backgroundColor: "rgba(28,40,58,.95)",
        borderColor: "#31465f",
        borderWidth: 1,
        padding: [9, 13],
        textStyle: { color: "#e8eefc", fontSize: 12 },
        formatter: function (p) {
          if (p.dataType === "edge") {
            var a = byId[p.data.source], b = byId[p.data.target];
            return "<b style='color:#f0b429'>" + (p.data.value || "关联") + "</b><br>" +
              (a ? a.name : "") + " → " + (b ? b.name : "");
          }
          var n = byId[p.data.id];
          if (!n) return "";
          var st = styleOf(n);
          var out = "<b style='font-size:13px'>" + n.name + "</b><br><span style='color:" + st.color + "'>" + st.label + "</span>";
          if (n.panoType === "disease" && n.attrs) {
            var sig = n.attrs.filter(function (a) { return a.k === "特异点"; })[0];
            if (sig) out += "<br><span style='color:#c8d2dd'>" + sig.v + "</span>";
          }
          out += "<br><span style='color:#93a3c0'>关联 " + (degree[n.id] || 0) + " 条 · 点击看详情</span>";
          return out;
        }
      },
      series: [{
        id: "pano",
        type: "graph",
        layout: "force",
        roam: true,
        draggable: true,
        data: buildNodes(),
        links: buildLinks(),
        edgeSymbol: ["none", "arrow"],
        edgeSymbolSize: 4,
        force: {
          repulsion: 260,
          edgeLength: [60, 150],
          gravity: 0.08,
          friction: 0.14,
          layoutAnimation: true,
          initLayout: "circular"
        },
        emphasis: {
          focus: "adjacency",
          scale: 1.16,
          itemStyle: { borderColor: ACCENT, borderWidth: 3 },
          label: { show: true, fontWeight: "bold" },
          lineStyle: { width: 2.2, opacity: .95 }
        },
        blur: {
          itemStyle: { opacity: .16 },
          label: { show: false },
          lineStyle: { opacity: .04 }
        },
        select: {
          itemStyle: { borderColor: ACCENT, borderWidth: 3 },
          label: { show: true, fontWeight: "bold" }
        },
        lineStyle: { curveness: .06 }
      }]
    };
  }

  /* ---------- 定型：坐标写回，之后不再抖 ---------- */
  function freezeLayout() {
    if (!chart || state.frozen) return false;
    try {
      var data = chart.getModel().getSeriesByIndex(0).getData();
      var items = [];
      for (var i = 0; i < data.count(); i++) {
        var raw = data.getRawDataItem(i);
        if (!raw || raw.id == null) continue;
        var l = data.getItemLayout(i);
        if (!l || isNaN(l[0]) || isNaN(l[1])) continue;
        var d = {};
        for (var kk in raw) if (Object.prototype.hasOwnProperty.call(raw, kk)) d[kk] = raw[kk];
        d.x = l[0]; d.y = l[1];
        state.pos[d.id] = [l[0], l[1]];
        d.label = d.label || {};
        d.label.show = false;
        items.push(d);
      }
      state.frozen = true;
      chart.setOption({ series: [{ id: "pano", layout: "none", data: items }] });
      /* 布局数据要等一帧才生效，立刻量比例尺会量到力导向初始圈的值 */
      setTimeout(function () { fitView(); setTimeout(applyLabelAvoid, 200); }, 150);
      return true;
    } catch (e) {
      state.frozen = false;
      return false;
    }
  }

  /* ---------- 标签避让：ECharts 的 labelLayout 对 graph 不生效，自己排 ---------- */
  function textWidth(txt, fs) {
    var w = 0;
    for (var i = 0; i < txt.length; i++) {
      var c = txt.charCodeAt(i);
      w += (c > 0x2e80) ? fs : fs * 0.55;
    }
    return w;
  }

  function applyLabelAvoid() {
    if (!chart || !state.frozen) return;
    var off = {}, side = {};
    try {
      var data = chart.getModel().getSeriesByIndex(0).getData();
      var idxOf = {};
      for (var i = 0; i < data.count(); i++) {
        var raw = data.getRawDataItem(i);
        if (raw && raw.id != null) idxOf[raw.id] = i;
      }
      var fs = 11.5;
      var W = chart.getWidth();
      var cands = PAN.nodes.filter(function (n) { return visibleNode(n) && shouldShowLabel(n); });
      cands.sort(function (a, b) { return (degree[b.id] || 0) - (degree[a.id] || 0); });
      var boxes = [];
      cands.forEach(function (n) {
        var idx = idxOf[n.id];
        if (idx == null) return;
        var layout = data.getItemLayout(idx);
        if (!layout || isNaN(layout[0]) || isNaN(layout[1])) return;
        var px = chart.convertToPixel({ seriesIndex: 0 }, layout);
        if (!px || isNaN(px[0]) || isNaN(px[1])) return;
        var txt = shortLabel(n.name);
        var tw = textWidth(txt, fs) + 6;
        var th = fs + 8;
        var s = state.labelSide[n.id] || "right";
        var x0 = px[0] + 7, x1 = x0 + tw;
        if (x1 > W - 6) { s = "left"; x0 = px[0] - 7 - tw; x1 = px[0] - 7; }
        if (x0 < 2) { s = "right"; x0 = px[0] + 7; x1 = x0 + tw; }
        var y0 = px[1] - th / 2, y1 = px[1] + th / 2;
        var hit = false;
        for (var b = 0; b < boxes.length; b++) {
          var o = boxes[b];
          if (x0 < o.x1 + 2 && x1 > o.x0 - 2 && y0 < o.y1 + 2 && y1 > o.y0 - 2) { hit = true; break; }
        }
        if (hit) { off[n.id] = true; return; }
        boxes.push({ x0: x0, x1: x1, y0: y0, y1: y1 });
        side[n.id] = s;
      });
      state.labelOff = off;
      state.labelSide = side;
      var items = buildNodes().map(function (d) {
        var n = byId[d.id];
        d.label.show = shouldShowLabel(n) && !off[d.id];
        if (side[d.id]) d.label.position = side[d.id];
        return d;
      });
      chart.setOption({ series: [{ id: "pano", data: items }] });
    } catch (e) { /* 布局没定型时跳过 */ }
  }

  /* ---------- 适应画布 ----------
   * 定型（layout:'none'）之后 convertToPixel 读到的是旧比例尺，自己算 zoom/center
   * 会算歪（实测把图放大了 4 倍）。ECharts 在 zoom=1、不给 center 时会按画布自动适配，
   * 结果正好落在图例右侧、按钮下方 —— 直接用它，不再自己算。 */
  function fitView() {
    if (!chart) return;
    chart.resize();
    chart.setOption({ series: [{ id: "pano", zoom: 1, center: null }] });
  }

  function relayout() {
    if (!chart) return;
    state.frozen = false;
    state.labelOff = {};
    state.labelSide = {};
    state.pos = {};
    chart.clear();
    chart.setOption(buildOption());
    setTimeout(function () { freezeLayout(); }, 1400);
  }

  /* ---------- 图例：说明 + 开关（点一下隐藏该类型） ---------- */
  function legendHtml() {
    var counts = {}, labelOf = {}, colorOf = {};
    PAN.nodes.forEach(function (n) {
      var k = legendKey(n);
      counts[k] = (counts[k] || 0) + 1;
      var st = styleOf(n);
      labelOf[k] = st.label;
      colorOf[k] = st.color;
    });

    var html = "";
    LEGEND_GROUPS.forEach(function (g) {
      html += '<div class="pano-legend-title">' + g.group + '<span>点击隐藏 / 恢复</span></div>';
      html += '<div class="pano-legend-items' + (g.keys.length > 4 ? " two" : "") + '">';
      g.keys.forEach(function (k) {
        if (!counts[k]) return;
        var off = state.hidden[k] ? " off" : "";
        html += '<button class="pano-legend-item' + off + '" data-kind="' + k + '">' +
          '<i class="pano-dot" style="background:' + colorOf[k] + '"></i>' +
          labelOf[k] + '<b>' + counts[k] + '</b></button>';
      });
      html += '</div>';
    });

    html += '<div class="pano-legend-title">临床主线<span>点击只看这一支</span></div>';
    html += '<div class="pano-legend-items">';
    (PAN.groups || []).forEach(function (g) {
      var on = state.groupFilter === g.key;
      html += '<button class="pano-legend-item' + (on ? " on" : "") + '" data-group="' + g.key + '">' +
        '<i class="pano-dot" style="background:' + g.color + '"></i>' + g.label +
        '<b>' + g.diseases.length + '</b></button>';
    });
    html += '</div>';
    return html;
  }

  function renderLegend(box) {
    if (!box) return;
    box.innerHTML = legendHtml();
    Array.prototype.forEach.call(box.querySelectorAll("[data-kind]"), function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-kind");
        state.hidden[k] = !state.hidden[k];
        renderLegend(box);
        relayout();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-group]"), function (b) {
      b.addEventListener("click", function () {
        var g = b.getAttribute("data-group");
        state.groupFilter = (state.groupFilter === g) ? "ALL" : g;
        renderLegend(box);
        relayout();
      });
    });
  }

  /* ---------- 对外 ---------- */
  window.PanoramaView = {
    mount: function (el, legendBox) {
      if (!PAN) return;
      this.unmount();
      byId = {};
      PAN.nodes.forEach(function (n) { byId[n.id] = n; });
      computeDegrees();
      chart = echarts.init(el);
      window.__panoChart = chart;
      chart.setOption(buildOption());
      chart.on("click", function (p) {
        if (p.dataType === "edge") return;
        var id = p.data && p.data.id;
        if (!id) return;
        freezeLayout();
        window.PanoramaView.select(id);
        if (onSelect) onSelect(id, false);
      });
      chart.on("dblclick", function (p) {
        var id = p.data && p.data.id;
        var n = byId[id];
        if (n && n.panoType === "disease" && onSelect) onSelect(id, true);
      });
      setTimeout(function () { freezeLayout(); }, 1400);
      renderLegend(legendBox);
    },
    unmount: function () {
      if (chart) { chart.dispose(); chart = null; }
    },
    select: function (id) {
      if (!chart) return;
      state.selected = id;
      try {
        chart.dispatchAction({ type: "unselect", seriesId: "pano" });
        var n = byId[id];
        if (n) chart.dispatchAction({ type: "select", seriesId: "pano", name: n.name });
      } catch (e) { /* 忽略 */ }
    },
    setGroupFilter: function (key) {
      state.groupFilter = key || "ALL";
      relayout();
    },
    toggleLabels: function () {
      state.labelsAll = !state.labelsAll;
      state.labelOff = {};
      relayout();
      return state.labelsAll;
    },
    fit: function () { freezeLayout(); fitView(); setTimeout(applyLabelAvoid, 200); },
    reset: function () {
      state.labelsAll = false;
      state.hidden = {};
      state.groupFilter = "ALL";
      relayout();
    },
    setSelectHandler: function (fn) { onSelect = fn; },
    legendHtml: legendHtml,
    renderLegend: renderLegend,
    stats: function () {
      var vis = PAN.nodes.filter(visibleNode).length;
      return { nodes: vis, edges: PAN.edges.length, total: PAN.nodes.length };
    }
  };
})();
