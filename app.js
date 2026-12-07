/* 儿科呼吸循证图谱 · 全病种 · 交互逻辑 */
(function () {
  "use strict";

  var RAW = window.KG_DATA;
  var DATA = null;
  var currentDiseaseId = null;
  var rawById = {};
  RAW.nodes.forEach(function (n) { rawById[n.id] = n; });
  var NS = "http://www.w3.org/2000/svg";
  // 全病谱图谱（客户 2026-12-06 要求：电脑版把全部疾病放在一张图上，看共同点与特异点）
  var PAN = RAW.panorama || null;
  var panoramaMode = false;
  var lastDiseaseId = "D_CAP";
  if (PAN) PAN.nodes.forEach(function (n) { rawById[n.id] = n; });

  /* ---------- 索引（随疾病切换重建） ---------- */
  var nodeById = {};
  var typeByKey = {};
  var relByKey = {};
  var edgesByNode = {};
  RAW.nodeTypes.forEach(function (t) { typeByKey[t.key] = t; });
  RAW.relationTypes.forEach(function (r) { relByKey[r.key] = r; });

  function rebuildIndices() {
    nodeById = {};
    edgesByNode = {};
    DATA.nodes.forEach(function (n) { nodeById[n.id] = n; edgesByNode[n.id] = []; });
    DATA.edges.forEach(function (e) {
      if (edgesByNode[e.source]) edgesByNode[e.source].push(e);
      if (edgesByNode[e.target]) edgesByNode[e.target].push(e);
    });
  }

  var TYPE_STYLE = {
    Disease:           { fill: "#145c52", stroke: "#145c52", text: "#f4fbf7", sub: "#b9dfd0", rx: 16, w: 174, h: 62 },
    Pathogen:          { fill: "#f2eef7", stroke: "#b9a3d0", text: "#6d5286", sub: "#9a86b3", rx: 13, w: 124, h: 40 },
    Cause:             { fill: "#f2eef7", stroke: "#b9a3d0", text: "#6d5286", sub: "#9a86b3", rx: 13, w: 124, h: 40 },
    SymptomSign:       { fill: "#fdf1e8", stroke: "#e0b98e", text: "#8a5a2b", sub: "#b08a60", rx: 13, w: 128, h: 40 },
    Exam:              { fill: "#edf4f8", stroke: "#a9c4d5", text: "#54758a", sub: "#8aa5b8", rx: 12, w: 124, h: 40 },
    NursingAssessment: { fill: "#e8f4ee", stroke: "#a8ccbc", text: "#2e6859", sub: "#79a291", rx: 18, w: 128, h: 40 },
    NursingMeasure:    { fill: "#e8f4ee", stroke: "#86baa7", text: "#2e6859", sub: "#79a291", rx: 20, w: 124, h: 40 },
    Treatment:         { fill: "#fbf4e4", stroke: "#dcc38d", text: "#8a6a2b", sub: "#b29457", rx: 12, w: 116, h: 40 },
    Drug:              { fill: "#fbf4e4", stroke: "#d3b478", text: "#8a6a2b", sub: "#b29457", rx: 12, w: 116, h: 40 },
    Complication:      { fill: "#fbece7", stroke: "#e2a893", text: "#a84d3c", sub: "#c18472", rx: 13, w: 136, h: 42 },
    Prevention:        { fill: "#eef5e9", stroke: "#a9c79e", text: "#4c7044", sub: "#84a37a", rx: 13, w: 120, h: 40 },
    Definition:        { fill: "#edf4f8", stroke: "#a9c4d5", text: "#54758a", sub: "#8aa5b8", rx: 12, w: 128, h: 40 },
    Anatomy:           { fill: "#fdf1e8", stroke: "#e0b98e", text: "#8a5a2b", sub: "#b08a60", rx: 13, w: 128, h: 40 },
    Category:          { fill: "#f4fbf8", stroke: "#145c52", text: "#145c52", sub: "#5f8f84", rx: 13, w: 128, h: 40 },
    DiseaseHub:        { fill: "#145c52", stroke: "#145c52", text: "#f4fbf7", sub: "#b9dfd0", rx: 12, w: 102, h: 36 },
    SharedConcept:     { fill: "#eef3fa", stroke: "#3a6ea5", text: "#2b5480", sub: "#6d8db0", rx: 9, w: 98, h: 28 },
    Reference:         { fill: "#f3f7f9", stroke: "#c4d6e1", text: "#5d7c90", sub: "#93aab8", rx: 8,  w: 190, h: 48 }
  };

  // 卡片样式优先取 styleType（大类按所属知识类型着色），否则按节点类型。
  function styleOf(n) {
    return TYPE_STYLE[(n && n.styleType) || (n && n.type)] || TYPE_STYLE.Category;
  }

  /* ---------- 布局：按类型分簇 + 简单碰撞松弛 ---------- */
  var VIEW = { x: 0, y: 0, w: 1200, h: 860 };
  var CENTER = { x: 600, y: 430 };

  var CLUSTER = {
    Pathogen:          { angle: -140, radius: 310, arc: 1.80 },
    Cause:             { angle: -165, radius: 300, arc: 0.95 },
    SymptomSign:       { angle: 178,  radius: 330, arc: 1.55 },
    Exam:              { angle: 132,  radius: 440, arc: 1.15 },
    NursingAssessment: { angle: 100,  radius: 350, arc: 0.95 },
    NursingMeasure:    { angle: 60,   radius: 365, arc: 1.10 },
    Treatment:         { angle: 5,    radius: 310, arc: 0.80 },
    Drug:              { angle: -30,  radius: 420, arc: 1.00 },
    Complication:      { angle: 35,   radius: 375, arc: 0.65 },
    Prevention:        { angle: -75,  radius: 345, arc: 0.35 },
    Definition:        { angle: -95,  radius: 215, arc: 0.35 },
    Anatomy:           { angle: 150,  radius: 270, arc: 0.55 }
  };

  function noRelax(type) { return type === "Reference" || type === "Category"; }

  function computeLayout() {
    var pos = {};
    var groups = {};
    DATA.nodes.forEach(function (n) {
      if (n.type === "Disease") { pos[n.id] = { x: CENTER.x, y: CENTER.y, fixed: true, ax: CENTER.x, ay: CENTER.y }; return; }
      if (n.type === "Reference" || n.type === "Category") return;
      (groups[n.type] = groups[n.type] || []).push(n);
    });

    // 客户指定的大类节点：围绕疾病中心独立成环，仅核心视图显示；
    // 不参与内容节点的碰撞松弛，避免展开全部时挤乱外围类目。
    var cats = DATA.nodes.filter(function (n) { return n.type === "Category"; });
    cats.forEach(function (node, i) {
      var ang = (-90 + i * (360 / Math.max(1, cats.length))) * Math.PI / 180;
      var x = CENTER.x + Math.cos(ang) * 340;
      var y = CENTER.y + Math.sin(ang) * 340;
      pos[node.id] = { x: x, y: y, fixed: true, ax: x, ay: y };
    });

    Object.keys(groups).forEach(function (type) {
      var list = groups[type];
      var cfg = CLUSTER[type] || { angle: 90, radius: 380, arc: 0.8 };
      var n = list.length;
      var base = cfg.angle * Math.PI / 180;
      list.forEach(function (node, i) {
        var t = n === 1 ? 0 : (i / (n - 1) - 0.5);
        var ang = base + t * cfg.arc;
        var ringCount = type === "Pathogen" ? 3 : 2;
        var ringStep = type === "Pathogen" ? 62 : 70;
        var r = cfg.radius + (i % ringCount) * ringStep;
        var x = CENTER.x + Math.cos(ang) * r;
        var y = CENTER.y + Math.sin(ang) * r;
        pos[node.id] = { x: x, y: y, fixed: false, ax: x, ay: y };
      });
    });

    // 文献节点：右侧竖排书架（默认隐藏，选中「文献」或文献节点时出现）
    var refs = DATA.nodes.filter(function (n) { return n.type === "Reference"; });
    refs.forEach(function (node, i) {
      var x = VIEW.w - 128;
      var y = 88 + i * ((VIEW.h - 176) / Math.max(1, refs.length - 1));
      pos[node.id] = { x: x, y: y, fixed: true, ax: x, ay: y };
    });

    // AABB 碰撞松弛
    var ids = Object.keys(pos);
    function half(id) {
      var st = styleOf(nodeById[id]);
      return { w: st.w / 2 + 30, h: st.h / 2 + 24 };
    }
    function clampNode(id) {
      var p = pos[id];
      if (p.fixed) return;
      var h = half(id);
      p.x = Math.max(h.w + 14, Math.min(VIEW.w - h.w - 14, p.x));
      p.y = Math.max(h.h + 42, Math.min(VIEW.h - h.h - 22, p.y));
    }
    ids.forEach(clampNode);
    for (var iter = 0; iter < 900; iter++) {
      for (var i = 0; i < ids.length; i++) {
        for (var j = i + 1; j < ids.length; j++) {
          // 文献节点默认隐藏，不参与内容节点的碰撞松弛，避免挤乱主图
          if (noRelax(nodeById[ids[i]].type) || noRelax(nodeById[ids[j]].type)) continue;
          var a = pos[ids[i]], b = pos[ids[j]];
          var ha = half(ids[i]), hb = half(ids[j]);
          var dx = b.x - a.x, dy = b.y - a.y;
          var ox = ha.w + hb.w - Math.abs(dx);
          var oy = ha.h + hb.h - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (ox < oy) {
              var px = ox * Math.sign(dx || 1) * 0.5;
              if (!a.fixed) a.x -= px;
              if (!b.fixed) b.x += px;
            } else {
              var py = oy * Math.sign(dy || 1) * 0.5;
              if (!a.fixed) a.y -= py;
              if (!b.fixed) b.y += py;
            }
          }
        }
      }
      // 弱回拉锚点 + 边界内收敛（每次迭代都夹住，避免最后一次性夹出重叠）
      ids.forEach(function (id) {
        var p = pos[id];
        if (p.fixed) return;
        p.x += (p.ax - p.x) * 0.004;
        p.y += (p.ay - p.y) * 0.004;
        clampNode(id);
      });
    }
    // 第二次：只做碰撞分离，不再回拉锚点，专门消掉分簇边界的残余重叠。
    for (var iter2 = 0; iter2 < 500; iter2++) {
      for (var ii = 0; ii < ids.length; ii++) {
        for (var jj = ii + 1; jj < ids.length; jj++) {
          var ida = ids[ii], idb = ids[jj];
          if (noRelax(nodeById[ida].type) || noRelax(nodeById[idb].type)) continue;
          var pa = pos[ida], pb = pos[idb];
          var hha = half(ida), hhb = half(idb);
          var ddx = pb.x - pa.x, ddy = pb.y - pa.y;
          var oox = hha.w + hhb.w - Math.abs(ddx);
          var ooy = hha.h + hhb.h - Math.abs(ddy);
          if (oox > 0 && ooy > 0) {
            if (oox < ooy) {
              var ppx = oox * Math.sign(ddx || 1) * 0.5;
              if (!pa.fixed) pa.x -= ppx;
              if (!pb.fixed) pb.x += ppx;
            } else {
              var ppy = ooy * Math.sign(ddy || 1) * 0.5;
              if (!pa.fixed) pa.y -= ppy;
              if (!pb.fixed) pb.y += ppy;
            }
          }
        }
      }
      ids.forEach(function (id) { clampNode(id); });
    }
    return pos;
  }

  // 手机竖版：纵向分组排布（3 列一行），整体高大于宽，贴合竖屏；
  // 画布上下左右都可拖动查看。
  function computeMobileLayout() {
    var W = 460;
    var colX = [85, 230, 375];
    var y = 100;
    var pos = {};
    function place(node, x, yy) {
      pos[node.id] = { x: x, y: yy, fixed: false, ax: x, ay: yy };
    }
    DATA.nodes.filter(function (n) { return n.type === "Disease"; }).forEach(function (n) {
      place(n, W / 2, y);
    });
    y += 82;
    ["Pathogen", "Cause", "SymptomSign", "Exam", "NursingAssessment", "NursingMeasure", "Treatment", "Drug", "Complication", "Prevention", "Definition", "Anatomy"].forEach(function (type) {
      var arr = DATA.nodes.filter(function (n) { return n.type === type; });
      if (!arr.length) return;
      for (var i = 0; i < arr.length; i += 3) {
        var row = arr.slice(i, i + 3);
        row.forEach(function (n, j) {
          var x = row.length === 1 ? W / 2 : (row.length === 2 ? (j === 0 ? 140 : 320) : colX[j]);
          place(n, x, y);
        });
        y += 74;
      }
      y += 8;
    });
    var refs = DATA.nodes.filter(function (n) { return n.type === "Reference"; });
    for (var r = 0; r < refs.length; r += 2) {
      refs.slice(r, r + 2).forEach(function (n, j) {
        var x = refs.length === 1 ? W / 2 : (j === 0 ? 120 : 340);
        place(n, x, y);
      });
      y += 60;
    }
    return pos;
  }

  // 手机：竖版放射布局（由桌面横向布局缩放映射而来，位置固定；
  // 首屏只显示核心节点，分类/展开/同类只改变显隐，不移动节点）
  var CORE_NODES = {};
  var CORE_IDS = {};
  function setCore(core) {
    CORE_NODES = core || {};
    CORE_IDS = {};
    Object.keys(CORE_NODES).forEach(function (k) { CORE_IDS[CORE_NODES[k]] = true; });
  }
  var expandedAll = false;
  var egoSet = null;   // 同类/全部展开：{id:true}
  var egoLabel = null;

  function computeRadialTall() {
    var W = 800, H = 1100, cx = 380, cy = 550;
    var pos = {};
    function put(n, x, y) { pos[n.id] = { x: x, y: y, fixed: false, ax: x, ay: y }; }
    DATA.nodes.filter(function (n) { return n.type === "Disease"; }).forEach(function (n) {
      pos[n.id] = { x: cx, y: cy, fixed: true, ax: cx, ay: cy };
    });
    // 客户指定的大类：手机端独立椭圆环，仅核心视图显示；
    // 不参与内容节点碰撞，展开全部时不会挤乱外围节点。
    var cats = DATA.nodes.filter(function (n) { return n.type === "Category"; });
    cats.forEach(function (n, i) {
      var ang = (-90 + i * (360 / Math.max(1, cats.length))) * Math.PI / 180;
      var x = cx + Math.cos(ang) * 215;
      var y = cy + Math.sin(ang) * 290;
      pos[n.id] = { x: x, y: y, fixed: true, ax: x, ay: y };
    });
    // 核心环：每类一个代表，均匀分布在中心四周
    var core = Object.keys(CORE_NODES).map(function (k) { return CORE_NODES[k]; }).filter(function (id) { return nodeById[id]; });
    core.forEach(function (id, i) {
      if (nodeById[id].type === "Category") return;
      var ang = (-90 + i * (360 / core.length)) * Math.PI / 180;
      var rx = 150 + (i % 2 === 0 ? 0 : 14);
      var ry = 200 + (i % 2 === 0 ? 0 : 18);
      put(nodeById[id], cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry);
    });
    // 其余节点：两圈外环，按类型顺序铺开
    var order = ["Pathogen", "Cause", "SymptomSign", "Exam", "NursingAssessment", "NursingMeasure", "Treatment", "Drug", "Complication", "Prevention", "Definition", "Anatomy"];
    var rest = [];
    order.forEach(function (t) {
      DATA.nodes.filter(function (n) {
        return n.type === t && !CORE_IDS[n.id];
      }).forEach(function (n) { rest.push(n); });
    });
    var ring2 = rest.slice(0, 11), ring3 = rest.slice(11);
    ring2.forEach(function (n, i) {
      var ang = (-90 + 16 + i * (360 / ring2.length)) * Math.PI / 180;
      put(n, cx + Math.cos(ang) * 270, cy + Math.sin(ang) * 355);
    });
    ring3.forEach(function (n, i) {
      var ang = (-90 + 8 + i * (360 / Math.max(1, ring3.length))) * Math.PI / 180;
      put(n, cx + Math.cos(ang) * 352, cy + Math.sin(ang) * 455);
    });
    // 文献：底部两列（只在「文献」筛选时可见）
    var refs = DATA.nodes.filter(function (n) { return n.type === "Reference"; });
    refs.forEach(function (n, i) {
      put(n, i % 2 === 0 ? 190 : 570, 1150 + Math.floor(i / 2) * 66);
    });
    // 碰撞松弛
    var ids = Object.keys(pos);
    function half(id) {
      var st = styleOf(nodeById[id]);
      return { w: st.w / 2 + 9, h: st.h / 2 + 9 };
    }
    for (var iter = 0; iter < 900; iter++) {
      for (var i = 0; i < ids.length; i++) {
        for (var j = i + 1; j < ids.length; j++) {
          // 文献节点默认隐藏，不参与内容节点的碰撞松弛，避免挤乱主图
          if (noRelax(nodeById[ids[i]].type) || noRelax(nodeById[ids[j]].type)) continue;
          var a = pos[ids[i]], b = pos[ids[j]];
          var ha = half(ids[i]), hb = half(ids[j]);
          var dx = b.x - a.x, dy = b.y - a.y;
          var ox = ha.w + hb.w - Math.abs(dx);
          var oy = ha.h + hb.h - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (ox < oy) {
              var px = ox * Math.sign(dx || 1) * 0.5;
              if (!a.fixed) a.x -= px;
              if (!b.fixed) b.x += px;
            } else {
              var py = oy * Math.sign(dy || 1) * 0.5;
              if (!a.fixed) a.y -= py;
              if (!b.fixed) b.y += py;
            }
          }
        }
      }
      ids.forEach(function (id) {
        var p = pos[id];
        if (p.fixed) return;
        p.x += (p.ax - p.x) * 0.008;
        p.y += (p.ay - p.y) * 0.008;
        var h = half(id);
        p.x = Math.max(h.w + 6, Math.min(W - h.w - 6, p.x));
        p.y = Math.max(h.h + 6, Math.min(H - h.h - 6, p.y));
      });
    }
    return pos;
  }

  /* ---------- 全病谱图谱布局 ----------
   * 病种按临床分组排在四周，「共同点」概念节点落在中间，
   * 概念 → 病种的边把共享的病原、症状、护理主线与并发症连起来。
   */
  var PAN_W = 960, PAN_H = 560;
  var PAN_GROUP_LABELS = [];

  function panoramaAspect() {
    var card = document.querySelector(".graph-card");
    var cw = card ? card.getBoundingClientRect().width : 960;
    var ch = card ? card.getBoundingClientRect().height : 560;
    if (!cw || !ch) return 0.6;
    return Math.max(0.34, Math.min(1.0, ch / cw));
  }

  function computePanoramaLayout() {
    var pos = {};
    // 画布按图区实际像素来定：1:1 显示，21 个病种与共同点才既装得下又看得清。
    var card = document.querySelector(".graph-card");
    PAN_W = Math.round(card ? card.getBoundingClientRect().width : 960);
    PAN_H = Math.round(card ? card.getBoundingClientRect().height : 560);
    var cx = PAN_W / 2, cy = PAN_H / 2;
    var hubOf = {};
    DATA.nodes.forEach(function (n) { if (n.type === "Disease" && n.goto) hubOf[n.goto] = n.id; });
    var groups = (PAN && PAN.groups) || [];

    // 病种沿画布外圈排开：先算每个分组的病种数，再按弧长把外圈分成四段。
    var ordered = [];
    groups.forEach(function (g) {
      g.diseases.forEach(function (did) { if (hubOf[did]) ordered.push({ did: did, group: g }); });
    });
    var margin = Math.max(56, Math.round(PAN_W * 0.062));
    var W = PAN_W - 2 * margin, H = PAN_H - 2 * margin;
    var per = 2 * (W + H);
    function ringPoint(t) {
      var s = ((t % 1) + 1) % 1 * per;
      if (s < W) return { x: margin + s, y: margin };
      s -= W;
      if (s < H) return { x: PAN_W - margin, y: margin + s };
      s -= H;
      if (s < W) return { x: PAN_W - margin - s, y: PAN_H - margin };
      s -= W;
      return { x: margin, y: PAN_H - margin - s };
    }
    // 分组各占一段外圈，段内病种按弧长均匀排。
    var total = ordered.length || 1;
    var cursor = 0;
    PAN_GROUP_LABELS = [];
    groups.forEach(function (g) {
      var list = g.diseases.filter(function (did) { return hubOf[did]; });
      if (!list.length) return;
      list.forEach(function (did, i) {
        var t = (cursor + (i + 0.5) / list.length) / total;
        var p = ringPoint(t);
        pos[hubOf[did]] = { x: p.x, y: p.y, fixed: false, ax: p.x, ay: p.y };
      });
      // 分组标签落在这一段外圈的内侧，卡片上就不必再压一行小字。
      var mid = ringPoint((cursor + list.length / 2) / total);
      var inward = { x: cx - mid.x, y: cy - mid.y };
      var len = Math.sqrt(inward.x * inward.x + inward.y * inward.y) || 1;
      PAN_GROUP_LABELS.push({
        label: g.label,
        x: mid.x + inward.x / len * 44,
        y: mid.y + inward.y / len * 44
      });
      cursor += list.length;
    });

    // 共同点概念：先放在其成员病种的重心附近（向中心收拢），再靠碰撞松弛分开。
    var members = {};
    DATA.edges.forEach(function (e) {
      if (e.type !== "COMMON") return;
      (members[e.source] = members[e.source] || []).push(e.target);
    });
    DATA.nodes.forEach(function (n) {
      if (n.type !== "SharedConcept") return;
      var ms = (members[n.id] || []).filter(function (id) { return pos[id]; });
      var sx = 0, sy = 0;
      ms.forEach(function (id) { sx += pos[id].x; sy += pos[id].y; });
      var x = ms.length ? cx + (sx / ms.length - cx) * 0.62 : cx;
      var y = ms.length ? cy + (sy / ms.length - cy) * 0.62 : cy;
      pos[n.id] = { x: x, y: y, fixed: false, ax: x, ay: y };
    });

    // 碰撞松弛：前半程向锚点回归，后半程只做分离，避免锚点本身重叠时压不下去。
    var ids = Object.keys(pos);
    function half(id) {
      var st = styleOf(nodeById[id]);
      return { w: st.w / 2 + 14, h: st.h / 2 + 10 };
    }
    function clampNode(id) {
      var p = pos[id];
      var h = half(id);
      p.x = Math.max(h.w + 8, Math.min(PAN_W - h.w - 8, p.x));
      p.y = Math.max(h.h + 8, Math.min(PAN_H - h.h - 8, p.y));
    }
    function separate() {
      for (var i = 0; i < ids.length; i++) {
        for (var j = i + 1; j < ids.length; j++) {
          var a = pos[ids[i]], b = pos[ids[j]];
          var ha = half(ids[i]), hb = half(ids[j]);
          var dx = b.x - a.x, dy = b.y - a.y;
          var ox = ha.w + hb.w - Math.abs(dx);
          var oy = ha.h + hb.h - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (ox < oy) {
              var px = ox * Math.sign(dx || 1) * 0.5;
              a.x -= px; b.x += px;
            } else {
              var py = oy * Math.sign(dy || 1) * 0.5;
              a.y -= py; b.y += py;
            }
          }
        }
      }
    }
    ids.forEach(clampNode);
    for (var iter = 0; iter < 900; iter++) {
      separate();
      if (iter < 500) {
        ids.forEach(function (id) {
          var p = pos[id];
          p.x += (p.ax - p.x) * 0.010;
          p.y += (p.ay - p.y) * 0.010;
        });
      }
      ids.forEach(clampNode);
    }
    for (var it2 = 0; it2 < 600; it2++) { separate(); ids.forEach(clampNode); }
    return pos;
  }

  function fitNodes(ids, minW, padX, padY) {
    var card = document.querySelector(".graph-card");
    var cw = card ? card.getBoundingClientRect().width : 366;
    var ch = card ? card.getBoundingClientRect().height : 500;
    var aspect = ch / cw;
    var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, n = 0;
    ids.forEach(function (id) {
      var p = POS[id]; if (!p) return;
      var st = styleOf(nodeById[id]);
      minX = Math.min(minX, p.x - st.w / 2); maxX = Math.max(maxX, p.x + st.w / 2);
      minY = Math.min(minY, p.y - st.h / 2); maxY = Math.max(maxY, p.y + st.h / 2);
      n++;
    });
    if (!n) return;
    padX = padX == null ? 70 : padX;
    padY = padY == null ? 90 : padY;
    var w = Math.max(minW || 420, (maxX - minX) + padX, ((maxY - minY) + padY) / aspect);
    var h = w * aspect;
    view = { x: (minX + maxX) / 2 - w / 2, y: (minY + maxY) / 2 - h / 2, w: w, h: h };
    applyView();
  }

  var POS_WIDE = null;
  var POS_TALL = null;
  var layoutMobile = window.innerWidth <= 800;
  var POS = null;
  var HOME = null;
  function snapshotHome() {
    HOME = {};
    Object.keys(POS).forEach(function (id) { HOME[id] = { x: POS[id].x, y: POS[id].y }; });
  }
  function rebuildLayout() {
    POS_WIDE = panoramaMode ? computePanoramaLayout() : computeLayout();
    POS_TALL = panoramaMode ? POS_WIDE : computeRadialTall();
    layoutMobile = window.innerWidth <= 800;
    POS = layoutMobile ? POS_TALL : POS_WIDE;
    snapshotHome();
  }

  // 类目节点较多时，桌面端改用网格排布，保证标签不互相遮挡；
  // 其余情况仍用固定放射位置，只控制显隐。
  function layoutCategoryGrid(ids) {
    var center = ids.filter(function (id) { return nodeById[id].type === "Disease"; })[0];
    var others = ids.filter(function (id) { return id !== center; });
    var rows = Math.max(3, Math.ceil(others.length / 3));
    var startY = 130 + Math.max(0, 5 - rows) * 70;
    var gapY = 145;
    if (center) POS[center] = { x: 230, y: 430, fixed: false, ax: 230, ay: 430 };
    others.forEach(function (id, i) {
      var col = Math.floor(i / rows);
      var row = i % rows;
      var x = 480 + col * 260;
      var y = startY + row * gapY;
      POS[id] = { x: x, y: y, fixed: false, ax: x, ay: y };
    });
  }

  function applyFilterLayout() {
    if (!HOME) return;
    if (panoramaMode) {
      Object.keys(POS).forEach(function (id) {
        if (HOME[id]) { POS[id].x = HOME[id].x; POS[id].y = HOME[id].y; }
      });
      Array.prototype.forEach.call(gNodes.children, function (g) {
        var id = g.getAttribute("data-id");
        var p = POS[id];
        if (p) g.setAttribute("transform", "translate(" + p.x + "," + p.y + ")");
      });
      refreshEdges();
      var vis = panoramaVisible();
      var visIds = Object.keys(vis).filter(function (id) { return vis[id] && POS[id]; });
      if (visIds.length) fitNodes(visIds, 420, 20, 26);
      return;
    }
    var gridIds = null;
    if (!layoutMobile && activeFilter !== "ALL" && activeFilter !== "REF") {
      gridIds = DATA.nodes.filter(function (n) {
        return n.type === "Disease" || typeInFilter(n.type, activeFilter);
      }).map(function (n) { return n.id; });
    }
    if (gridIds && gridIds.length > 6) {
      layoutCategoryGrid(gridIds);
      Array.prototype.forEach.call(gNodes.children, function (g) {
        var id = g.getAttribute("data-id");
        var p = POS[id];
        if (p) g.setAttribute("transform", "translate(" + p.x + "," + p.y + ")");
      });
      refreshEdges();
      fitNodes(gridIds, 420);
      return;
    }
    Object.keys(POS).forEach(function (id) {
      if (HOME[id]) { POS[id].x = HOME[id].x; POS[id].y = HOME[id].y; }
    });
    Array.prototype.forEach.call(gNodes.children, function (g) {
      var id = g.getAttribute("data-id");
      var p = POS[id];
      if (p) g.setAttribute("transform", "translate(" + p.x + "," + p.y + ")");
    });
    refreshEdges();
  }

  /* ---------- SVG 渲染 ---------- */
  var svg = document.getElementById("graphSvg");
  var gEdges = document.getElementById("gEdges");
  var gNodes = document.getElementById("gNodes");
  var gLabels = document.getElementById("gLabels");

  function el(name, attrs) {
    var e = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }

  function wrapName(name, maxLines) {
    var chars = Array.from(name);
    maxLines = maxLines || 3;
    if (chars.length <= 7) return [name];
    if (maxLines === 2) {
      var mid2 = Math.ceil(chars.length / 2);
      var sp2 = mid2;
      for (var k2 = mid2; k2 < Math.min(chars.length, mid2 + 4); k2++) {
        if ("（(·、，/".indexOf(chars[k2]) !== -1) { sp2 = k2 + 1; break; }
      }
      return [chars.slice(0, sp2).join(""), chars.slice(sp2).join("")];
    }
    if (chars.length <= 14) {
      var mid = Math.ceil(chars.length / 2);
      var split = mid;
      for (var k = mid; k < Math.min(chars.length, mid + 4); k++) {
        if ("（(·、，/".indexOf(chars[k]) !== -1) { split = k + 1; break; }
      }
      return [chars.slice(0, split).join(""), chars.slice(split).join("")];
    }
    var third = Math.ceil(chars.length / 3);
    return [chars.slice(0, third).join(""), chars.slice(third, third * 2).join(""), chars.slice(third * 2).join("")];
  }

  function edgePath(e) {
    var a = POS[e.source], b = POS[e.target];
    if (!a || !b) return "";
    var dx = b.x - a.x, dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len, uy = dy / len;
    // 从节点边缘起画
    var sa = styleOf(nodeById[e.source]), sb = styleOf(nodeById[e.target]);
    var oa = Math.max(sa.w, sa.h) / 2 * 0.62 + 6;
    var ob = Math.max(sb.w, sb.h) / 2 * 0.62 + 6;
    var x1 = a.x + ux * oa, y1 = a.y + uy * oa;
    var x2 = b.x - ux * ob, y2 = b.y - uy * ob;
    // 轻微弧度
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    var cx = mx - uy * (len * 0.06), cy = my + ux * (len * 0.06);
    return "M" + x1 + " " + y1 + " Q" + cx + " " + cy + " " + x2 + " " + y2;
  }

  function edgeClass(e) {
    if (e.type === "SUPPORTED_BY") return "edge guide";
    if (e.type === "COMMON") return "edge common";
    if (e.type === "NURSED_BY" || e.type === "ASSESSED_BY") return "edge care";
    return "edge";
  }

  function renderGraph() {
    gEdges.innerHTML = "";
    gNodes.innerHTML = "";
    gLabels.innerHTML = "";

    DATA.edges.forEach(function (e) {
      var p = el("path", { d: edgePath(e), "class": edgeClass(e), "data-source": e.source, "data-target": e.target, "data-type": e.type });
      gEdges.appendChild(p);
    });

    DATA.nodes.forEach(function (n) {
      var st = styleOf(n);
      var p = POS[n.id] || POS_TALL[n.id] || POS_WIDE[n.id];
      var g = el("g", { "class": "node", transform: "translate(" + p.x + "," + p.y + ")", "data-id": n.id, "data-type": n.type });
      var halo = el("rect", { "class": "halo", x: -st.w / 2 - 5, y: -st.h / 2 - 5, width: st.w + 10, height: st.h + 10, rx: st.rx + 4 });
      var body = el("rect", { "class": "body", x: -st.w / 2, y: -st.h / 2, width: st.w, height: st.h, rx: st.rx, fill: st.fill, stroke: st.stroke });
      g.appendChild(halo);
      g.appendChild(body);
      var isRef = n.type === "Reference";
      var isPano = n.type === "SharedConcept" || n.styleType === "DiseaseHub";
      var lines = wrapName(n.name, isRef ? 2 : (isPano ? 2 : 3));
      var fs = isRef ? 9.0 : (isPano ? (n.type === "SharedConcept" ? 8.2 : 9.0) : (lines.length >= 3 ? 9.2 : 10.6));
      var lh = fs + (isRef ? 4.2 : (isPano ? 1.8 : 2.4));
      var startY = -(lines.length - 1) * lh / 2 + fs * 0.36;
      lines.forEach(function (line, i) {
        var t = el("text", {
          x: 0, y: startY + i * lh, "text-anchor": "middle",
          fill: st.text, "font-size": fs, "font-weight": isRef ? 500 : 600
        });
        t.textContent = line;
        g.appendChild(t);
      });
      g.addEventListener("click", function (ev) {
        ev.stopPropagation();
        // 拖拽后浏览器可能仍补发 click：吞掉这一次，避免拖完节点误开详情
        if (suppressNodeClick) { suppressNodeClick = false; ev.preventDefault(); return; }
        selectNode(n.id);
      });
      gNodes.appendChild(g);
    });

    // 顶部星标：当前节点在右上角的小标记由选中态表现
    updateGraphSelection();
    renderGroupLabels();
  }

  // 全病谱：四个临床分组的标签，画在这一段病种外圈的内侧。
  function renderGroupLabels() {
    var g = document.getElementById("gGroupLabels");
    if (!g) return;
    g.innerHTML = "";
    if (!panoramaMode) return;
    PAN_GROUP_LABELS.forEach(function (gl) {
      var t = el("text", {
        "class": "group-label", x: gl.x, y: gl.y, "text-anchor": "middle",
        fill: "#5c7a70", "font-size": 9.4, "font-weight": 600,
        stroke: "#fbfdfc", "stroke-width": 3, "paint-order": "stroke", "stroke-linejoin": "round"
      });
      t.textContent = gl.label;
      g.appendChild(t);
    });
  }

  /* ---------- 选中与高亮 ---------- */
  var selectedId = null;
  var activeFilter = "ALL";

  function neighborIds(id) {
    var set = {};
    (edgesByNode[id] || []).forEach(function (e) {
      var other = e.source === id ? e.target : e.source;
      set[other] = true;
    });
    return set;
  }

  function updateGraphSelection() {
    if (panoramaMode) { updatePanoramaSelection(); return; }
    var neigh = neighborIds(selectedId);
    var selectedIsRef = nodeById[selectedId] && nodeById[selectedId].type === "Reference";
    // 文献节点只在「文献」视图里出现（其余场景通过出处链接打开指南库弹层）
    var showRefs = activeFilter === "REF";
    var visible = {};
    var egoMode = !!egoSet && activeFilter === "ALL";
    DATA.nodes.forEach(function (n) {
      // 筛选态：保留中心（疾病）节点 + 所选类目，其余隐藏；位置不动
      var isCenter = n.type === "Disease";
      if (egoMode) {
        visible[n.id] = !!egoSet[n.id];
      } else if (activeFilter === "ALL" && !expandedAll) {
        visible[n.id] = isCenter || CORE_IDS[n.id];
      } else {
        visible[n.id] = activeFilter === "ALL"
          ? (n.type !== "Reference" && n.type !== "Category")
          : (isCenter || typeInFilter(n.type, activeFilter));
      }
    });
    Array.prototype.forEach.call(gNodes.children, function (g) {
      var id = g.getAttribute("data-id");
      g.classList.toggle("selected", id === selectedId);
      g.classList.toggle("hidden", !visible[id]);
      // 全部态：非邻居变暗（保留可读性）；筛选态不压暗
      g.classList.toggle("dim", activeFilter === "ALL" && !egoSet && id !== selectedId && !neigh[id]);
      // 选中文献时，把引用它的节点描边标示
      g.classList.toggle("linklit", !!selectedIsRef && id !== selectedId && !!(edgesByNode[selectedId] || []).some(function (e) {
        return e.type === "SUPPORTED_BY" && (e.source === id || e.target === id);
      }));
    });
    Array.prototype.forEach.call(gEdges.children, function (p) {
      var s = p.getAttribute("data-source"), t = p.getAttribute("data-target");
      var type = p.getAttribute("data-type");
      var related = s === selectedId || t === selectedId;
      // 依据边仅在「文献」视图里、且选中某一文献时显示它自己那几条
      var hideSupport = type === "SUPPORTED_BY" && !(activeFilter === "REF" && selectedIsRef && related);
      var hideByFilter = !visible[s] || !visible[t];
      p.classList.toggle("hidden", hideSupport || hideByFilter);
      p.classList.toggle("hot", related && !hideSupport && !hideByFilter && type !== "SUPPORTED_BY");
      p.classList.toggle("dim", activeFilter === "ALL" && !egoSet && !related);
    });
    // 选中节点关系标签（疾病中枢选中时不显示，避免星芒标签堆叠）
    gLabels.innerHTML = "";
    var selNode = nodeById[selectedId];
    if (selectedId && selNode && selNode.type !== "Disease") {
      (edgesByNode[selectedId] || []).slice(0, 10).forEach(function (e) {
        if (e.type === "SUPPORTED_BY") return;
        if (!visible[e.source] || !visible[e.target]) return;
        var p = POS[selectedId];
        var other = e.source === selectedId ? POS[e.target] : POS[e.source];
        if (!other) return;
        var label = relByKey[e.type] ? relByKey[e.type].label : e.label;
        var t = el("text", {
          "class": "edge-label",
          x: (p.x + other.x) / 2, y: (p.y + other.y) / 2 - 3,
          "text-anchor": "middle"
        });
        t.textContent = label;
        gLabels.appendChild(t);
      });
    }
  }

  /* ---------- 全病谱：可见性与高亮 ---------- */
  var PAN_FILTERS = [
    { key: "ALL", label: "全部" },
    { key: "G1", label: "上呼吸道与气道梗阻" },
    { key: "G2", label: "急性下呼吸道感染" },
    { key: "G3", label: "慢性气道疾病" },
    { key: "G4", label: "特殊病原与肺炎并发症" },
    { key: "SHARED", label: "共同点" }
  ];

  function panoramaVisible() {
    var visible = {};
    if (activeFilter === "ALL") {
      DATA.nodes.forEach(function (n) { visible[n.id] = true; });
      return visible;
    }
    if (activeFilter === "SHARED") {
      DATA.nodes.forEach(function (n) { if (n.type === "SharedConcept") visible[n.id] = true; });
      return visible;
    }
    // 分组筛选：显示该组病种，以及与这些病种相连的共同点。
    var group = (PAN.groups || []).filter(function (g) { return g.key === activeFilter; })[0];
    if (!group) return visible;
    var hubs = {};
    group.diseases.forEach(function (did) {
      DATA.nodes.forEach(function (n) { if (n.type === "Disease" && n.goto === did) hubs[n.id] = true; });
    });
    Object.keys(hubs).forEach(function (id) { visible[id] = true; });
    DATA.edges.forEach(function (e) {
      if (e.type !== "COMMON") return;
      if (hubs[e.target]) visible[e.source] = true;
      if (hubs[e.source]) visible[e.target] = true;
    });
    return visible;
  }

  function updatePanoramaSelection() {
    var visible = panoramaVisible();
    var neigh = neighborIds(selectedId);
    Array.prototype.forEach.call(gNodes.children, function (g) {
      var id = g.getAttribute("data-id");
      g.classList.toggle("selected", id === selectedId);
      g.classList.toggle("hidden", !visible[id]);
      g.classList.toggle("dim", activeFilter === "ALL" && id !== selectedId && !neigh[id]);
    });
    Array.prototype.forEach.call(gEdges.children, function (p) {
      var s = p.getAttribute("data-source"), t = p.getAttribute("data-target");
      var related = s === selectedId || t === selectedId;
      p.classList.toggle("hidden", !visible[s] || !visible[t]);
      p.classList.toggle("hot", related);
      // 未选中任何节点时保持连线清晰；选中后才压暗无关连线。
      p.classList.toggle("dim", !!selectedId && activeFilter === "ALL" && !related);
    });
    gLabels.innerHTML = "";
    var sel = nodeById[selectedId];
    if (selectedId && sel && sel.type !== "Disease") {
      (edgesByNode[selectedId] || []).slice(0, 14).forEach(function (e) {
        if (!visible[e.source] || !visible[e.target]) return;
        var p = POS[selectedId];
        var other = e.source === selectedId ? POS[e.target] : POS[e.source];
        if (!other) return;
        var label = relByKey[e.type] ? relByKey[e.type].label : e.label;
        var t = el("text", {
          "class": "edge-label",
          x: (p.x + other.x) / 2, y: (p.y + other.y) / 2 - 3,
          "text-anchor": "middle"
        });
        t.textContent = label;
        gLabels.appendChild(t);
      });
    }
  }

  /* ---------- 平移与缩放 ---------- */
  var view = { x: VIEW.x, y: VIEW.y, w: VIEW.w, h: VIEW.h };
  var baseView = { x: VIEW.x, y: VIEW.y, w: VIEW.w, h: VIEW.h };

  // 手机镜头：按当前要展示的节点集合取景（只平移缩放，不重排节点）
  function mobileViewIds() {
    if (egoSet) return Object.keys(egoSet);
    if (activeFilter === "ALL") {
      if (!expandedAll) return [currentDiseaseId].concat(Object.keys(CORE_IDS));
      return DATA.nodes.filter(function (n) { return n.type !== "Reference" && n.type !== "Category"; }).map(function (n) { return n.id; });
    }
    return DATA.nodes.filter(function (n) {
      return n.type === "Disease" || typeInFilter(n.type, activeFilter);
    }).map(function (n) { return n.id; });
  }
  function setMobileView() {
    var coreMode = activeFilter === "ALL" && !expandedAll && !egoSet;
    // CAP 核心视图有 9 个大类，减少取景留白，避免整张图被缩小。
    var capCore = coreMode && currentDiseaseId === "D_CAP";
    fitNodes(mobileViewIds(), coreMode ? 420 : 460, capCore ? 10 : 70, capCore ? 10 : 90);
  }
  function focusMobileFilter() { setMobileView(); }

  // 跨断点（旋转 / 窗口变化）时切换横版 / 竖版布局
  var lastLayoutMobile = layoutMobile;
  window.addEventListener("resize", function () {
    var m = window.innerWidth <= 800;
    if (m === lastLayoutMobile) return;
    lastLayoutMobile = m;
    layoutMobile = m;
    POS = m ? POS_TALL : POS_WIDE;
    snapshotHome();
    applyFilterLayout();
    if (m) setMobileView();
    else { view = { x: baseView.x, y: baseView.y, w: baseView.w, h: baseView.h }; applyView(); }
    var cur = diseaseById(currentDiseaseId);
    if (cur) updateHeader(cur);
  });

  function applyView() {
    svg.setAttribute("viewBox", view.x + " " + view.y + " " + view.w + " " + view.h);
    document.getElementById("zoomLabel").textContent = Math.round(baseView.w / view.w * 100) + "%";
  }
  function resetView() {
    view = { x: baseView.x, y: baseView.y, w: baseView.w, h: baseView.h };
    applyView();
  }

  function zoomAt(factor, cx, cy) {
    var nw = Math.max(320, Math.min(baseView.w * 2.2, view.w / factor));
    var nh = nw * baseView.h / baseView.w;
    var rx = (cx - view.x) / view.w, ry = (cy - view.y) / view.h;
    view.x = cx - rx * nw;
    view.y = cy - ry * nh;
    view.w = nw; view.h = nh;
    applyView();
  }

  svg.addEventListener("wheel", function (ev) {
    ev.preventDefault();
    var rect = svg.getBoundingClientRect();
    var cx = view.x + (ev.clientX - rect.left) / rect.width * view.w;
    var cy = view.y + (ev.clientY - rect.top) / rect.height * view.h;
    zoomAt(ev.deltaY < 0 ? 1.12 : 0.89, cx, cy);
  }, { passive: false });

  document.getElementById("zoomIn").addEventListener("click", function () {
    zoomAt(1.2, view.x + view.w / 2, view.y + view.h / 2);
  });
  document.getElementById("zoomOut").addEventListener("click", function () {
    zoomAt(0.83, view.x + view.w / 2, view.y + view.h / 2);
  });
  document.getElementById("zoomReset").addEventListener("click", function () {
    view = { x: baseView.x, y: baseView.y, w: baseView.w, h: baseView.h };
    applyView();
  });

  var panning = null;
  var pointers = {};
  var pinch = null;

  function pinchMid() {
    var ids = Object.keys(pointers);
    if (ids.length < 2) return null;
    var a = pointers[ids[0]], b = pointers[ids[1]];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) };
  }

  svg.addEventListener("pointerdown", function (ev) {
    pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
    if (Object.keys(pointers).length >= 2) {
      var md = pinchMid();
      if (md) {
        var r = svg.getBoundingClientRect();
        pinch = {
          d: Math.max(1, md.d),
          view: { x: view.x, y: view.y, w: view.w, h: view.h },
          pt: {
            x: view.x + (md.x - r.left) / r.width * view.w,
            y: view.y + (md.y - r.top) / r.height * view.h
          }
        };
        dragging = null;
        panning = null;
        svg.classList.remove("dragging");
      }
      return;
    }
    var nodeG = ev.target.closest && ev.target.closest(".node");
    if (nodeG) {
      startNodeDrag(ev, nodeG);
      return;
    }
    panning = { x: ev.clientX, y: ev.clientY, vx: view.x, vy: view.y };
    svg.classList.add("dragging");
    svg.setPointerCapture(ev.pointerId);
  });

  svg.addEventListener("pointermove", function (ev) {
    if (pointers[ev.pointerId]) {
      pointers[ev.pointerId].x = ev.clientX;
      pointers[ev.pointerId].y = ev.clientY;
    }
    // 双指捏合：缩放 + 平移（锚住起始中点下的内容）
    if (pinch && Object.keys(pointers).length >= 2) {
      var md2 = pinchMid();
      if (md2) {
        var scale = md2.d / pinch.d;
        var nw = Math.max(320, Math.min(baseView.w * 2.2, pinch.view.w / scale));
        var nh = nw * baseView.h / baseView.w;
        var rr = svg.getBoundingClientRect();
        var fx = (md2.x - rr.left) / rr.width;
        var fy = (md2.y - rr.top) / rr.height;
        view = { x: pinch.pt.x - fx * nw, y: pinch.pt.y - fy * nh, w: nw, h: nh };
        applyView();
      }
      return;
    }
    if (dragging) {
      var rect = svg.getBoundingClientRect();
      var dx = (ev.clientX - dragging.cx) / rect.width * view.w;
      var dy = (ev.clientY - dragging.cy) / rect.height * view.h;
      var p = POS[dragging.id];
      p.x = dragging.nx + dx;
      p.y = dragging.ny + dy;
      dragging.moved = Math.max(dragging.moved, Math.abs(ev.clientX - dragging.cx) + Math.abs(ev.clientY - dragging.cy));
      dragging.g.setAttribute("transform", "translate(" + p.x + "," + p.y + ")");
      refreshEdges();
      return;
    }
    if (!panning) return;
    var r2 = svg.getBoundingClientRect();
    view.x = panning.vx - (ev.clientX - panning.x) / r2.width * view.w;
    view.y = panning.vy - (ev.clientY - panning.y) / r2.height * view.h;
    applyView();
  });

  function endPointer(ev) {
    delete pointers[ev.pointerId];
    if (Object.keys(pointers).length < 2) pinch = null;
    if (dragging) {
      var moved = dragging.moved, id = dragging.id;
      dragging = null;
      if (moved < 5) {
        pointerOpenedSheet = true;
        selectNode(id);
        pointerOpenedSheet = false;
      } else {
        suppressNodeClick = true;   // 拖完节点后吞掉浏览器补发的那次 click
        setTimeout(function () { suppressNodeClick = false; }, 400);
      }
      return;
    }
    panning = null;
    svg.classList.remove("dragging");
  }
  svg.addEventListener("pointerup", endPointer);
  svg.addEventListener("pointercancel", endPointer);

  var dragging = null;
  var suppressNodeClick = false;
  function startNodeDrag(ev, g) {
    var id = g.getAttribute("data-id");
    dragging = { id: id, g: g, cx: ev.clientX, cy: ev.clientY, nx: POS[id].x, ny: POS[id].y, moved: 0 };
    svg.setPointerCapture(ev.pointerId);
    ev.stopPropagation();
  }

  function refreshEdges() {
    Array.prototype.forEach.call(gEdges.children, function (p) {
      var e = { source: p.getAttribute("data-source"), target: p.getAttribute("data-target"), type: p.getAttribute("data-type") };
      p.setAttribute("d", edgePath(e));
    });
  }

  /* ---------- 右栏详情 ---------- */
  var inspector = document.getElementById("inspector");
  var currentTab = "points";

  function relationsOf(id) {
    return (edgesByNode[id] || []).map(function (e) {
      var outbound = e.source === id;
      var otherId = outbound ? e.target : e.source;
      return { e: e, outbound: outbound, otherId: otherId, other: nodeById[otherId] };
    }).filter(function (r) { return r.other; });
  }

  function categoryChildIds(id) {
    var out = [];
    (edgesByNode[id] || []).forEach(function (e) {
      if (e.type === "CATEGORY_ITEM" && e.source === id && nodeById[e.target]) out.push(e.target);
    });
    return out;
  }

  function countByType(id, types) {
    var n = 0;
    (edgesByNode[id] || []).forEach(function (e) {
      if (types.indexOf(e.type) === -1) return;
      if (e.source === id || e.target === id) n++;
    });
    return n;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderInspector() {
    var n = nodeById[selectedId];
    if (!n) {
      if (panoramaMode) panoramaIntro();
      return;
    }
    var t = typeByKey[n.type] || { label: n.type, color: "#888" };
    var rels = relationsOf(selectedId);
    var careCount = countByType(selectedId, ["NURSED_BY", "ASSESSED_BY"]);
    var evidenceCount = evidenceSourceCount(n);
    var resourceCount = (n.resources || []).length;
    var details = n.details || [];
    var isRef = n.type === "Reference";
    var isCategory = n.type === "Category";
    var categoryKids = isCategory ? categoryChildIds(n.id) : [];
    // 文献节点：统计「谁引用了它」
    var citing = [];
    if (isRef) {
      DATA.nodes.forEach(function (x) {
        (x.details || []).forEach(function (d) {
          if (d.src === n.id) citing.push({ node: x, detail: d });
        });
      });
    }
    var citingNodeCount = {};
    citing.forEach(function (c) { citingNodeCount[c.node.id] = true; });
    var citingNodeTotal = Object.keys(citingNodeCount).length;

    var html = "";
    html += '<div class="inspector-top">';
    html += '<span class="node-type" style="background:' + hexA(t.color, .12) + ';color:' + t.color + '"><i style="background:' + t.color + '"></i>' + esc(t.label) + '节点</span>';
    html += '<button class="icon-btn" id="inspectorClose" title="关闭">×</button>';
    html += '</div>';
    if (sheetMobile()) html += '<div class="sheet-scroll-hint">上下滑动查看完整内容</div>';
    html += '<div class="crumb">知识图谱 / ' + esc(t.label) + ' / <b>' + esc(n.name) + '</b></div>';
    html += '<h2>' + esc(n.name) + '</h2>';
    if (n.aliases && n.aliases.length) {
      html += '<div class="latin">' + n.aliases.map(esc).join(" · ") + '</div>';
    }
    html += '<div class="tag-row"><span class="tag hot">当前选中</span><span class="tag">' + esc(t.label) + '</span>';
    if (isCategory) html += '<span class="tag">导航节点</span>';
    else if (n.goto) html += '<span class="tag">病种枢纽</span>';
    else if (n.type === "SharedConcept") html += '<span class="tag">跨病种共同点</span>';
    else if (n.type !== "Reference") html += '<span class="tag">样例数据</span>';
    html += '</div>';

    html += '<div class="stats">';
    if (isCategory) {
      var categoryRefs = {};
      categoryKids.forEach(function (kid) {
        (nodeById[kid].details || []).forEach(function (d) { categoryRefs[d.src] = true; });
      });
      if (categoryKids.length) {
        html += '<div class="stat"><strong>' + categoryKids.length + '</strong><span>包含节点</span></div>';
        html += '<div class="stat"><strong>' + Object.keys(categoryRefs).length + '</strong><span>关联文献</span></div>';
        html += '<div class="stat"><strong>0</strong><span>挂载资源</span></div>';
      } else {
        html += '<div class="stat"><strong>' + (n.attrs || []).length + '</strong><span>内容要点</span></div>';
        html += '<div class="stat"><strong>1</strong><span>所属疾病</span></div>';
        html += '<div class="stat"><strong>0</strong><span>挂载资源</span></div>';
      }
    } else if (isRef) {
      html += '<div class="stat"><strong>' + citingNodeTotal + '</strong><span>引用节点</span></div>';
      html += '<div class="stat"><strong>' + citing.length + '</strong><span>引用要点</span></div>';
      html += '<div class="stat"><strong>0</strong><span>挂载资源</span></div>';
    } else {
      html += '<div class="stat"><strong>' + careCount + '</strong><span>关联护理</span></div>';
      html += '<div class="stat"><strong>' + evidenceCount + '</strong><span>文献出处</span></div>';
      html += '<div class="stat"><strong>' + resourceCount + '</strong><span>挂载资源</span></div>';
    }
    html += '</div>';

    if (isCategory && categoryKids.length) {
      html += '<button class="expand-near" id="expandNear">展开本大类 <span>' + categoryKids.length + ' 个</span></button>';
    } else if (n.goto) {
      html += '<button class="expand-near" id="gotoDisease">进入该病种图谱 <span>' + esc(n.name) + '</span></button>';
    } else if (sheetMobile() && !inspectorFromList && n.type !== "Reference") {
      var sameN = Object.keys(sameTypeIds(selectedId)).length;
      var btnLabel = n.type === "Disease" ? "展开全部节点" : "展开同类节点";
      html += '<button class="expand-near" id="expandNear">' + btnLabel + ' <span>' + sameN + ' 个</span></button>';
    }

    html += '<div class="tabs">';
    html += '<button data-tab="overview" class="' + (currentTab === "overview" ? "active" : "") + '">概览</button>';
    html += '<button data-tab="points" class="' + (currentTab === "points" ? "active" : "") + '">要点</button>';
    html += '<button data-tab="relations" class="' + (currentTab === "relations" ? "active" : "") + '">关联</button>';
    html += '<button data-tab="resources" class="' + (currentTab === "resources" ? "active" : "") + '">资源</button>';
    html += '</div>';

    if (currentTab === "overview") {
      html += '<p class="summary">' + esc(n.summary) + '</p>';
      html += renderQuickRead(n);
      if (n.attrs && n.attrs.length) {
        html += '<div class="attrs">';
        n.attrs.forEach(function (a) {
          html += '<div class="attr"><span class="k">' + esc(a.k) + '</span><span class="v">' + esc(a.v) + '</span></div>';
        });
        html += '</div>';
      }
      html += renderEvidenceBlock(n);
    } else if (currentTab === "points") {
      html += '<p class="summary">' + esc(n.summary) + '</p>';
      if (isRef && citing.length) {
        html += '<div class="block"><div class="block-title">被引用的要点 <span>' + citing.length + ' 条 · 含逐字原文</span></div><div class="point-list">';
        citing.forEach(function (c, i) {
          html += '<div class="point' + (i < 2 ? ' open' : '') + '" data-point="' + i + '">';
          html += '<div class="point-head"><span class="idx">' + (i + 1) + '</span>' + esc(c.node.name) + ' · ' + esc(c.detail.k) + '<span class="arrow">›</span></div>';
          html += '<div class="point-body"><div class="quote"><span class="q-label">逐字原文</span>' + esc(c.detail.quote) + '<span class="q-src">节点：<b data-ref="' + c.node.id + '">' + esc(c.node.name) + '</b></span></div></div></div>';
        });
        html += '</div></div>';
      } else if (!details.length) {
        html += '<p class="void-note" style="margin-top:10px">该节点暂无要点。</p>';
      } else {
        html += '<div class="block"><div class="block-title">知识要点 <span>' + details.length + ' 条 · 含逐字原文</span></div><div class="point-list">';
        details.forEach(function (d, i) {
          var srcNode = nodeById[d.src];
          html += '<div class="point' + (i < 2 ? ' open' : '') + '" data-point="' + i + '">';
          html += '<div class="point-head"><span class="idx">' + (i + 1) + '</span>' + esc(d.k) + '<span class="arrow">›</span></div>';
          html += '<div class="point-body"><p>' + esc(d.v) + '</p>';
          html += '<div class="quote"><span class="q-label">逐字原文</span>' + esc(d.quote);
          if (srcNode) {
            html += '<span class="q-src">出处：<b data-ref="' + d.src + '">' + esc(srcNode.name) + '</b></span>';
          }
          html += '</div></div></div>';
        });
        html += '</div></div>';
      }
      html += renderEvidenceBlock(n);
    } else if (currentTab === "relations") {
      html += '<div class="block"><div class="block-title">关联关系 <span>' + rels.length + ' 条</span></div><div class="relation-list">';
      rels.forEach(function (r) {
        var rel = relByKey[r.e.type] ? relByKey[r.e.type].label : r.e.label;
        var arrow = r.outbound ? "→" : "←";
        html += '<div class="relation" data-goto="' + r.otherId + '"><span class="rel">' + esc(rel) + '</span><b>' + esc(r.other.name) + '</b><span class="arrow">' + arrow + '</span></div>';
      });
      html += '</div></div>';
    } else {
      if (n.resources && n.resources.length) {
        html += '<div class="block"><div class="block-title">挂载资源 <span>客户提供后上线</span></div><div class="media-grid">';
        n.resources.forEach(function (r) {
          html += '<div class="media"><div class="thumb ' + (r.type === "ppt" ? "ppt" : "") + '"><span class="play"></span></div>';
          html += '<div><strong>' + esc(r.title) + '</strong><span>' + (r.type === "ppt" ? "PPT" : "视频") + ' · ' + esc(r.note || "") + '</span></div>';
          html += '<span class="pending">待挂载</span></div>';
        });
        html += '</div></div>';
      } else {
        html += '<p class="void-note" style="margin-top:10px">该节点暂无挂载资源。首版预留 8–12 个资源位，优先挂在疾病与重点护理节点。</p>';
      }
      html += renderEvidenceBlock(n);
    }

    if (isCategory) html += '<div class="fine">导航节点 · 大类概述用于目录导航；具体知识要点见子节点，待逐条核对。</div>';
    else html += '<div class="fine">样例数据 · 医学内容需逐条审核；引文已回原页核对，来源以原名标注。</div>';

    inspector.innerHTML = html;

    // 事件
    var closeBtn = document.getElementById("inspectorClose");
    if (closeBtn) closeBtn.addEventListener("click", closeInspector);
    var expandNearBtn = document.getElementById("expandNear");
    if (expandNearBtn) expandNearBtn.addEventListener("click", function () { expandNear(selectedId); });
    var gotoBtn = document.getElementById("gotoDisease");
    if (gotoBtn) gotoBtn.addEventListener("click", function () {
      var target = nodeById[selectedId] && nodeById[selectedId].goto;
      if (target) loadDisease(target);
    });
    Array.prototype.forEach.call(inspector.querySelectorAll(".tabs button"), function (b) {
      b.addEventListener("click", function () {
        currentTab = b.getAttribute("data-tab");
        renderInspector();
        inspector.scrollTop = 0;
      });
    });
    Array.prototype.forEach.call(inspector.querySelectorAll(".point-head"), function (h) {
      h.addEventListener("click", function () {
        h.parentNode.classList.toggle("open");
      });
    });
    Array.prototype.forEach.call(inspector.querySelectorAll(".q-src b"), function (b) {
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var rid = b.getAttribute("data-ref");
        if (nodeById[rid] && nodeById[rid].type === "Reference") {
          openReferenceModal(rid);
        } else selectNode(rid, { fromList: inspectorFromList });
      });
    });
    Array.prototype.forEach.call(inspector.querySelectorAll(".relation"), function (r) {
      r.addEventListener("click", function () {
        selectNode(r.getAttribute("data-goto"), { fromList: inspectorFromList });
      });
    });
  }

  function evidenceSourceCount(n) {
    var srcs = {};
    (n.details || []).forEach(function (d) { if (d.src) srcs[d.src] = true; });
    var detailCount = Object.keys(srcs).length;
    return detailCount || (n.evidence || []).length;
  }
  function primaryEvidence(n) {
    var srcId = null;
    (n.details || []).some(function (d) { if (d.src) { srcId = d.src; return true; } return false; });
    var ref = srcId && nodeById[srcId];
    if (ref && ref.evidence && ref.evidence.length) return ref.evidence[0];
    return (n.evidence && n.evidence.length) ? n.evidence[0] : null;
  }
  function renderQuickRead(n) {
    var ds = (n.details || []).slice(0, 3);
    if (!ds.length) return "";
    var html = '<div class="quick-read"><div class="block-title">快速阅读 <span>' + ds.length + ' 条</span></div><ul>';
    ds.forEach(function (d) {
      html += '<li><b>' + esc(d.k) + '</b> ' + esc(d.v) + '</li>';
    });
    html += '</ul></div>';
    return html;
  }
  function renderEvidenceBlock(n) {
    var e = primaryEvidence(n);
    if (!e) return "";
    return '<div class="evidence"><div class="k">Primary Evidence</div><strong>' + esc(e.title) + '</strong><span>' + esc(e.journal || "") + (e.year ? " · " + e.year : "") + (e.type ? " · " + esc(e.type) : "") + '</span></div>';
  }

  function hexA(hex, a) {
    var m = hex.replace("#", "");
    if (m.length === 3) m = m.split("").map(function (c) { return c + c; }).join("");
    var r = parseInt(m.slice(0, 2), 16), g = parseInt(m.slice(2, 4), 16), b = parseInt(m.slice(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + a + ")";
  }

  /* ---------- 移动端底部抽屉（详情 / 学习路径 / 指南库） ---------- */
  var sheetKind = null;
  var sheetStack = [];   // 抽屉栈：后开的在上层，关闭时逐层退回
  var sheetOpenedAt = 0; // 本次打开时间，用来吞掉触摸后浏览器补发的幽灵 click
  var pointerOpenedSheet = false; // 本次抽屉是否由触摸 pointerup 打开（才需要防幽灵 click）
  function sheetMobile() { return window.innerWidth <= 800; }

  /* 抽屉打开期间锁住背景页滚动：否则用户滑动遮罩时背景会跟着走，
     关闭后系统恢复历史滚动位置，看起来像“页面自己跳回原位”。 */
  var bodyLocked = false, bodyLockY = 0;
  function lockBodyScroll() {
    if (bodyLocked) return;
    bodyLocked = true;
    bodyLockY = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = (-bodyLockY) + "px";
    document.body.classList.add("sheet-lock");
  }
  function unlockBodyScroll() {
    if (!bodyLocked) return;
    bodyLocked = false;
    document.body.classList.remove("sheet-lock");
    document.body.style.top = "";
    window.scrollTo(0, bodyLockY);
  }

  function stackZ() { return 60 + sheetStack.length * 4; }
  function pushSheet(kind) {
    sheetStack.push(kind);
    sheetKind = kind;
    try {
      history.pushState({ kgSheet: kind }, "");
    } catch (e) { /* file:// 或隐私模式忽略 */ }
    lockBodyScroll();
  }
  function closeTopSheet() {
    var kind = sheetStack.pop();
    if (kind === "inspector") hideInspectorSheet();
    else if (kind === "modal") hideModalSheet();
    // 等收起动画结束后再核对栈：清掉不可见的残留层，并在真正清空时解锁背景。
    setTimeout(pruneSheetStack, 320);
  }
  function pruneSheetStack() {
    while (sheetStack.length) {
      var top = sheetStack[sheetStack.length - 1];
      var alive = top === "inspector" ? (inspectorSheet && inspectorSheet.isOpen())
        : (modalSheet && modalSheet.isOpen());
      if (alive) break;
      sheetStack.pop();
    }
    sheetKind = sheetStack.length ? sheetStack[sheetStack.length - 1] : null;
    if (!sheetStack.length) unlockBodyScroll();
  }
  function closeSheetFromUI() {
    if (history.state && history.state.kgSheet) { history.back(); return; }
    closeTopSheet();
  }

  /* 通用底部抽屉：初始露出约半屏（可视高 54vh），上拉展开到 90vh，
     下拉超过半屏即关闭；点遮罩/系统返回也关闭。
     可视高度直接写在 height 上（不用 translateY），否则滚动盒比屏幕露出的部分高，
     内容底部会被推到屏幕外、滚到底也看不到。 */
  function makeSheet(el, mask, opts) {
    var st = { peek: 0, offset: 0, dragging: false, sy: 0, so: 0, st0: 0 };
    function vh() { return window.innerHeight; }
    function apply(o) {
      st.offset = o;
      var full = Math.round(vh() * 0.9);
      el.style.height = Math.max(0, full - o) + "px";
    }
    function open() {
      st.peek = Math.round(vh() * 0.36);
      sheetOpenedAt = pointerOpenedSheet ? Date.now() : 0;
      el.classList.add("mobile-open");
      if (mask) mask.classList.add("show");
      el.style.transition = "none";
      apply(vh());
      void el.offsetHeight;
      requestAnimationFrame(function () {
        el.style.transition = "height .3s cubic-bezier(.22,.61,.36,1)";
        apply(st.peek);
      });
    }
    function close() {
      if (!el.classList.contains("mobile-open")) return;
      el.style.transition = "height .28s cubic-bezier(.22,.61,.36,1)";
      apply(vh());
      if (mask) mask.classList.remove("show");
      setTimeout(function () {
        el.classList.remove("mobile-open");
        el.style.height = "";
        el.style.transition = "";
        if (mask && mask.id === "modalMask") mask.classList.remove("open");
      }, 300);
    }
    function end() {
      if (!st.dragging) return;
      st.dragging = false;
      el.style.transition = "transform .25s cubic-bezier(.22,.61,.36,1)";
      if (st.offset > vh() * 0.5) {
        if (opts && opts.onRequestClose) opts.onRequestClose();
        else close();
        return;
      }
      if (st.offset < st.peek * 0.5) { apply(0); return; }
      apply(st.peek);
    }
    function start(y, scrollTop, target) {
      st.pending = true;
      st.dragging = false;
      st.sy = y;
      st.so = st.offset;
      st.st0 = scrollTop;
      st.header = !!(target && target.closest && target.closest(".inspector-top,.modal-head"));
      st.block = !!(target && target.closest && target.closest(
        "button,a,.tabs,.path-node,.point-head,.q-src,.relation,.ref-item,.ref-tab,[data-goto],[data-close]"));
    }
    // 触摸：上滑/下滑只在「头部」或「内容已在顶部且下拉」时接管；
    // 其余情况让内容正常滚动。移动超过 8px 才判定为拖动，避免误伤点击。
    el.addEventListener("touchstart", function (ev) {
      if (ev.touches.length !== 1) return;
      start(ev.touches[0].clientY, el.scrollTop, ev.target);
    }, { passive: true });
    el.addEventListener("touchmove", function (ev) {
      if (!st.pending) return;
      var dy = ev.touches[0].clientY - st.sy;
      if (!st.dragging) {
        if (st.block) { st.pending = false; return; }
        if (st.header || (st.st0 <= 0 && el.scrollTop <= 0 && dy > 0)) {
          if (Math.abs(dy) < 10) return;
          st.dragging = true;
          el.style.transition = "none";
        } else {
          st.pending = false;   // 交给内容滚动
          return;
        }
      }
      ev.preventDefault();
      apply(Math.max(0, Math.min(vh(), st.so + dy)));
    }, { passive: false });
    el.addEventListener("touchend", function () { if (st.dragging) end(); st.pending = false; });
    el.addEventListener("touchcancel", function () { if (st.dragging) end(); st.pending = false; });
    // 鼠标（桌面调试）
    el.addEventListener("pointerdown", function (ev) {
      if (ev.pointerType !== "mouse") return;
      start(ev.clientY, el.scrollTop, ev.target);
    });
    el.addEventListener("pointermove", function (ev) {
      if (ev.pointerType !== "mouse" || !st.pending) return;
      var dy = ev.clientY - st.sy;
      if (!st.dragging) {
        if (st.block) { st.pending = false; return; }
        if (st.header || (st.st0 <= 0 && el.scrollTop <= 0 && dy > 0)) {
          if (Math.abs(dy) < 10) return;
          st.dragging = true;
          el.style.transition = "none";
          try { el.setPointerCapture(ev.pointerId); } catch (e) {}
        } else { st.pending = false; return; }
      }
      ev.preventDefault();
      apply(Math.max(0, Math.min(vh(), st.so + dy)));
    });
    el.addEventListener("pointerup", function (ev) {
      if (ev.pointerType === "mouse" && st.dragging) end();
      st.pending = false;
    });
    return { open: open, close: close, isOpen: function () { return el.classList.contains("mobile-open"); } };
  }

  var inspectorSheet = null, modalSheet = null;
  function getInspectorSheet() {
    if (!inspectorSheet) inspectorSheet = makeSheet(inspector, document.getElementById("sheetMask"), { onRequestClose: closeSheetFromUI });
    return inspectorSheet;
  }
  function getModalSheet() {
    if (!modalSheet) modalSheet = makeSheet(modalBody, modalMask, { onRequestClose: closeSheetFromUI });
    return modalSheet;
  }
  var sheetMaskEl = document.getElementById("sheetMask");
  if (sheetMaskEl) {
    sheetMaskEl.addEventListener("click", function () {
      if (history.state && history.state.kgSheet) history.back();
      else closeTopSheet();
    });
  }
  // 触摸点开节点：pointerup 先开了抽屉，浏览器随后又会补一个 click，
  // 这时手指下方已经是遮罩/抽屉本身，会把刚打开的抽屉立刻关掉或误点内容。
  // 开抽屉后的极短时间内吞掉落在遮罩和抽屉上的 click。
  document.addEventListener("click", function (ev) {
    if (Date.now() - sheetOpenedAt > 450) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest(".sheet-mask,.modal-mask,.modal,.inspector.mobile-open")) {
      ev.preventDefault();
      ev.stopPropagation();
    }
  }, true);

  function hideInspectorSheet() { if (inspectorSheet) inspectorSheet.close(); }
  function hideModalSheet() { if (modalSheet) modalSheet.close(); }
  function hideSheets() { hideInspectorSheet(); hideModalSheet(); }
  window.addEventListener("popstate", function () {
    closeTopSheet();
  });

  function openInspectorSheet() {
    if (inspectorSheet && inspectorSheet.isOpen()) return;   // 已在详情里换节点
    pushSheet("inspector");
    inspector.style.zIndex = stackZ();
    var mask = document.getElementById("sheetMask");
    if (mask) mask.style.zIndex = stackZ() - 1;
    getInspectorSheet().open();
  }

  function sameTypeIds(id) {
    var n = nodeById[id];
    var set = {}; set[id] = true;
    if (!n) return set;
    if (n.type === "Disease") {
      DATA.nodes.forEach(function (x) { if (x.type !== "Reference" && x.type !== "Category") set[x.id] = true; });
      return set;
    }
    DATA.nodes.forEach(function (x) { if (x.type === n.type) set[x.id] = true; });
    set[currentDiseaseId] = true;
    return set;
  }

  function expandNear(id) {
    var n = nodeById[id];
    if (n && n.type === "Category") {
      egoSet = {};
      egoSet[id] = true;
      egoSet[currentDiseaseId] = true;
      categoryChildIds(id).forEach(function (kid) { egoSet[kid] = true; });
      egoLabel = n.name;
    } else {
      egoSet = sameTypeIds(id);
      egoLabel = n && n.type === "Disease" ? "全部节点" : ((typeByKey[n.type] && typeByKey[n.type].label) || "同类");
    }
    selectedId = id;
    activeFilter = "ALL";
    expandedAll = false;
    updateGraphSelection();
    if (n && n.type === "Category") {
      // 大类展开只显示少量子节点，限制镜头缩放，避免卡片突然被放得很大。
      fitNodes(Object.keys(egoSet), layoutMobile ? 560 : baseView.w);
    } else if (layoutMobile) {
      setMobileView();
    } else {
      fitNodes(Object.keys(egoSet), 420);
    }
    updateCatLabel();
    if (sheetMobile()) closeSheetFromUI();
  }

  var inspectorFromList = false;   // 从移动端列表打开：详情里不出现「展开同类节点」
  function selectNode(id, opts) {
    if (!nodeById[id]) return;
    inspectorFromList = !!(opts && opts.fromList);
    // 文献节点不在图里选中：在弹层里查看（避免文献挤进主图）
    if (nodeById[id].type === "Reference" && activeFilter !== "REF") {
      openReferenceModal(id);
      return;
    }
    // 选中的节点不在当前筛选类目里 ⇒ 回到「全部」，保证它可见
    if (activeFilter !== "ALL" && !typeInFilter(nodeById[id].type, activeFilter)) {
      activeFilter = "ALL";
      renderFilters();
      applyFilterLayout();
    }
    selectedId = id;
    currentTab = (nodeById[id].details && nodeById[id].details.length) ? "points" : "overview";
    updateGraphSelection();
    renderInspector();
    inspector.scrollTop = 0;
    highlightSidebar();
    // 手机：从底部弹出详情抽屉（系统返回键可关闭）；平板窄屏沿用浮层
    if (sheetMobile()) openInspectorSheet();
    else if (window.innerWidth <= 1080) inspector.classList.add("mobile-open");
  }

  // 切换筛选时，若当前选中节点被筛掉，自动选中该类的第一个节点
  function ensureSelectionInFilter() {
    if (activeFilter === "ALL") return;
    var cur = nodeById[selectedId];
    if (cur && typeInFilter(cur.type, activeFilter)) return;
    var pool = DATA.nodes.filter(function (n) { return typeInFilter(n.type, activeFilter); });
    if (!pool.length) return;
    var first = pool[0];
    selectedId = first.id;
    currentTab = (first.details || []).length ? "points" : "overview";
    renderInspector();
  }

  function closeInspector() {
    if (sheetMobile()) { closeSheetFromUI(); return; }
    inspector.classList.remove("mobile-open");
    if (window.innerWidth <= 1080) return;
    selectNode(currentDiseaseId);
  }

  /* ---------- 侧栏 / 筛选 ---------- */
  var FILTERS = [
    { key: "ALL", label: "全部", types: null },
    { key: "DISEASE", label: "疾病", types: ["Disease"] },
    { key: "PATHOGEN", label: "病原/病因", types: ["Pathogen", "Cause"] },
    { key: "SYMPTOM", label: "症状体征", types: ["SymptomSign"] },
    { key: "EXAM", label: "检查", types: ["Exam"] },
    { key: "NURSING", label: "护理", types: ["NursingAssessment", "NursingMeasure"] },
    { key: "TREAT", label: "治疗与药物", types: ["Treatment", "Drug"] },
    { key: "COMP", label: "并发症", types: ["Complication"] },
    { key: "PREV", label: "预防", types: ["Prevention"] },
    { key: "REF", label: "文献", types: ["Reference"] }
  ];

  function typeInFilter(type, filterKey) {
    var f = FILTERS.filter(function (x) { return x.key === filterKey; })[0];
    if (!f || !f.types) return true;
    return f.types.indexOf(type) !== -1;
  }

  function renderFilters() {
    var box = document.getElementById("filters");
    var html = "";
    FILTERS.forEach(function (f) {
      var count = f.types
        ? DATA.nodes.filter(function (n) { return f.types.indexOf(n.type) !== -1; }).length
        : DATA.nodes.filter(function (n) { return n.type !== "Reference" && n.type !== "Category"; }).length;
      html += '<button class="filter' + (activeFilter === f.key ? " active" : "") + '" data-filter="' + f.key + '">' + f.label + ' <b class="n">' + count + '</b></button>';
    });
    box.innerHTML = html;
    Array.prototype.forEach.call(box.querySelectorAll(".filter"), function (b) {
      b.addEventListener("click", function () {
        activeFilter = b.getAttribute("data-filter");
        ensureSelectionInFilter();
        renderFilters();
        updateGraphSelection();
        applyFilterLayout();
        highlightSidebar();
      });
    });
    updateCatLabel();
    renderCatPop();
    updateMobileAllButton();
  }

  /* ---------- 手机底部：分类弹层 ---------- */
  function applyFilterKey(key) {
    activeFilter = key;
    egoSet = null; egoLabel = null;
    ensureSelectionInFilter();
    renderFilters();
    updateGraphSelection();
    applyFilterLayout();
    highlightSidebar();
    if (window.innerWidth <= 800) focusMobileFilter();
  }
  function updateCatLabel() {
    var el = document.getElementById("catCurrent");
    if (!el) return;
    if (egoSet) { el.textContent = egoLabel || "同类"; return; }
    if (activeFilter === "ALL") { el.textContent = expandedAll ? "全部节点" : "核心节点"; return; }
    var f = FILTERS.filter(function (x) { return x.key === activeFilter; })[0];
    el.textContent = f ? f.label : "核心节点";
  }
  function setExpandedAll(v) {
    expandedAll = !!v;
    egoSet = null; egoLabel = null;
    if (activeFilter === "ALL") selectedId = currentDiseaseId;
    updateGraphSelection();
    applyFilterLayout();
    if (window.innerWidth <= 800) focusMobileFilter();
    updateCatLabel();
    renderCatPop();
    updateMobileAllButton();
  }
  function renderCatPop() {
    var pop = document.getElementById("catPop");
    if (!pop) return;
    var coreN = 1 + Object.keys(CORE_IDS).length;
    var allN = DATA.nodes.filter(function (n) { return n.type !== "Reference" && n.type !== "Category"; }).length;
    var coreActive = activeFilter === "ALL" && !expandedAll && !egoSet;
    var allActive = activeFilter === "ALL" && expandedAll && !egoSet;
    var html = "";
    html += '<button data-mode="core" class="' + (coreActive ? "active" : "") + '">核心节点<span>' + coreN + '</span></button>';
    html += '<button data-mode="all" class="' + (allActive ? "active" : "") + '">全部节点<span>' + allN + '</span></button>';
    FILTERS.slice(1).filter(function (f) { return f.key !== "DISEASE"; }).forEach(function (f) {
      var count = f.types
        ? DATA.nodes.filter(function (n) { return f.types.indexOf(n.type) !== -1; }).length
        : DATA.nodes.filter(function (n) { return n.type !== "Reference" && n.type !== "Category"; }).length;
      html += '<button data-filter="' + f.key + '" class="' + (activeFilter === f.key && !egoSet ? "active" : "") + '">' + f.label + '<span>' + count + '</span></button>';
    });
    pop.innerHTML = html;
    Array.prototype.forEach.call(pop.querySelectorAll("button"), function (b) {
      b.addEventListener("click", function () {
        var mode = b.getAttribute("data-mode");
        if (mode === "core") {
          activeFilter = "ALL"; egoSet = null; setExpandedAll(false);
        } else if (mode === "all") {
          activeFilter = "ALL"; egoSet = null; setExpandedAll(true);
        } else {
          applyFilterKey(b.getAttribute("data-filter"));
        }
        pop.classList.remove("open");
      });
    });
  }
  function closeCatPop() {
    var pop = document.getElementById("catPop");
    if (pop) pop.classList.remove("open");
  }
  var catToggle = document.getElementById("catToggle");
  if (catToggle) {
    catToggle.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var pop = document.getElementById("catPop");
      renderCatPop();
      pop.classList.toggle("open");
    });
    document.addEventListener("click", function (ev) {
      if (!ev.target.closest("#catPop") && !ev.target.closest("#catToggle")) closeCatPop();
    });
  }

  var mobileAllBtn = document.getElementById("mobileAllNodes");
  if (mobileAllBtn) {
    mobileAllBtn.addEventListener("click", function () {
      var next = !(activeFilter === "ALL" && expandedAll && !egoSet);
      activeFilter = "ALL";
      egoSet = null; egoLabel = null;
      setExpandedAll(next);
      renderFilters();
      updateViewAllButton();
      updateMobileAllButton();
      highlightSidebar();
    });
  }

  function renderSidebar() {
    var box = document.getElementById("sideItems");
    var groups = [
      { key: "PATHOGEN", label: "病原 / 病因", dot: "#9b7bb8", types: ["Pathogen", "Cause"] },
      { key: "SYMPTOM", label: "症状体征", dot: "#c98a4b", types: ["SymptomSign"] },
      { key: "EXAM", label: "检查", dot: "#517f9f", types: ["Exam"] },
      { key: "NURSING", label: "护理（评估+措施）", dot: "#247a6b", types: ["NursingAssessment", "NursingMeasure"] },
      { key: "TREAT", label: "治疗与药物", dot: "#c69636", types: ["Treatment", "Drug"] },
      { key: "COMP", label: "并发症", dot: "#b06a6a", types: ["Complication"] },
      { key: "PREV", label: "预防", dot: "#7a9a5a", types: ["Prevention"] },
      { key: "REF", label: "指南与证据", dot: "#54758a", types: ["Reference"] }
    ];
    var html = "";
    groups.forEach(function (g) {
      var count = DATA.nodes.filter(function (n) { return g.types.indexOf(n.type) !== -1; }).length;
      html += '<button class="side-item" data-filter="' + g.key + '"><i class="dot" style="background:' + g.dot + '"></i>' + g.label + '<b class="count">' + count + '</b></button>';
    });
    box.innerHTML = html;
    Array.prototype.forEach.call(box.querySelectorAll(".side-item"), function (b) {
      b.addEventListener("click", function () {
        activeFilter = b.getAttribute("data-filter");
        ensureSelectionInFilter();
        renderFilters();
        updateGraphSelection();
        applyFilterLayout();
        highlightSidebar();
      });
    });
  }

  function highlightSidebar() {
    Array.prototype.forEach.call(document.querySelectorAll(".side-item"), function (b) {
      var key = b.getAttribute("data-filter") || b.getAttribute("data-pfilter");
      b.classList.toggle("active", key === activeFilter);
    });
  }

  /* ---------- 疾病切换 ---------- */
  function diseaseById(id) {
    for (var i = 0; i < RAW.diseases.length; i++) if (RAW.diseases[i].id === id) return RAW.diseases[i];
    return null;
  }
  function diseaseOfNode(id) {
    var raw = rawById[id];
    if (raw && raw.goto) return diseaseById(raw.goto);
    for (var i = 0; i < RAW.diseases.length; i++) {
      if (RAW.diseases[i].members.indexOf(id) !== -1) return RAW.diseases[i];
    }
    return null;
  }
  function contentCount(d) {
    return d.members.filter(function (m) {
      return rawById[m] && rawById[m].type !== "Reference" && rawById[m].type !== "Category";
    }).length;
  }
  function coreFor(d) {
    // 客户指定的大类优先：一份有序列表，映射为可直接渲染的 core 对象。
    if (d.coreList && d.coreList.length) {
      var listCore = {};
      d.coreList.forEach(function (id, i) {
        if (nodeById[id]) listCore["c" + i] = id;
      });
      if (Object.keys(listCore).length) return listCore;
    }
    var core = {};
    var src = d.core || {};
    Object.keys(src).forEach(function (k) {
      if (nodeById[src[k]]) core[k] = src[k];
    });
    ["Pathogen", "Cause", "SymptomSign", "Exam", "NursingAssessment", "NursingMeasure",
     "Treatment", "Drug", "Complication", "Prevention"].forEach(function (t) {
      if (core[t]) return;
      for (var i = 0; i < DATA.nodes.length; i++) {
        if (DATA.nodes[i].type === t) { core[t] = DATA.nodes[i].id; break; }
      }
    });
    return core;
  }
  function updateHeader(d) {
    var title = document.getElementById("diseaseTitle");
    var mobile = window.innerWidth <= 800;
    if (title) title.textContent = d.name + (!mobile && d.en ? " · " + d.en : "");
    var intro = document.getElementById("diseaseIntro");
    if (intro) intro.textContent = d.summary || "";
    var pick = document.getElementById("diseasePickName");
    if (pick) pick.textContent = d.name;
    document.title = "儿科呼吸循证图谱 · " + d.name;
  }
  function updateViewAllButton() {
    var b = document.getElementById("viewAllNodes");
    if (!b) return;
    b.textContent = expandedAll ? "核心节点" : "全部节点";
    b.classList.toggle("active", expandedAll);
  }

  function updateMobileAllButton() {
    var b = document.getElementById("mobileAllNodes");
    if (!b) return;
    var allView = activeFilter === "ALL" && expandedAll && !egoSet;
    b.textContent = allView ? "核心节点" : "全部节点";
    b.classList.toggle("active", allView);
  }

  function loadDisease(id) {
    var d = diseaseById(id) || diseaseById("D_CAP");
    if (!d) return;
    panoramaMode = false;
    currentDiseaseId = d.id;
    lastDiseaseId = d.id;
    document.body.classList.remove("pano");
    var members = {};
    d.members.forEach(function (m) { members[m] = true; });
    DATA = {
      meta: Object.assign({}, RAW.meta, { topicKey: d.id, topicName: d.name, subtitle: d.tagline }),
      nodeTypes: RAW.nodeTypes,
      relationTypes: RAW.relationTypes,
      nodes: RAW.nodes.filter(function (n) { return members[n.id]; }),
      edges: RAW.edges.filter(function (e) { return members[e.source] && members[e.target]; }),
      paths: d.path || []
    };
    rebuildIndices();
    selectedId = d.id;
    activeFilter = "ALL";
    expandedAll = false;
    updateViewAllButton();
    updateMobileAllButton();
    egoSet = null;
    egoLabel = null;
    currentTab = "overview";
    setCore(coreFor(d));
    rebuildLayout();
    updateHeader(d);
    document.querySelectorAll("button[data-nav]").forEach(function (x) {
      x.classList.toggle("active", x.getAttribute("data-nav") === "graph");
    });
    renderGraph();
    renderFilters();
    renderSidebar();
    renderDiseaseList();
    renderStats();
    renderMobile();
    ensureSelectionInFilter();
    updateGraphSelection();
    renderInspector();
    applyFilterLayout();
    highlightSidebar();
    if (layoutMobile) setMobileView();
    else { baseView = { x: VIEW.x, y: VIEW.y, w: VIEW.w, h: VIEW.h }; resetView(); }
  }
  function switchDisease(id) {
    if (!id || id === currentDiseaseId) return;
    loadDisease(id);
  }

  /* ---------- 全病谱图谱 ---------- */
  function updateHeaderPanorama() {
    var title = document.getElementById("diseaseTitle");
    if (title) title.textContent = "全病谱图谱 · 21 病种一张图";
    var intro = document.getElementById("diseaseIntro");
    if (intro) intro.textContent = "21 个病种按临床分组排在四周，中间是跨病种的共同点：共同病原、共同表现、共享的护理主线与并发症。点病种看它的特异点，点共同点看逐字引文。";
    var pick = document.getElementById("diseasePickName");
    if (pick) pick.textContent = "全病谱图谱";
    document.title = "儿科呼吸循证图谱 · 全病谱图谱";
  }

  function renderPanoramaFilters() {
    var box = document.getElementById("filters");
    var html = "";
    PAN_FILTERS.forEach(function (f) {
      var count;
      if (f.key === "ALL") count = DATA.nodes.length;
      else if (f.key === "SHARED") count = DATA.nodes.filter(function (n) { return n.type === "SharedConcept"; }).length;
      else {
        var g = (PAN.groups || []).filter(function (x) { return x.key === f.key; })[0];
        count = g ? g.diseases.length : 0;
      }
      html += '<button class="filter' + (activeFilter === f.key ? " active" : "") + '" data-filter="' + f.key + '">' + f.label + ' <b class="n">' + count + '</b></button>';
    });
    box.innerHTML = html;
    Array.prototype.forEach.call(box.querySelectorAll(".filter"), function (b) {
      b.addEventListener("click", function () {
        activeFilter = b.getAttribute("data-filter");
        updatePanoramaSelection();
        applyFilterLayout();
        highlightSidebar();
      });
    });
    updateCatLabel();
    renderCatPop();
  }

  function renderPanoramaSidebar() {
    var box = document.getElementById("sideItems");
    var sharedCount = DATA.nodes.filter(function (n) { return n.type === "SharedConcept"; }).length;
    var html = '<button class="side-item" data-pfilter="ALL"><i class="dot" style="background:#145c52"></i>全部病种与共同点<b class="count">' + DATA.nodes.length + '</b></button>';
    (PAN.groups || []).forEach(function (g) {
      html += '<button class="side-item" data-pfilter="' + g.key + '"><i class="dot" style="background:#3a6ea5"></i>' + g.label + '<b class="count">' + g.diseases.length + '</b></button>';
    });
    html += '<button class="side-item" data-pfilter="SHARED"><i class="dot" style="background:#3a6ea5"></i>共同点<b class="count">' + sharedCount + '</b></button>';
    box.innerHTML = html;
    Array.prototype.forEach.call(box.querySelectorAll(".side-item"), function (b) {
      b.addEventListener("click", function () {
        activeFilter = b.getAttribute("data-pfilter");
        updatePanoramaSelection();
        applyFilterLayout();
        highlightSidebar();
      });
    });
    highlightSidebar();
  }

  function panoramaIntro() {
    var hubs = DATA.nodes.filter(function (n) { return n.type === "Disease"; }).length;
    var shared = DATA.nodes.filter(function (n) { return n.type === "SharedConcept"; }).length;
    var srcs = {};
    DATA.nodes.forEach(function (n) {
      (n.details || []).forEach(function (d) { srcs[d.src] = true; });
    });
    var html = '<div class="inspector-top"><span class="node-type" style="background:#e4ecf6;color:#2b5480"><i style="background:#3a6ea5"></i>全病谱图谱</span></div>';
    html += '<div class="crumb">知识图谱 / 全病谱</div>';
    html += '<h2>21 个病种，一张图</h2>';
    html += '<div class="stats">';
    html += '<div class="stat"><strong>' + hubs + '</strong><span>病种</span></div>';
    html += '<div class="stat"><strong>' + shared + '</strong><span>共同点</span></div>';
    html += '<div class="stat"><strong>' + Object.keys(srcs).length + '</strong><span>文献来源</span></div>';
    html += '</div>';
    html += '<p class="summary">病种卡片上写的是<b>特异点</b>，中间蓝框是<b>共同点</b>——跨病种共享的病原、症状、护理主线、检查与并发症。点病种看它和谁共享，点共同点看逐字引文。</p>';
    html += '<div class="block"><div class="block-title">四个临床分组 <span>点开只看这一片</span></div><div class="relation-list">';
    (PAN.groups || []).forEach(function (g) {
      html += '<div class="relation" data-pgroup="' + g.key + '"><span class="rel">' + g.label + '</span><b>' + g.diseases.length + ' 个病种</b><span class="arrow">›</span></div>';
    });
    html += '</div></div>';
    html += '<div class="fine">共同点的引文均从已核实节点逐字复制；医学内容需逐条审核。</div>';
    inspector.innerHTML = html;
    Array.prototype.forEach.call(inspector.querySelectorAll("[data-pgroup]"), function (r) {
      r.addEventListener("click", function () {
        activeFilter = r.getAttribute("data-pgroup");
        updatePanoramaSelection();
        applyFilterLayout();
        renderPanoramaFilters();
        highlightSidebar();
      });
    });
  }

  function loadPanorama() {
    if (!PAN) return;
    panoramaMode = true;
    currentDiseaseId = null;
    DATA = {
      meta: Object.assign({}, RAW.meta, { topicKey: "panorama", topicName: "全病谱图谱", subtitle: "21 病种 · 共同点 · 关联" }),
      nodeTypes: RAW.nodeTypes,
      relationTypes: RAW.relationTypes,
      nodes: PAN.nodes,
      edges: PAN.edges,
      paths: []
    };
    rebuildIndices();
    selectedId = null;
    activeFilter = "ALL";
    expandedAll = true;
    egoSet = null; egoLabel = null;
    currentTab = "overview";
    setCore({});
    rebuildLayout();
    updateHeaderPanorama();
    document.querySelectorAll("button[data-nav]").forEach(function (x) {
      x.classList.toggle("active", x.getAttribute("data-nav") === "panorama");
    });
    renderGraph();
    renderPanoramaFilters();
    renderPanoramaSidebar();
    renderDiseaseList();
    renderStats();
    renderMobile();
    updatePanoramaSelection();
    renderInspector();
    applyFilterLayout();
    baseView = { x: view.x, y: view.y, w: view.w, h: view.h };
    applyView();
    document.body.classList.add("pano");
  }
  function renderDiseaseList() {
    var box = document.getElementById("diseaseItems");
    if (!box) return;
    var html = "";
    RAW.diseases.forEach(function (d) {
      html += '<button class="disease-item' + (d.id === currentDiseaseId ? " active" : "") +
        '" data-disease="' + d.id + '"><span>' + esc(d.name) + '</span><b>' + contentCount(d) + '</b></button>';
    });
    box.innerHTML = html;
    Array.prototype.forEach.call(box.querySelectorAll(".disease-item"), function (b) {
      b.addEventListener("click", function () { switchDisease(b.getAttribute("data-disease")); });
    });
  }
  function openDiseasePicker() {
    var html = '<div class="modal-head"><div><h3>疾病谱</h3><p>选择一个疾病，查看它的知识图谱、护理要点与学习路径。</p></div><button class="icon-btn" data-close="1">×</button></div>';
    html += '<div class="disease-grid">';
    RAW.diseases.forEach(function (d) {
      html += '<button class="disease-card' + (d.id === currentDiseaseId ? " active" : "") +
        '" data-disease="' + d.id + '"><strong>' + esc(d.name) + '</strong><span>' + esc(d.tagline || "") +
        '</span><small>' + contentCount(d) + ' 个知识节点</small></button>';
    });
    html += '</div>';
    showModal(html);
    Array.prototype.forEach.call(modalBody.querySelectorAll("[data-disease]"), function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-disease");
        if (sheetMobile()) closeSheetFromUI();
        else closeModal();
        switchDisease(id);
      });
    });
  }

  /* ---------- 搜索 ---------- */
  var searchInput = document.getElementById("searchInput");
  var searchDrop = document.getElementById("searchDrop");

  function searchNodes(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    var pool = RAW.nodes.concat(PAN ? PAN.nodes : []);
    return pool.filter(function (n) {
      if (n.type === "Reference") return false;
      var hay = (n.name + " " + (n.aliases || []).join(" ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 9);
  }

  function renderSearchDrop(q) {
    var list = searchNodes(q);
    if (!q.trim()) { searchDrop.classList.remove("open"); searchDrop.innerHTML = ""; return; }
    if (!list.length) {
      searchDrop.innerHTML = '<div class="search-empty">没有匹配的节点</div>';
      searchDrop.classList.add("open");
      return;
    }
    var html = "";
    list.forEach(function (n) {
      var t = typeByKey[n.type] || { color: "#888", label: n.type };
      var d = diseaseOfNode(n.id);
      var sub = (d ? d.name + " · " : "") + t.label;
      html += '<div class="search-item" data-id="' + n.id + '" data-disease="' + (d ? d.id : "") + '"><i style="background:' + t.color + '"></i>' + esc(n.name) + '<small>' + esc(sub) + '</small></div>';
    });
    searchDrop.innerHTML = html;
    searchDrop.classList.add("open");
    Array.prototype.forEach.call(searchDrop.querySelectorAll(".search-item"), function (it) {
      it.addEventListener("click", function () {
        var did = it.getAttribute("data-disease");
        var nid = it.getAttribute("data-id");
        var node = rawById[nid];
        if (node && node.goto) {
          // 全病谱里的病种枢纽：已在全景中就只选中，否则进入该病种图谱。
          if (panoramaMode) selectNode(nid);
          else loadDisease(node.goto);
        } else {
          if (did && did !== currentDiseaseId) loadDisease(did);
          if (node && node.type === "Reference") openReferenceModal(nid);
          else selectNode(nid);
        }
        searchDrop.classList.remove("open");
        searchInput.value = "";
      });
    });
  }

  if (window.innerWidth <= 800) searchInput.setAttribute("placeholder", "搜索节点");
  searchInput.addEventListener("input", function () { renderSearchDrop(searchInput.value); });
  searchInput.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") {
      var list = searchNodes(searchInput.value);
      if (list.length) {
        var d0 = diseaseOfNode(list[0].id);
        if (d0 && d0.id !== currentDiseaseId) loadDisease(d0.id);
        if (list[0].type === "Reference") openReferenceModal(list[0].id);
        else selectNode(list[0].id);
        searchDrop.classList.remove("open");
        searchInput.value = "";
      }
    } else if (ev.key === "Escape") {
      searchDrop.classList.remove("open");
    }
  });
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest(".search")) searchDrop.classList.remove("open");
  });
  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      searchInput.focus();
    }
  });

  /* ---------- 学习路径 / 指南库弹层 ---------- */
  var modalMask = document.getElementById("modalMask");
  var modalBody = document.getElementById("modalBody");

  function openPathModal() {
    var stageCount = DATA.paths.length;
    var html = '<div class="modal-head"><div><h3>学习路径</h3><p>共 ' + stageCount + ' 个阶段，只引用图内节点，不复制正文；点任意节点可直接跳到图谱中的对应位置。</p></div><button class="icon-btn" data-close="1">×</button></div>';
    html += '<div class="path-list">';
    DATA.paths.forEach(function (p) {
      html += '<div class="path-stage"><div class="stage">' + esc(p.stage) + '<small>' + esc(p.note) + '</small></div><div class="path-nodes">';
      p.nodes.forEach(function (id) {
        var n = nodeById[id];
        if (!n) return;
        var t = typeByKey[n.type] || { color: "#888" };
        html += '<span class="path-node" data-id="' + id + '"><i style="background:' + t.color + '"></i>' + esc(n.name) + '</span>';
      });
      html += '</div></div>';
    });
    html += '</div>';
    showModal(html);
    Array.prototype.forEach.call(modalBody.querySelectorAll(".path-node"), function (b) {
      b.addEventListener("click", function () {
        if (!sheetMobile()) closeModal();
        selectNode(b.getAttribute("data-id"));
      });
    });
  }

  function openReferenceModal(focusId) {
    var refs = DATA.nodes.filter(function (n) { return n.type === "Reference"; });
    var startId = (focusId && nodeById[focusId] && nodeById[focusId].type === "Reference") ? focusId : refs[0].id;
    var html = '<div class="modal-head"><div><h3>指南与证据库</h3><p>共 ' + refs.length + ' 个文献节点。左侧选一篇，右侧看它支撑了哪些节点、原文怎么说。</p></div><button class="icon-btn" data-close="1">×</button></div>';
    html += '<div class="ref-wrap"><div class="ref-side" id="refSide">';
    refs.forEach(function (n) {
      var ev = (n.evidence || [])[0] || {};
      html += '<button class="ref-tab' + (n.id === startId ? " active" : "") + '" data-ref="' + n.id + '"><span class="rt">' + esc(n.name) + '</span><small>' + esc(ev.journal || "") + (ev.year ? " · " + ev.year : "") + '</small></button>';
    });
    html += '</div><div class="ref-main" id="refMain"></div></div>';
    showModal(html);
    var main = document.getElementById("refMain");
    function renderRef(id) {
      var n = nodeById[id];
      var ev = (n.evidence || [])[0] || {};
      var citing = [], nodes = {};
      DATA.nodes.forEach(function (x) {
        (x.details || []).forEach(function (d) {
          if (d.src === id) { citing.push({ node: x, detail: d }); nodes[x.id] = x; }
        });
      });
      var h = '<div class="ref-title">' + esc(n.name) + '</div>';
      h += '<div class="ref-meta">' + esc(ev.journal || "") + (ev.year ? " · " + ev.year : "") + (ev.type ? " · " + esc(ev.type) : "") + '</div>';
      h += '<p class="ref-summary">' + esc(n.summary) + '</p>';
      h += '<div class="block-title">支撑的节点 <span>' + Object.keys(nodes).length + ' 个 · 点击跳转</span></div>';
      h += '<div class="path-nodes">';
      Object.keys(nodes).forEach(function (nid) {
        var t = typeByKey[nodes[nid].type] || { color: "#888" };
        h += '<span class="path-node" data-goto="' + nid + '"><i style="background:' + t.color + '"></i>' + esc(nodes[nid].name) + '</span>';
      });
      h += '</div>';
      if (citing.length) {
        h += '<div class="block-title" style="margin-top:16px">原文引用 <span>示例 1 条</span></div>';
        h += '<div class="quote"><span class="q-label">逐字原文</span>' + esc(citing[0].detail.quote) + '<span class="q-src">用于「' + esc(citing[0].node.name) + '」· ' + esc(citing[0].detail.k) + '</span></div>';
      }
      main.innerHTML = h;
      Array.prototype.forEach.call(main.querySelectorAll("[data-goto]"), function (b) {
        b.addEventListener("click", function () {
          if (!sheetMobile()) closeModal();
          selectNode(b.getAttribute("data-goto"));
        });
      });
    }
    renderRef(startId);
    Array.prototype.forEach.call(document.querySelectorAll(".ref-tab"), function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".ref-tab").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        renderRef(b.getAttribute("data-ref"));
        modalBody.scrollTop = 0;
      });
    });
  }

  function showModal(html) {
    if (sheetMobile()) html = '<div class="sheet-scroll-hint">上下滑动查看完整内容</div>' + html;
    modalBody.innerHTML = html;
    modalMask.classList.add("open");
    if (sheetMobile()) {
      pushSheet("modal");
      modalMask.style.zIndex = stackZ();
      getModalSheet().open();
    }
    var close = modalBody.querySelector('[data-close="1"]');
    if (close) close.addEventListener("click", closeModal);
  }
  function closeModal() {
    if (sheetMobile()) { closeSheetFromUI(); return; }
    modalMask.classList.remove("open", "show");
  }
  modalMask.addEventListener("click", function (ev) {
    if (ev.target === modalMask) closeModal();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeModal();
  });

  /* ---------- 顶栏按钮 ---------- */
  document.querySelectorAll("button[data-nav]").forEach(function (b) {
    b.addEventListener("click", function () {
      var viewName = b.getAttribute("data-nav");
      // 弹层类入口不改变顶部选中态；只有图谱/全景/护理会切换视图
      if (viewName === "graph" || viewName === "nursing" || viewName === "panorama") {
        document.querySelectorAll("button[data-nav]").forEach(function (x) {
          x.classList.toggle("active", x.getAttribute("data-nav") === viewName);
        });
      }
      if (viewName === "path") openPathModal();
      else if (viewName === "refs") openReferenceModal();
      else if (viewName === "panorama") {
        loadPanorama();
      } else if (viewName === "nursing") {
        if (panoramaMode) loadDisease(lastDiseaseId);
        activeFilter = "NURSING";
        ensureSelectionInFilter();
        renderFilters(); updateGraphSelection(); applyFilterLayout(); highlightSidebar();
      } else if (viewName === "graph") {
        if (panoramaMode) loadDisease(lastDiseaseId);
        activeFilter = "ALL";
        renderFilters(); updateGraphSelection(); applyFilterLayout(); highlightSidebar();
      }
    });
  });

  document.getElementById("viewPath").addEventListener("click", openPathModal);
  var viewAllNodesBtn = document.getElementById("viewAllNodes");
  if (viewAllNodesBtn) viewAllNodesBtn.addEventListener("click", function () {
    expandedAll = !expandedAll;
    activeFilter = "ALL";
    updateViewAllButton();
    updateMobileAllButton();
    renderFilters(); updateGraphSelection(); applyFilterLayout(); highlightSidebar();
    if (layoutMobile) setMobileView();
  });
  var diseaseSwitchBtn = document.getElementById("diseaseSwitch");
  if (diseaseSwitchBtn) diseaseSwitchBtn.addEventListener("click", openDiseasePicker);

  /* ---------- 移动端：图谱 / 列表 切换 ---------- */
  var mviewWrap = document.getElementById("mobileViewSwitch");
  if (mviewWrap) {
    mviewWrap.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button[data-mview]");
      if (!btn) return;
      var mv = btn.getAttribute("data-mview");
      document.body.setAttribute("data-mview", mv);
      Array.prototype.forEach.call(mviewWrap.querySelectorAll("button"), function (b) {
        b.classList.toggle("active", b === btn);
      });
      if (mv === "graph") applyView();
    });
  }

  /* ---------- 统计与移动端 ---------- */
  function renderStats() {
    if (panoramaMode) {
      var hubs = DATA.nodes.filter(function (n) { return n.type === "Disease"; }).length;
      var shared = DATA.nodes.filter(function (n) { return n.type === "SharedConcept"; }).length;
      var srcs = {};
      DATA.nodes.forEach(function (n) {
        (n.details || []).forEach(function (d) { srcs[d.src] = true; });
      });
      document.getElementById("statNodes").textContent = hubs;
      document.getElementById("statEdges").textContent = shared;
      document.getElementById("statRefs").textContent = Object.keys(srcs).length;
      document.getElementById("statSupport").textContent = DATA.edges.length;
      setStatLabels("个病种", "个共同点", "篇文献来源", "条跨病种关联");
      setStatScope("21 个病种 + 20 个共同点，按临床分组排在同一张图上");
      setTips("点病种看特异点与它共享的共同点", "点共同点看跨病种引文；可按分组只看一片");
      return;
    }
    function isContentNode(n) { return n && n.type !== "Reference" && n.type !== "Category"; }
    var content = DATA.nodes.filter(isContentNode).length;
    var refs = DATA.nodes.filter(function (n) { return n.type === "Reference"; }).length;
    // 大类边是导航结构，不计入“内容关系”总数，保持与知识节点口径一致。
    var contentEdges = DATA.edges.filter(function (e) {
      return e.type !== "SUPPORTED_BY" && isContentNode(nodeById[e.source]) && isContentNode(nodeById[e.target]);
    }).length;
    var supportEdges = DATA.edges.filter(function (e) { return e.type === "SUPPORTED_BY"; }).length;
    document.getElementById("statNodes").textContent = content;
    document.getElementById("statEdges").textContent = contentEdges;
    document.getElementById("statRefs").textContent = refs;
    document.getElementById("statSupport").textContent = supportEdges;
    setStatLabels("个知识节点", "条内容关系", "个文献来源", "条依据边");
    setStatScope("节点 = 知识实体 + 文献（不含大类）");
    setTips("点节点看要点；点大类展开子节点", "筛选只保留中心与所选类目");
  }

  function setStatLabels(a, b, c, d) {
    [["statNodesLabel", a], ["statEdgesLabel", b], ["statRefsLabel", c], ["statSupportLabel", d]]
      .forEach(function (pair) {
        var el = document.getElementById(pair[0]);
        if (el) el.textContent = pair[1];
      });
  }

  function setStatScope(text) {
    var el = document.getElementById("statScope");
    if (el) el.textContent = text;
  }

  function setTips(a, b) {
    var t1 = document.getElementById("tip1"), t2 = document.getElementById("tip2");
    if (t1) t1.textContent = a;
    if (t2) t2.textContent = b;
  }

  function renderMobile() {
    var box = document.getElementById("mobileList");
    var order = ["Disease", "Category", "Pathogen", "Cause", "SymptomSign", "Exam", "NursingAssessment", "NursingMeasure", "Treatment", "Drug", "Complication", "Prevention", "Definition", "Anatomy", "Reference"];
    var groups = {};
    DATA.nodes.forEach(function (n) { (groups[n.type] = groups[n.type] || []).push(n); });
    var html = "";
    order.forEach(function (type) {
      var arr = groups[type];
      if (!arr || !arr.length) return;
      var t = typeByKey[type] || { label: type, color: "#888" };
      html += '<div class="m-group"><div class="m-group-head"><i style="background:' + t.color + '"></i>' + esc(t.label) + '<span>' + arr.length + '</span></div>';
      arr.forEach(function (n) {
        html += '<div class="m-card" data-id="' + n.id + '"><div class="m-name">' + esc(n.name) + '</div><div class="m-sum">' + esc(n.summary) + '</div></div>';
      });
      html += '</div>';
    });
    box.innerHTML = html;
    Array.prototype.forEach.call(box.querySelectorAll(".m-card"), function (c) {
      c.addEventListener("click", function () {
        selectNode(c.getAttribute("data-id"), { fromList: true });
      });
    });
  }

  /* ---------- 初始化 ---------- */
  // 深链：?disease=<id>&node=<id>&filter=<KEY>&point=0
  var deepPoint = null;
  var params = null;
  try {
    params = new URLSearchParams(window.location.search);
    var qNode = params.get("node");
    var qFilter = params.get("filter");
    var qDisease = params.get("disease");
    deepPoint = params.get("point");
    var initial = null;
    if (qDisease && diseaseById(qDisease)) initial = qDisease;
    if (!initial && qNode) {
      for (var di = 0; di < RAW.diseases.length; di++) {
        if (RAW.diseases[di].members.indexOf(qNode) !== -1) { initial = RAW.diseases[di].id; break; }
      }
    }
    if (!initial && qFilter) initial = diseaseById("D_CAP") ? "D_CAP" : RAW.diseases[0].id;
    if (initial) {
      loadDisease(initial);
    } else if (PAN && window.innerWidth > 1080) {
      // 电脑版默认进入全病谱图谱：客户 2026-12-06 要求「全部疾病在一张图上，看共同点与特异点」。
      loadPanorama();
    } else {
      loadDisease(diseaseById("D_CAP") ? "D_CAP" : RAW.diseases[0].id);
    }
    if (qNode && nodeById[qNode]) {
      selectedId = qNode;
      if (qFilter && FILTERS.some(function (f) { return f.key === qFilter; })) activeFilter = qFilter;
      if (activeFilter !== "ALL" && !typeInFilter(nodeById[qNode].type, activeFilter)) activeFilter = "ALL";
      currentTab = (nodeById[qNode].details || []).length ? "points" : "overview";
      renderFilters();
      updateGraphSelection();
      renderInspector();
      applyFilterLayout();
      highlightSidebar();
      if (layoutMobile) setMobileView();
      // 手机深链直达节点：直接展开详情抽屉，避免只选中但看不到详情。
      if (sheetMobile()) openInspectorSheet();
    } else if (qFilter && FILTERS.some(function (f) { return f.key === qFilter; })) {
      activeFilter = qFilter;
      ensureSelectionInFilter();
      renderFilters();
      updateGraphSelection();
      applyFilterLayout();
      highlightSidebar();
      if (layoutMobile) setMobileView();
    }
    if (deepPoint !== null) {
      var ph = inspector.querySelector(".point-head");
      if (ph) ph.click();
    }
    if (params.get("modal") === "refs") openReferenceModal();
    if (params.get("modal") === "path") openPathModal();
  } catch (e) {
    if (!currentDiseaseId) loadDisease("D_CAP");
  }
})();
