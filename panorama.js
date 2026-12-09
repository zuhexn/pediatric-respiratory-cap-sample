/* 儿科呼吸图谱 · 全病谱图谱（ECharts 力导向 · 全量节点与关系）
 *
 * 客户要的是「一大页面把所有的节点和关系都展示」，所以这里画的是全量图：
 * 4 条临床主线 + 21 个病种 + 366 个知识节点 + 44 篇文献 + 20 个共同点，
 * 共 455 个节点、910 条关系。
 *
 * 做法跟仓里另外两个图谱交付一致（钱学森知识图谱、CT 辐射防护知识图谱）：
 *   · ECharts graph + force，跑完「定型」（坐标写回、切 layout:'none'），图不再抖；
 *   · 节点按类型给形状与配色，大小按连接度算；
 *   · **每个节点都出标签**，字号随节点大小走；排完布局再算避让 ——
 *     ECharts 的 labelLayout 对 graph 不生效，标签位置是自己排的（先大后小、四向找位）；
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

  /* 单病种「全部节点」视图用的样式：沿用单病种页那套卡片配色，
   * 让两个视图看起来是同一套东西（浅色临床风）。 */
  var DISEASE_STYLE = {
    Disease:           { label: "疾病",     shape: "roundRect", color: "#145c52", base: 22, text: "#0f3f38" },
    Category:          { label: "大类",     shape: "roundRect", color: "#c6ded3", base: 16, text: "#145c52" },
    Pathogen:          { label: "病原",     shape: "circle",    color: "#b9a3d0", base: 10, text: "#6d5286" },
    Cause:             { label: "病因",     shape: "circle",    color: "#b9a3d0", base: 10, text: "#6d5286" },
    SymptomSign:       { label: "症状体征", shape: "circle",    color: "#e0b98e", base: 10, text: "#8a5a2b" },
    Exam:              { label: "检查",     shape: "circle",    color: "#a9c4d5", base: 10, text: "#54758a" },
    NursingAssessment: { label: "护理评估", shape: "circle",    color: "#a8ccbc", base: 10, text: "#2e6859" },
    NursingMeasure:    { label: "护理措施", shape: "circle",    color: "#86baa7", base: 10, text: "#2e6859" },
    Treatment:         { label: "治疗",     shape: "circle",    color: "#dcc38d", base: 10, text: "#8a6a2b" },
    Drug:              { label: "药物",     shape: "circle",    color: "#d3b478", base: 9,  text: "#8a6a2b" },
    Complication:      { label: "并发症",   shape: "circle",    color: "#e2a893", base: 10, text: "#a84d3c" },
    Prevention:        { label: "预防",     shape: "circle",    color: "#a9c79e", base: 10, text: "#4c7044" },
    Definition:        { label: "定义",     shape: "circle",    color: "#a9c4d5", base: 10, text: "#54758a" },
    Anatomy:           { label: "解剖",     shape: "circle",    color: "#e0b98e", base: 10, text: "#8a5a2b" },
    Reference:         { label: "文献",     shape: "square",    color: "#c4d6e1", base: 7,  text: "#5d7c90" }
  };

  var chart = null;
  var SCOPE = "all";          // "all" = 全病谱；"disease" = 单病种全部节点
  var byId = {};
  var degree = {};
  var maxDeg = 1;
  var state = {
    frozen: false,
    labelsAll: true,          // 默认每个节点都出标签（工具条可切「精简标签」）
    hidden: {},
    groupFilter: "ALL",
    selected: null,
    labelOff: {},
    labelSide: {},
    labelFont: {},
    fitX: 1,                // 画布比例拉伸系数（x 方向）
    pos: {}
  };
  var onSelect = null;

  function styleOf(n) {
    if (SCOPE === "disease") {
      var ds = DISEASE_STYLE[n.type] || DISEASE_STYLE.Exam;
      return { label: ds.label, shape: ds.shape, color: ds.color, base: ds.base, text: ds.text, key: n.type };
    }
    if (n.panoType === "knowledge") {
      var t = TYPE_STYLE[n.type] || TYPE_STYLE.Exam;
      return { label: t.label, shape: t.shape, color: t.color, base: t.base, text: "#3d4f5a", key: n.type };
    }
    var s = STYLE[n.panoType] || STYLE.concept;
    return { label: s.label, shape: s.shape, color: n.color || s.color, base: s.base, text: s.text, key: n.panoType };
  }
  function legendKey(n) { return styleOf(n).key; }

  function withPanoType(n) {
    return {
      id: n.id, name: n.name, type: n.type,
      panoType: n.type === "Disease" ? "disease"
        : (n.type === "Category" ? "category"
          : (n.type === "Reference" ? "reference" : "knowledge"))
    };
  }

  /* ---------- 单病种「全部节点」：从总数据里取出这个病种的子图 ---------- */
  function buildDiseaseScope(diseaseId) {
    var D = window.KG_DATA || {};
    var out = { nodes: [], edges: [] };
    var byIdLocal = {};
    (D.nodes || []).forEach(function (n) { byIdLocal[n.id] = n; });
    var disease = byIdLocal[diseaseId];
    if (!disease) return out;
    var catOf = {}, kidsOf = {};
    (D.edges || []).forEach(function (e) {
      if (e.type === "HAS_CATEGORY") catOf[e.target] = e.source;
      else if (e.type === "CATEGORY_ITEM") (kidsOf[e.source] = kidsOf[e.source] || []).push(e.target);
    });
    var keep = {};
    keep[diseaseId] = true;
    Object.keys(catOf).forEach(function (cid) {
      if (catOf[cid] !== diseaseId) return;
      keep[cid] = true;
      (kidsOf[cid] || []).forEach(function (kid) { keep[kid] = true; });
    });
    (D.edges || []).forEach(function (e) {
      if (e.type === "SUPPORTED_BY" && keep[e.source]) keep[e.target] = true;
    });
    var ALLOWED = {
      CAUSED_BY: 1, PRESENTS: 1, DIAGNOSED_BY: 1, TREATED_BY: 1, USES: 1,
      ASSESSED_BY: 1, NURSED_BY: 1, COMPLICATES: 1, PREVENTED_BY: 1,
      SUPPORTED_BY: 1, HIGH_RISK: 1, DEFINED_BY: 1, HAS_ANATOMY: 1,
      HAS_CATEGORY: 1, CATEGORY_ITEM: 1
    };
    (D.edges || []).forEach(function (e) {
      if (!ALLOWED[e.type]) return;
      if (!keep[e.source] || !keep[e.target]) return;
      out.edges.push(e);
    });
    (D.nodes || []).forEach(function (n) {
      if (!keep[n.id]) return;
      out.nodes.push({
        id: n.id, name: n.name, type: n.type,
        panoType: n.type === "Disease" ? "disease"
          : (n.type === "Category" ? "category"
            : (n.type === "Reference" ? "reference" : "knowledge"))
      });
    });
    return out;
  }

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

  /* 客户要求：画布里每个节点都要有字，不管节点大小。
   * labelsAll = true 是默认（全部出字）；false 是「精简标签」，只留主要节点。 */
  function shouldShowLabel(n) {
    if (state.labelsAll) return true;
    if (n.panoType === "mainline") return true;
    if (n.panoType === "disease") return true;
    if (n.panoType === "concept") return (degree[n.id] || 0) >= 6;
    return (degree[n.id] || 0) >= 20;
  }

  /* 字号跟节点大小走：小节点用小字，避免满屏糊成一片 */
  function labelFont(n) {
    if (n.panoType === "mainline") return 13;
    if (n.panoType === "disease") return (SCOPE === "disease" ? 12.5 : 11.5);
    if (n.panoType === "concept") return 10.5;
    if (n.panoType === "reference") return 8.5;
    return 9.5;
  }

  function shortLabel(s, n) {
    var max = 14;
    if (n) {
      if (n.panoType === "reference") max = 12;
      else if (n.panoType === "knowledge") max = 12;
      else if (n.panoType === "concept") max = 12;
    }
    return s && s.length > max ? s.slice(0, max - 1) + "…" : s;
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
          fontSize: labelFont(n),
          fontWeight: (n.panoType === "mainline" || (SCOPE === "disease" && n.panoType === "disease")) ? "bold" : "normal",
          color: st.text,
          position: state.labelSide[n.id] || "right",
          distance: 4,
          formatter: shortLabel(n.name, n),
          textBorderColor: "#ffffff",
          textBorderWidth: 3
        },
        _panoType: n.panoType
      };
      var p = state.pos[n.id];
      if (p) { it.x = p[0] * state.fitX; it.y = p[1]; }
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
          /* 455 个节点全出标签，布局必须散得开，否则中心挤成一团、字叠字 */
          repulsion: 1100,
          edgeLength: [100, 280],
          gravity: 0.045,
          friction: 0.16,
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
    var side = {}, font = {};
    try {
      var data = chart.getModel().getSeriesByIndex(0).getData();
      var idxOf = {};
      for (var i = 0; i < data.count(); i++) {
        var raw = data.getRawDataItem(i);
        if (raw && raw.id != null) idxOf[raw.id] = i;
      }
      var W = chart.getWidth(), H = chart.getHeight();
      var cands = PAN.nodes.filter(function (n) { return visibleNode(n) && shouldShowLabel(n); });
      /* 先排连接度高的（字大、优先占好位置），后排小节点 */
      cands.sort(function (a, b) { return (degree[b.id] || 0) - (degree[a.id] || 0); });
      var boxes = [];
      cands.forEach(function (n) {
        var idx = idxOf[n.id];
        if (idx == null) return;
        var layout = data.getItemLayout(idx);
        if (!layout || isNaN(layout[0]) || isNaN(layout[1])) return;
        var px = chart.convertToPixel({ seriesIndex: 0 }, layout);
        if (!px || isNaN(px[0]) || isNaN(px[1])) return;
        var fs = labelFont(n);
        var txt = shortLabel(n.name, n);
        var tw = textWidth(txt, fs) + 5;
        var th = fs + 6;
        /* 四个候选位：右 / 左 / 上 / 下 */
        var opts = [
          { pos: "right",  x0: px[0] + 5,     x1: px[0] + 5 + tw, y0: px[1] - th / 2, y1: px[1] + th / 2 },
          { pos: "left",   x0: px[0] - 5 - tw, x1: px[0] - 5,      y0: px[1] - th / 2, y1: px[1] + th / 2 },
          { pos: "top",    x0: px[0] - tw / 2, x1: px[0] + tw / 2, y0: px[1] - 5 - th, y1: px[1] - 5 },
          { pos: "bottom", x0: px[0] - tw / 2, x1: px[0] + tw / 2, y0: px[1] + 5,      y1: px[1] + 5 + th }
        ];
        var pool = opts.filter(function (o) {
          return o.x0 >= 2 && o.x1 <= W - 2 && o.y0 >= 2 && o.y1 <= H - 2;
        });
        if (!pool.length) pool = opts;
        /* 找一个不压到已排标签的位置；实在没有也照出（客户要求每个节点都有字） */
        var best = pool[0], hit = true;
        for (var i2 = 0; i2 < pool.length; i2++) {
          var q = pool[i2], overlap = false;
          for (var b = 0; b < boxes.length; b++) {
            var ob = boxes[b];
            if (q.x0 < ob.x1 + 1 && q.x1 > ob.x0 - 1 && q.y0 < ob.y1 + 1 && q.y1 > ob.y0 - 1) { overlap = true; break; }
          }
          if (!overlap) { best = q; hit = false; break; }
        }
        side[n.id] = best.pos;
        font[n.id] = hit ? Math.max(7, fs - 1) : fs;
        boxes.push({ x0: best.x0, x1: best.x1, y0: best.y0, y1: best.y1 });
      });
      state.labelOff = {};                 /* 一个标签都不藏 */
      state.labelSide = side;
      state.labelFont = font;
      var items = buildNodes().map(function (d) {
        var n = byId[d.id];
        d.label.show = shouldShowLabel(n);
        if (side[d.id]) d.label.position = side[d.id];
        if (font[d.id]) d.label.fontSize = font[d.id];
        return d;
      });
      chart.setOption({ series: [{ id: "pano", data: items }] });
    } catch (e) { /* 布局没定型时跳过 */ }
  }

  /* ---------- 适应画布 ----------
   * 定型（layout:'none'）之后 convertToPixel 读到的是旧比例尺，自己算 zoom/center
   * 会算歪（实测把图放大了 4 倍）。ECharts 在 zoom=1、不给 center 时会按画布自动适配，
   * 结果正好落在图例右侧、按钮下方 —— 直接用它，不再自己算。 */
  /* 画布是宽扁的，力导向布局接近方的；把 x 按画布比例拉开，
     节点之间的像素距离变宽，标签才排得开、读得清（只往外拉，不压扁）。 */
  function fitScale() {
    var W = chart.getWidth(), H = chart.getHeight();
    if (!W || !H) return 1;
    var minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9, any = false;
    Object.keys(state.pos).forEach(function (id) {
      var p = state.pos[id];
      if (!p) return;
      any = true;
      if (p[0] < minx) minx = p[0];
      if (p[0] > maxx) maxx = p[0];
      if (p[1] < miny) miny = p[1];
      if (p[1] > maxy) maxy = p[1];
    });
    if (!any) return 1;
    var dw = Math.max(1, maxx - minx), dh = Math.max(1, maxy - miny);
    var want = W / H, have = dw / dh;
    var k = have < want ? want / have : 1;
    return Math.min(k, 1.75);
  }

  function fitView() {
    if (!chart) return;
    chart.resize();
    state.fitX = fitScale();
    chart.setOption({ series: [{ id: "pano", layout: "none", data: buildNodes(), zoom: 1, center: null }] });
  }

  function relayout() {
    if (!chart) return;
    state.frozen = false;
    state.labelOff = {};
    state.labelSide = {};
    state.labelFont = {};
    state.fitX = 1;
    state.pos = {};
    chart.clear();
    chart.setOption(buildOption());
    setTimeout(function () { freezeLayout(); }, 2600);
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
    if (SCOPE === "disease") return;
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
    /* opts.diseaseId —— 只画这个病种的子图（单病种「全部节点」视图） */
    mount: function (el, legendBox, opts) {
      opts = opts || {};
      if (opts.data) {
        /* 单病种「全部节点」：直接用该病种当前的数据（节点 + 关系） */
        PAN = {
          nodes: (opts.data.nodes || []).map(withPanoType),
          edges: opts.data.edges || []
        };
        SCOPE = "disease";
        if (!PAN.nodes.length) return;
      } else if (opts.diseaseId) {
        PAN = buildDiseaseScope(opts.diseaseId);
        SCOPE = "disease";
        if (!PAN.nodes.length) return;
      } else {
        /* 回到全病谱：数据要换回总图（之前可能挂的是单病种子图） */
        PAN = DATA.panorama || PAN;
        SCOPE = "all";
        if (!PAN || !PAN.nodes || !PAN.nodes.length) return;
      }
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
      setTimeout(function () { freezeLayout(); }, 2600);
      if (SCOPE === "all") renderLegend(legendBox);
      if (!window.__panoResizeBound) {
        window.__panoResizeBound = true;
        window.addEventListener("resize", function () {
          if (!chart) return;
          fitView();
          setTimeout(applyLabelAvoid, 120);
        });
      }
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
    /* 单病种视图：页面类型条按类型隐藏节点 */
    setHiddenTypes: function (map) {
      state.hidden = {};
      Object.keys(map || {}).forEach(function (k) { if (map[k]) state.hidden[k] = true; });
      if (!chart) return;
      state.labelOff = {};
      /* 边也要一起重建：否则隐藏某类后，指向被隐藏节点的边还留在图上 */
      chart.setOption({ series: [{ id: "pano", data: buildNodes(), links: buildLinks() }] });
      setTimeout(applyLabelAvoid, 80);
    },
    setGroupFilter: function (key) {
      state.groupFilter = key || "ALL";
      relayout();
    },
    toggleLabels: function () {
      state.labelsAll = !state.labelsAll;
      state.labelOff = {};
      state.labelSide = {};
      state.labelFont = {};
      if (chart && state.frozen) {
        chart.setOption({ series: [{ id: "pano", data: buildNodes() }] });
        setTimeout(applyLabelAvoid, 60);
      } else {
        relayout();
      }
      return state.labelsAll;
    },
    fit: function () { freezeLayout(); fitView(); setTimeout(applyLabelAvoid, 200); },
    reset: function () {
      state.labelsAll = true;
      if (SCOPE === "all") state.hidden = {};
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
