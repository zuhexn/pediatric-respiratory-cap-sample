/* 儿科呼吸知识图谱 · CAP 完整样例数据
 * 说明：每条 details 的 quote 均为回原页核对后的逐字引文；
 *       英文引文来自 IDSA/PIDS 2026 各篇原文（文本层直接提取）。
 * 文献节点命名保持来源原名；节点内容为中文。
 */
window.KG_DATA = {
  meta: {
    topicKey: "cap-sample",
    topicName: "儿童社区获得性肺炎（CAP）",
    subtitle: "疾病 × 护理 × 指南 · 完整样例",
    generatedAt: "2026-11-28",
    version: "v0.1 样例"
  },

  nodeTypes: [
    { key: "Disease",           label: "疾病",     color: "#d66a55", desc: "疾病节点" },
    { key: "Pathogen",          label: "病原",     color: "#9b7bb8", desc: "常见病原" },
    { key: "SymptomSign",       label: "症状体征", color: "#c98a4b", desc: "症状与体征" },
    { key: "Exam",              label: "检查",     color: "#517f9f", desc: "检查与评估手段" },
    { key: "NursingAssessment", label: "护理评估", color: "#247a6b", desc: "护理评估维度" },
    { key: "NursingMeasure",    label: "护理措施", color: "#2f8f7a", desc: "护理措施" },
    { key: "Treatment",         label: "治疗",     color: "#b98a2e", desc: "治疗与操作" },
    { key: "Drug",              label: "药物",     color: "#a8741d", desc: "药物" },
    { key: "Complication",      label: "并发症",   color: "#b25442", desc: "并发症" },
    { key: "Prevention",        label: "预防宣教", color: "#5c8b57", desc: "预防与健康教育" },
    { key: "Reference",         label: "文献",     color: "#54758a", desc: "指南与文献" }
  ],

  relationTypes: [
    { key: "CAUSED_BY",    label: "常见病原", desc: "疾病 → 病原" },
    { key: "PRESENTS",     label: "表现为",   desc: "疾病 → 症状体征" },
    { key: "DIAGNOSED_BY", label: "诊断依据", desc: "疾病 → 检查" },
    { key: "TREATED_BY",   label: "治疗",     desc: "疾病 → 治疗" },
    { key: "USES",         label: "使用",     desc: "治疗 → 药物" },
    { key: "ASSESSED_BY",  label: "评估",     desc: "疾病 → 护理评估" },
    { key: "NURSED_BY",    label: "护理",     desc: "疾病 → 护理措施" },
    { key: "COMPLICATES",  label: "并发症",   desc: "疾病 → 并发症" },
    { key: "PREVENTED_BY", label: "预防",     desc: "疾病 → 预防宣教" },
    { key: "SUPPORTED_BY", label: "依据",     desc: "任意 → 文献" }
  ],

  nodes: [
    /* ───────── 文献节点 ───────── */
    {
      id: "REF-CAP2007A", type: "Reference",
      name: "儿童社区获得性肺炎管理指南（试行）（上）",
      aliases: ["CAP 2007 上", "CAP2007 上篇"],
      summary: "中华医学会儿科学分会呼吸学组与《中华儿科杂志》编辑委员会 2006 年 10 月制定，2007 年发表于《中华儿科杂志》第 45 卷第 2 期。涵盖定义、证据水平、病原学、临床特征、放射学与实验室检查、严重度评估。",
      attrs: [{ k: "发布", v: "中华儿科杂志 2007;45(2)" }, { k: "性质", v: "历史指南（非现行）" }],
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }]
    },
    {
      id: "REF-CAP2007B", type: "Reference",
      name: "儿童社区获得性肺炎管理指南（试行）（下）",
      aliases: ["CAP 2007 下", "CAP2007 下篇"],
      summary: "同上指南的下篇（2007 年第 45 卷第 3 期），内容包括小结与循证水平、治疗（一般治疗与抗病原微生物治疗）、疫苗预防及实验室检查附件。",
      attrs: [{ k: "发布", v: "中华儿科杂志 2007;45(3)" }, { k: "性质", v: "历史指南（非现行）" }],
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }]
    },
    {
      id: "REF-IDSA-US", type: "Reference",
      name: "IDSA/PIDS 2026：胸腔超声评估肺炎旁积液与脓胸",
      aliases: ["IDSA chest ultrasound"],
      summary: "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，给出胸腔超声用于评估积液大小与复杂性的推荐。",
      attrs: [{ k: "发布", v: "IDSA/PIDS 2026" }, { k: "证据", v: "条件推荐 · 极低确定性" }],
      evidence: [{ type: "指南", title: "IDSA/PIDS 2026: Chest Ultrasound in Children With Parapneumonic Effusion", journal: "IDSA/PIDS", year: 2026 }]
    },
    {
      id: "REF-IDSA-DRAIN", type: "Reference",
      name: "IDSA/PIDS 2026：胸腔积液引流与观察",
      aliases: ["IDSA drainage vs observation"],
      summary: "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较小量无并发症积液的观察策略与胸腔引流。",
      attrs: [{ k: "发布", v: "IDSA/PIDS 2026" }, { k: "证据", v: "条件推荐 · 极低确定性" }],
      evidence: [{ type: "指南", title: "IDSA/PIDS 2026: Pleural Fluid Drainage Versus Observation", journal: "IDSA/PIDS", year: 2026 }]
    },
    {
      id: "REF-IDSA-FIBRIN", type: "Reference",
      name: "IDSA/PIDS 2026：tPA 单药与 tPA+DNase 纤溶",
      aliases: ["IDSA tPA DNase"],
      summary: "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较胸腔内 tPA 单药与 tPA 联合 DNase 的纤溶方案。",
      attrs: [{ k: "发布", v: "IDSA/PIDS 2026" }, { k: "证据", v: "条件推荐 · 低确定性" }],
      evidence: [{ type: "指南", title: "IDSA/PIDS 2026: tPA and DNase or tPA Alone for Fibrinolysis", journal: "IDSA/PIDS", year: 2026 }]
    },
    {
      id: "REF-IDSA-TUBE", type: "Reference",
      name: "IDSA/PIDS 2026：胸管口径选择",
      aliases: ["IDSA chest tube size"],
      summary: "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较小口径与大口径胸管。",
      attrs: [{ k: "发布", v: "IDSA/PIDS 2026" }, { k: "证据", v: "条件推荐 · 极低确定性" }],
      evidence: [{ type: "指南", title: "IDSA/PIDS 2026: The Choice of Chest Tube Size", journal: "IDSA/PIDS", year: 2026 }]
    },
    {
      id: "REF-IDSA-DEBRID", type: "Reference",
      name: "IDSA/PIDS 2026：引流与外科清创",
      aliases: ["IDSA drainage vs debridement"],
      summary: "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较胸管引流联合纤溶与外科清创。",
      attrs: [{ k: "发布", v: "IDSA/PIDS 2026" }, { k: "证据", v: "条件推荐 · 极低确定性" }],
      evidence: [{ type: "指南", title: "IDSA/PIDS 2026: Pleural Fluid Drainage Compared to Surgical Debridement", journal: "IDSA/PIDS", year: 2026 }]
    },
    {
      id: "REF-ANTIPY", type: "Reference",
      name: "儿童呼吸安全用药专家共识：感冒和退热用药",
      aliases: ["退热用药共识 2009"],
      summary: "发表于《中国实用儿科杂志》2009 年第 24 卷第 6 期，覆盖儿童感冒与退热用药，包括对乙酰氨基酚、布洛芬的剂量与阿司匹林禁忌。",
      attrs: [{ k: "发布", v: "中国实用儿科杂志 2009;24(6)" }, { k: "性质", v: "专家共识" }],
      evidence: [{ type: "共识", title: "儿童呼吸安全用药专家共识：感冒和退热用药", journal: "中国实用儿科杂志", year: 2009 }]
    },

    /* ───────── 疾病 ───────── */
    {
      id: "D_CAP", type: "Disease",
      name: "社区获得性肺炎",
      aliases: ["CAP", "Community-acquired pneumonia"],
      summary: "原本健康的儿童在医院外获得的感染性肺炎，是肺实质和（或）肺间质部位的急性感染；常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音，并有胸部 X 线异常。",
      attrs: [{ k: "简称", v: "CAP" }, { k: "人群", v: "儿童（按年龄分层评估）" }],
      evidence: [
        { type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 },
        { type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }
      ],
      details: [
        { k: "定义", v: "原本健康的儿童在医院外获得的感染性肺炎。", quote: "社区获得性肺炎(community acquired pneumonia，CAP)是指原本健康的儿童在医院外获得的感染性肺炎", src: "REF-CAP2007A" },
        { k: "范围边界", v: "不涉及吸入性、过敏性、尿毒症性等非感染性肺炎。", quote: "本指南不涉及吸入性、过敏性、尿毒症性等非感染性肺炎", src: "REF-CAP2007A" },
        { k: "典型临床画像", v: "常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音，并有胸部 X 线异常。", quote: "CAP是肺实质和(或)肺间质部位的急性感染，引起机体不同程度缺氧和感染中毒症状，通常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音等呼吸道征象，并有胸部X线的异常改变", src: "REF-CAP2007A" },
        { k: "门诊与转诊", v: "轻度 CAP 可在门诊/家中治疗，但须定期访视；治疗 48h 无效或病情恶化必须及时转诊。", quote: "轻度CAP可以在门诊/家中治疗，由社区/乡镇医疗中心管理，但须定期访视，治疗48h无效或出现病情恶化征象者必须及时转诊治疗", src: "REF-CAP2007B" },
        { k: "住院指征", v: "关键指征是低氧血症。", quote: "收住院的关键指征是低氧血症", src: "REF-CAP2007A" }
      ],
      resources: [
        { type: "video", title: "CAP 诊疗与护理路径", note: "客户提供后挂载 · 转码 H.264/AAC" },
        { type: "ppt", title: "CAP 课堂讲义", note: "客户提供后挂载 · 预留资源位" }
      ]
    },

    /* ───────── 病原 ───────── */
    {
      id: "P_SP", type: "Pathogen",
      name: "肺炎链球菌",
      aliases: ["Streptococcus pneumoniae", "SP", "肺炎球菌"],
      summary: "儿童 CAP 最重要的细菌病原之一；4 个月至 5 岁尤其重症者须优先考虑，经验治疗首选大剂量阿莫西林或阿莫西林/克拉维酸。",
      evidence: [
        { type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 },
        { type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }
      ],
      details: [
        { k: "经验治疗优先考虑", v: "4 个月~5 岁尤其重症者，须考虑肺炎链球菌 CAP，首选大剂量阿莫西林或阿莫西林/克拉维酸。", quote: "4个月~5岁尤其重症者，必须考虑肺炎链球菌CAP，应该首选大剂量阿莫西林或阿莫西林/克拉维酸", src: "REF-CAP2007B" },
        { k: "临床提示", v: "病初不一定有咳嗽；起病多有发热，可有畏寒、呼吸增快，甚者呼吸困难、胸壁吸气性凹陷和严重中毒症状。", quote: "病初不一定有咳嗽，一旦有细胞溶解、组织碎屑排入气道，则可出现咳嗽。起病多有发热、可有畏寒、呼吸增快，甚者呼吸困难、胸壁吸气性凹陷和严重中毒症状等", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "P_MP", type: "Pathogen",
      name: "肺炎支原体",
      aliases: ["Mycoplasma pneumoniae", "MP"],
      summary: "学龄期 CAP 的重要非典型病原，5 岁以上儿童比例较高；大环内酯类为首选，约 30% 可出现喘鸣，需与哮喘鉴别。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "年龄提示", v: "5 岁以上者肺炎支原体肺炎比率较高，可首选大环内酯类。", quote: "5岁以上者肺炎支原体(MP)肺炎、肺炎衣原体(CP)肺炎比率较高，故均可首选大环内酯类", src: "REF-CAP2007B" },
        { k: "喘鸣提示", v: "约 30% 支原体肺炎可出现喘鸣，多见于年长儿，无影像证据时需与哮喘鉴别。", quote: "约30%支原体肺炎可出现喘鸣症状，且多见于年长儿，因此无胸部影像(包括胸CT片)证据支持的支原体肺炎可能与哮喘病相混淆", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "P_CT", type: "Pathogen",
      name: "沙眼衣原体",
      aliases: ["Chlamydia trachomatis", "CT"],
      summary: "3 个月以下婴儿 CAP 需考虑的病原之一。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "年龄提示", v: "3 个月以下小儿有沙眼衣原体肺炎可能。", quote: "3个月以下小儿有沙眼衣原体(CT)肺炎可能", src: "REF-CAP2007B" }
      ]
    },

    /* ───────── 症状体征 ───────── */
    {
      id: "S_FEVER", type: "SymptomSign",
      name: "发热",
      aliases: ["发烧", "fever"],
      summary: "发热是儿童 CAP 的重要症状；高热伴胸壁吸气性凹陷和呼吸增快提示病情严重。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "重要症状", v: "发热是小儿 CAP 的重要症状。", quote: "发热是小儿CAP的重要症状", src: "REF-CAP2007A" },
        { k: "严重度提示", v: "高热（腋温≥38.5℃）伴胸壁吸气性凹陷和呼吸增快，应视为病情严重。", quote: "高热(腋温≥38.5℃)伴胸壁吸气性凹陷和呼吸增快(除外因哭吵、发热等所致者)应视为病情严重", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "S_COUGH", type: "SymptomSign",
      name: "咳嗽",
      aliases: ["cough"],
      summary: "CAP 常见症状之一，可与发热、喘憋、呼吸增快、呼吸困难等同时出现。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "症状组合", v: "CAP 患儿可有发热、咳嗽、喘憋、呼吸增快、呼吸困难、胸壁吸气性凹陷等。", quote: "CAP患儿可有发热、咳嗽、喘憋、呼吸增快、呼吸困难、胸壁吸气性凹陷、屏气、胸痛、头痛或腹痛等症状", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "S_TACHYPNEA", type: "SymptomSign",
      name: "呼吸增快",
      aliases: ["tachypnoea", "呼吸急促"],
      summary: "CAP 最重要的临床征象之一：对放射学已诊断肺炎的患儿敏感性最高；不同年龄有明确的呼吸频率界值。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "年龄判定标准", v: "WHO 标准：<2 个月 RR>60 次/min；2~12 个月 RR>50 次/min；>12 个月 RR>40 次/min。", quote: "WHO对<5岁的儿童呼吸增快(tachypnoea)的判定标准：<2个月RR>60次/min；2~12个月RR>50次/min；>12个月RR>40次/min", src: "REF-CAP2007A" },
        { k: "诊断价值", v: "在所有临床征象中，呼吸增快对放射学已诊断肺炎的患儿敏感性最高（74%），特异性 67%。", quote: "在所有临床征象中，呼吸增快对放射学已诊断肺炎的患儿有最高的敏感性(74%)与特异性(67%)", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "S_RETRACTION", type: "SymptomSign",
      name: "胸壁吸气性凹陷",
      aliases: ["三凹征", "retractions"],
      summary: "重症 CAP 的重要体征；与高热、呼吸增快并存时提示病情严重。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "严重度提示", v: "高热伴胸壁吸气性凹陷和呼吸增快应视为病情严重。", quote: "高热(腋温≥38.5℃)伴胸壁吸气性凹陷和呼吸增快(除外因哭吵、发热等所致者)应视为病情严重", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "S_CRACKLES", type: "SymptomSign",
      name: "肺部湿啰音",
      aliases: ["湿啰音", "crackles", "管状呼吸音"],
      summary: "3 岁以上儿童肺炎的重要听诊体征，与管状呼吸音并存时敏感性与特异性较高。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "听诊价值", v: "3 岁以上小儿，肺部湿啰音和管状呼吸音敏感性 75%、特异性 57%。", quote: "对于3岁以上的小儿，呼吸增快及胸部吸气性凹陷提示肺炎并不敏感，而肺部湿啰音和管状呼吸音却有较高敏感性(75%)和特异性(57%)", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "S_RESTLESS", type: "SymptomSign",
      name: "烦躁不安",
      aliases: ["烦躁", "restlessness"],
      summary: "患儿缺氧的重要症状；护理上应避免不必要操作以减少氧耗。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "缺氧信号", v: "烦躁不安提示缺氧，应避免不必要操作以减少氧耗。", quote: "烦躁不安是患儿缺氧的重要症状。应避免不必要操作以减少氧耗", src: "REF-CAP2007B" }
      ]
    },

    /* ───────── 检查 ───────── */
    {
      id: "E_LAB", type: "Exam",
      name: "血常规与 CRP",
      aliases: ["血常规", "C反应蛋白", "CRP"],
      summary: "CAP 常用实验室检查；但区分细菌与非细菌病原的敏感性和特异性均低，需结合临床判断。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "常规项目", v: "可常规检测白细胞计数、中性粒细胞计数和相对百分数以及 CRP。", quote: "CAP患儿可常规检测外周血白细胞计数、中性粒细胞计数和相对百分数以及C反应蛋白(CRP)，也可检测红细胞沉降率(ESR)、前降钙素(PCT)等", src: "REF-CAP2007A" },
        { k: "判读边界", v: "这些指标区分细菌与非细菌病原的敏感性和特异性均低。", quote: "但使用这些指标明确区分细菌与非细菌病原的敏感性和特异性均低", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "E_PATH", type: "Exam",
      name: "病原学检测",
      aliases: ["病原检测", "培养", "PCR"],
      summary: "包括病原培养分离、免疫学特异性抗原和抗体检测、PCR 三类方法。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "三类方法", v: "病原培养分离、免疫学特异性抗原和抗体检测、PCR 检测。", quote: "儿童CAP病原特异性诊断方法大致分为3种：(1)病原培养分离；(2)免疫学特异性抗原和抗体检测；(3)应用聚合酶链反应(PCR)技术对病原特异性基因片段进行检测", src: "REF-CAP2007B" }
      ]
    },
    {
      id: "E_CXR", type: "Exam",
      name: "胸部X线",
      aliases: ["胸片", "chest X-ray"],
      summary: "CAP 诊断与随访的重要影像学依据；轻度无合并症的急性下呼吸道感染不必常规拍片。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "拍片指征", v: "轻度无合并症的急性下呼吸道感染患儿不必常规拍摄胸片。", quote: "对轻度无合并症的急性下呼吸道感染患儿不必常规拍摄胸片", src: "REF-CAP2007A" },
        { k: "肺不张随访", v: "所有肺叶不张的 CAP 患儿应接受胸 X 线检查的全程随访和观察。", quote: "所有肺叶不张的CAP患儿应接受胸X线检查的全程随访和观察", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "E_SPO2", type: "Exam",
      name: "脉搏血氧饱和度",
      aliases: ["血氧", "SpO2", "SaO2"],
      summary: "无创监测动脉氧合的手段；国外学者推荐对每一位住院 CAP 患儿均必须检测。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "住院必测", v: "国外学者推荐对每一位住院 CAP 患儿均必须检测脉搏血氧饱和度。", quote: "脉搏血氧饱和度的测定提供了非侵入性检测动脉氧合的手段，因此国外学者推荐对每一位住院CAP患儿均必须检测脉搏血氧饱和度", src: "REF-CAP2007A" }
      ]
    },

    /* ───────── 护理评估 ───────── */
    {
      id: "NA_RESP", type: "NursingAssessment",
      name: "呼吸与氧合评估",
      aliases: ["呼吸评估", "氧合评估"],
      summary: "护理呼吸评估聚焦呼吸频率、血氧饱和度与呼吸困难体征，是发现低氧血症的第一道关口。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "呼吸频率", v: "按年龄判定呼吸增快：<2 个月 >60 次/min，2~12 个月 >50 次/min，>12 个月 >40 次/min。", quote: "WHO对<5岁的儿童呼吸增快(tachypnoea)的判定标准：<2个月RR>60次/min；2~12个月RR>50次/min；>12个月RR>40次/min", src: "REF-CAP2007A" },
        { k: "血氧监测", v: "住院患儿应检测脉搏血氧饱和度。", quote: "国外学者推荐对每一位住院CAP患儿均必须检测脉搏血氧饱和度", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "NA_TEMP", type: "NursingAssessment",
      name: "体温评估",
      aliases: ["体温", "发热评估"],
      summary: "体温评估关注发热程度与热程；腋温≥38.5℃伴呼吸增快或吸气性凹陷提示病情严重。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "高热界值", v: "腋温≥38.5℃伴胸壁吸气性凹陷和呼吸增快应视为病情严重。", quote: "高热(腋温≥38.5℃)伴胸壁吸气性凹陷和呼吸增快(除外因哭吵、发热等所致者)应视为病情严重", src: "REF-CAP2007A" }
      ]
    },
    {
      id: "NA_FAMILY", type: "NursingAssessment",
      name: "家庭照护能力评估",
      aliases: ["家庭评估", "照护能力"],
      summary: "家庭治疗的前提是家长具备 CAP 护理与病情观察知识，护理评估应包含家庭照护能力。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "家庭治疗条件", v: "家长须有 CAP 护理、病情观察的知识。", quote: "家庭治疗的基本条件是家长须有CAP护理、病情观察的知识", src: "REF-CAP2007B" }
      ]
    },

    /* ───────── 护理措施 ───────── */
    {
      id: "NM_O2", type: "NursingMeasure",
      name: "氧疗护理",
      aliases: ["吸氧护理", "氧疗"],
      summary: "氧疗护理的核心是维持 SaO2 在 0.92 以上，并在氧疗期间每 4 小时监测生命体征与血氧。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "监测频次", v: "氧疗患儿应每 4 小时监测体温、脉率、RR 和 SaO2。", quote: "氧疗患儿应每4小时监测体温、脉率、RR和SaO2", src: "REF-CAP2007B" },
        { k: "目标血氧", v: "使 SaO2 维持在 0.92 以上。", quote: "使SaO2维持在0.92以上", src: "REF-CAP2007B" }
      ]
    },
    {
      id: "NM_FEVER", type: "NursingMeasure",
      name: "发热护理",
      aliases: ["退热护理", "降温"],
      summary: "发热护理以舒适为目标，首选对乙酰氨基酚或布洛芬，不推荐儿童使用阿司匹林退热。",
      evidence: [{ type: "共识", title: "儿童呼吸安全用药专家共识：感冒和退热用药", journal: "中国实用儿科杂志", year: 2009 }],
      details: [
        { k: "首选药物", v: "最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬。", quote: "目前认为最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬", src: "REF-ANTIPY" },
        { k: "阿司匹林禁忌", v: "急性呼吸道感染引起发热的儿童不应使用阿司匹林。", quote: "世界卫生组织主张，急性呼吸道感染引起发热的儿童不应使用阿司匹林", src: "REF-ANTIPY" },
        { k: "交替给药", v: "避免同时服用多种解热镇痛药，可采用交替给药方式退热。", quote: "应避免同时服用多种解热镇痛药，可采用交替给药的方式退热，增加退热疗效", src: "REF-ANTIPY" }
      ]
    },
    {
      id: "NM_FLUID", type: "NursingMeasure",
      name: "补液护理",
      aliases: ["静脉补液", "液体管理"],
      summary: "必须静脉补液时，总液量按基础代谢正常需要量的 80% 计算，并监测血清电解质。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "液量计算", v: "总液量按基础代谢正常需要量的 80% 计算，监测血清电解质。", quote: "如必须静脉补液，总液量按基础代谢正常需要量的80%计算，应监测血清电解质", src: "REF-CAP2007B" }
      ]
    },
    {
      id: "NM_CHESTPT", type: "NursingMeasure",
      name: "胸部物理治疗",
      aliases: ["拍背排痰", "胸部理疗"],
      summary: "指南明确：胸部物理治疗无确切益处，不必常规采用——这是容易被护理常规误用的一条证据。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "不常规采用", v: "胸部物理治疗无确切益处，不必常规采用。", quote: "胸部物理治疗无确切益处，不必常规采用", src: "REF-CAP2007B" }
      ]
    },

    /* ───────── 治疗 ───────── */
    {
      id: "T_O2", type: "Treatment",
      name: "氧疗",
      aliases: ["吸氧", "oxygen therapy"],
      summary: "SaO2≤0.92 或 PaO2≤60 mmHg 时给予鼻导管/面罩/头罩吸氧，目标 SaO2 维持在 0.92 以上。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "启动指征", v: "呼吸空气条件下 SaO2≤0.92 或 PaO2≤60 mmHg 应予吸氧。", quote: "呼吸空气条件下，SaO2≤0.92或PaO2≤60mmHg(1mmHg=0.133kPa)患儿，应予鼻导管/面罩/头罩吸氧", src: "REF-CAP2007B" }
      ]
    },
    {
      id: "T_ABX", type: "Treatment",
      name: "抗菌治疗",
      aliases: ["抗生素治疗", "抗感染"],
      summary: "CAP 初始治疗为经验性抗菌治疗；口服抗生素安全有效，重症或口服困难时才考虑胃肠道外给药。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "口服优先", v: "CAP 患儿口服抗生素是安全有效的；仅重症或呕吐等口服难以吸收时考虑胃肠道外抗生素。", quote: "CAP患儿口服抗生素是安全有效的。仅在重症肺炎或因呕吐等致口服难以吸收时才考虑胃肠道外抗生素疗法", src: "REF-CAP2007B" },
        { k: "疗程", v: "初始治疗 48h 后评估；疗程一般用至热退且平稳、全身症状明显改善、呼吸道症状部分改善后 3~5d。", quote: "初始治疗48h后应作病情和疗效评估，CAP抗生素疗程一般用至热退且平稳、全身症状明显改善、呼吸道症状部分改善后3~5d", src: "REF-CAP2007B" }
      ]
    },
    {
      id: "T_ANTIPY", type: "Treatment",
      name: "退热镇痛",
      aliases: ["退热", "解热镇痛"],
      summary: "用于保持患儿舒适、有利咳嗽；儿童首选对乙酰氨基酚或布洛芬。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "使用目的", v: "可以使用退热镇痛药，保持患儿舒适、有利咳嗽。", quote: "可以使用退热镇痛药，保持患儿舒适、有利咳嗽", src: "REF-CAP2007B" },
        { k: "选药", v: "最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬。", quote: "目前认为最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬", src: "REF-ANTIPY" }
      ]
    },

    /* ───────── 药物 ───────── */
    {
      id: "M_AMOX", type: "Drug",
      name: "阿莫西林",
      aliases: ["amoxicillin", "阿莫西林/克拉维酸"],
      summary: "肺炎链球菌 CAP 的首选药物；4 个月~5 岁尤其重症者应使用大剂量。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "首选地位", v: "4 个月~5 岁尤其重症者首选大剂量阿莫西林或阿莫西林/克拉维酸。", quote: "4个月~5岁尤其重症者，必须考虑肺炎链球菌CAP，应该首选大剂量阿莫西林或阿莫西林/克拉维酸", src: "REF-CAP2007B" }
      ]
    },
    {
      id: "M_AZITHRO", type: "Drug",
      name: "阿奇霉素",
      aliases: ["azithromycin", "大环内酯类"],
      summary: "大环内酯类之一，用于肺炎支原体/衣原体肺炎；在青霉素类方案中作为替代选择。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "替代选择", v: "克拉霉素、阿奇霉素作为替代选择。", quote: "克拉霉素、阿奇霉素作为替代选择", src: "REF-CAP2007B" },
        { k: "支原体首选", v: "5 岁以上 CAP 可首选大环内酯类。", quote: "5岁以上者肺炎支原体(MP)肺炎、肺炎衣原体(CP)肺炎比率较高，故均可首选大环内酯类", src: "REF-CAP2007B" }
      ]
    },
    {
      id: "M_PARA", type: "Drug",
      name: "对乙酰氨基酚",
      aliases: ["扑热息痛", "paracetamol", "acetaminophen"],
      summary: "儿童常用退热药；常规口服剂量 10~15 mg/kg，每 4~6 小时 1 次，疗程不超过 5 天。",
      evidence: [{ type: "共识", title: "儿童呼吸安全用药专家共识：感冒和退热用药", journal: "中国实用儿科杂志", year: 2009 }],
      details: [
        { k: "剂量", v: "口服每次 10~15 mg/kg，或每日 1.5 g/m²，每 4~6 h 1 次；3~12 岁每 24 h 不超过 5 次，疗程不超过 5 d。", quote: "儿童常规剂量：口服给药，每次10～15 mg/kg，或每日1.5 g/m²，每4～6 h 1次。3～12岁小儿每24 h不超过5次，疗程不超过5 d", src: "REF-ANTIPY" }
      ]
    },
    {
      id: "M_IBU", type: "Drug",
      name: "布洛芬",
      aliases: ["ibuprofen"],
      summary: "儿童常用退热药；推荐剂量 5~10 mg/kg，每 6~8 小时 1 次。",
      evidence: [{ type: "共识", title: "儿童呼吸安全用药专家共识：感冒和退热用药", journal: "中国实用儿科杂志", year: 2009 }],
      details: [
        { k: "剂量", v: "5~10 mg/kg，每 6~8 h 1 次；美国允许 6 个月以上儿童使用。", quote: "布洛芬的推荐剂量为5～10 mg/kg，6～8 h 1次。美国允许6个月以上儿童使用", src: "REF-ANTIPY" }
      ]
    },

    /* ───────── 并发症 ───────── */
    {
      id: "C_EFFUSION", type: "Complication",
      name: "肺炎旁积液与脓胸",
      aliases: ["胸腔积液", "脓胸", "parapneumonic effusion", "empyema"],
      summary: "CAP 的重要并发症。影像学提示中大量积液时首选胸腔超声评估；小量无并发症可先观察，大量或复杂性积液应早期引流。",
      evidence: [
        { type: "指南", title: "IDSA/PIDS 2026: Chest Ultrasound in Children With Parapneumonic Effusion", journal: "IDSA/PIDS", year: 2026 },
        { type: "指南", title: "IDSA/PIDS 2026: Pleural Fluid Drainage Versus Observation", journal: "IDSA/PIDS", year: 2026 }
      ],
      details: [
        { k: "超声评估", v: "影像学提示中大量肺炎旁积液时，建议胸腔超声而非 CT/MRI 评估大小与复杂性。", quote: "In children with radiographic evidence of a moderate to large parapneumonic effusion, the panel suggests obtaining a chest ultrasound over CT or MRI to characterize the size and complexity of the effusion", src: "REF-IDSA-US" },
        { k: "小量观察", v: "小量无并发症的肺炎旁积液建议观察而非引流；大量/复杂性积液或血流动力学不稳定应早期引流。", quote: "In children with small, uncomplicated parapneumonic effusions, the IDSA panel suggests observation over pleural drainage", src: "REF-IDSA-DRAIN" },
        { k: "纤溶选择", v: "肺炎相关脓胸建议单用 tPA 而非 tPA+DNase。", quote: "the panel suggests administering tPA alone over tPA and DNase", src: "REF-IDSA-FIBRIN" },
        { k: "胸管口径", v: "需要引流时建议小口径（12Fr）胸管而非大口径（14Fr）。", quote: "the panel members suggest the use of small-bore (12Fr) chest tubes over large-bore (14FR) tubes", src: "REF-IDSA-TUBE" },
        { k: "一线治疗", v: "多数病例建议胸管引流+胸腔内纤溶作为一线，而非外科清创。", quote: "the panel suggests using chest tube drainage and intrapleural fibrinolytics rather than surgical debridement as first-line therapy in most cases", src: "REF-IDSA-DEBRID" }
      ]
    },
    {
      id: "C_ATELECTASIS", type: "Complication",
      name: "肺不张",
      aliases: ["atelectasis", "肺叶不张"],
      summary: "CAP 随访中的影像学问题；肺叶不张患儿需胸 X 线全程随访观察。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（上）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "随访要求", v: "所有肺叶不张的 CAP 患儿应接受胸 X 线检查的全程随访和观察。", quote: "所有肺叶不张的CAP患儿应接受胸X线检查的全程随访和观察", src: "REF-CAP2007A" }
      ]
    },

    /* ───────── 预防宣教 ───────── */
    {
      id: "PR_VACCINE", type: "Prevention",
      name: "疫苗接种",
      aliases: ["肺炎链球菌疫苗", "流感疫苗", "预防接种"],
      summary: "现有百日咳、流感、肺炎链球菌、b 型流感嗜血杆菌疫苗；预防接种对减少 CAP 患病率效果肯定。",
      evidence: [{ type: "指南", title: "儿童社区获得性肺炎管理指南（试行）（下）", journal: "中华儿科杂志", year: 2007 }],
      details: [
        { k: "疫苗种类", v: "已有百日咳疫苗、流感病毒疫苗、肺炎链球菌疫苗、b 型流感嗜血杆菌疫苗等；预防接种对减少 CAP 患病率效果肯定。", quote: "已有百日咳疫苗、流感病毒疫苗、肺炎链球菌疫苗、b型流感嗜血杆菌疫苗等，疫苗的预防接种对减少CAP患病率效果肯定", src: "REF-CAP2007B" }
      ]
    }
  ],

  edges: [
    /* 疾病 → 病原 */
    { source: "D_CAP", target: "P_SP", type: "CAUSED_BY", label: "常见病原" },
    { source: "D_CAP", target: "P_MP", type: "CAUSED_BY", label: "常见病原" },
    { source: "D_CAP", target: "P_CT", type: "CAUSED_BY", label: "常见病原" },
    /* 疾病 → 症状 */
    { source: "D_CAP", target: "S_FEVER", type: "PRESENTS", label: "表现为" },
    { source: "D_CAP", target: "S_COUGH", type: "PRESENTS", label: "表现为" },
    { source: "D_CAP", target: "S_TACHYPNEA", type: "PRESENTS", label: "表现为" },
    { source: "D_CAP", target: "S_RETRACTION", type: "PRESENTS", label: "表现为" },
    { source: "D_CAP", target: "S_CRACKLES", type: "PRESENTS", label: "表现为" },
    { source: "D_CAP", target: "S_RESTLESS", type: "PRESENTS", label: "表现为" },
    /* 疾病 → 检查 */
    { source: "D_CAP", target: "E_LAB", type: "DIAGNOSED_BY", label: "诊断依据" },
    { source: "D_CAP", target: "E_PATH", type: "DIAGNOSED_BY", label: "诊断依据" },
    { source: "D_CAP", target: "E_CXR", type: "DIAGNOSED_BY", label: "诊断依据" },
    { source: "D_CAP", target: "E_SPO2", type: "DIAGNOSED_BY", label: "诊断依据" },
    /* 疾病 → 治疗 */
    { source: "D_CAP", target: "T_O2", type: "TREATED_BY", label: "治疗" },
    { source: "D_CAP", target: "T_ABX", type: "TREATED_BY", label: "治疗" },
    { source: "D_CAP", target: "T_ANTIPY", type: "TREATED_BY", label: "治疗" },
    /* 治疗 → 药物 */
    { source: "T_ABX", target: "M_AMOX", type: "USES", label: "使用" },
    { source: "T_ABX", target: "M_AZITHRO", type: "USES", label: "使用" },
    { source: "T_ANTIPY", target: "M_PARA", type: "USES", label: "使用" },
    { source: "T_ANTIPY", target: "M_IBU", type: "USES", label: "使用" },
    /* 疾病 → 护理评估 */
    { source: "D_CAP", target: "NA_RESP", type: "ASSESSED_BY", label: "评估" },
    { source: "D_CAP", target: "NA_TEMP", type: "ASSESSED_BY", label: "评估" },
    { source: "D_CAP", target: "NA_FAMILY", type: "ASSESSED_BY", label: "评估" },
    /* 疾病 → 护理措施 */
    { source: "D_CAP", target: "NM_O2", type: "NURSED_BY", label: "护理" },
    { source: "D_CAP", target: "NM_FEVER", type: "NURSED_BY", label: "护理" },
    { source: "D_CAP", target: "NM_FLUID", type: "NURSED_BY", label: "护理" },
    { source: "D_CAP", target: "NM_CHESTPT", type: "NURSED_BY", label: "护理" },
    /* 疾病 → 并发症 */
    { source: "D_CAP", target: "C_EFFUSION", type: "COMPLICATES", label: "并发症" },
    { source: "D_CAP", target: "C_ATELECTASIS", type: "COMPLICATES", label: "并发症" },
    /* 疾病 → 预防 */
    { source: "D_CAP", target: "PR_VACCINE", type: "PREVENTED_BY", label: "预防" },

    /* 依据边（每条 evidence 都要能点到文献） */
    { source: "D_CAP", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "D_CAP", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "P_SP", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "P_SP", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "P_MP", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "P_MP", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "P_CT", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "S_FEVER", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "S_COUGH", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "S_TACHYPNEA", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "S_RETRACTION", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "S_CRACKLES", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "S_RESTLESS", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "E_LAB", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "E_PATH", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "E_CXR", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "E_SPO2", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "NA_RESP", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "NA_TEMP", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "NA_FAMILY", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "NM_O2", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "NM_FEVER", target: "REF-ANTIPY", type: "SUPPORTED_BY", label: "依据" },
    { source: "NM_FLUID", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "NM_CHESTPT", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "T_O2", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "T_ABX", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "T_ANTIPY", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "T_ANTIPY", target: "REF-ANTIPY", type: "SUPPORTED_BY", label: "依据" },
    { source: "M_AMOX", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "M_AZITHRO", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" },
    { source: "M_PARA", target: "REF-ANTIPY", type: "SUPPORTED_BY", label: "依据" },
    { source: "M_IBU", target: "REF-ANTIPY", type: "SUPPORTED_BY", label: "依据" },
    { source: "C_EFFUSION", target: "REF-IDSA-US", type: "SUPPORTED_BY", label: "依据" },
    { source: "C_EFFUSION", target: "REF-IDSA-DRAIN", type: "SUPPORTED_BY", label: "依据" },
    { source: "C_EFFUSION", target: "REF-IDSA-FIBRIN", type: "SUPPORTED_BY", label: "依据" },
    { source: "C_EFFUSION", target: "REF-IDSA-TUBE", type: "SUPPORTED_BY", label: "依据" },
    { source: "C_EFFUSION", target: "REF-IDSA-DEBRID", type: "SUPPORTED_BY", label: "依据" },
    { source: "C_ATELECTASIS", target: "REF-CAP2007A", type: "SUPPORTED_BY", label: "依据" },
    { source: "PR_VACCINE", target: "REF-CAP2007B", type: "SUPPORTED_BY", label: "依据" }
  ],

  /* 学习路径：只引用图内节点，不复制正文 */
  paths: [
    { stage: "① 识别症状", note: "从一个主诉出发，先分清哪些表现提示肺炎、哪些提示重症。", nodes: ["S_FEVER", "S_COUGH", "S_TACHYPNEA", "S_RETRACTION", "S_CRACKLES", "S_RESTLESS"] },
    { stage: "② 理解疾病", note: "把症状收拢到疾病，再按年龄想到可能的病原。", nodes: ["D_CAP", "P_SP", "P_MP", "P_CT"] },
    { stage: "③ 护理评估", note: "呼吸与氧合、体温、家庭照护能力三条线同时评估。", nodes: ["NA_RESP", "NA_TEMP", "NA_FAMILY", "E_SPO2"] },
    { stage: "④ 治疗与用药", note: "氧疗、抗菌治疗、退热镇痛，以及对应的药物与护理要点。", nodes: ["T_O2", "T_ABX", "T_ANTIPY", "M_AMOX", "M_AZITHRO", "M_PARA", "M_IBU", "NM_O2", "NM_FEVER", "NM_FLUID"] },
    { stage: "⑤ 病例复盘与出院宣教", note: "回到并发症、随访与预防，完成一次病例闭环。", nodes: ["C_EFFUSION", "C_ATELECTASIS", "PR_VACCINE", "NM_CHESTPT"] }
  ]
};
