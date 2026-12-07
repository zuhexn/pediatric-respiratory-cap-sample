/* 儿科呼吸知识图谱 · 全病种数据
 * 生成：build_data.py（工作区临时脚本）
 */
window.KG_DATA = {
  "meta": {
    "topicKey": "pediatric-respiratory-atlas",
    "topicName": "儿科呼吸循证图谱",
    "subtitle": "疾病 × 护理 × 指南",
    "generatedAt": "2026-12-07",
    "version": "v0.4 21 病种版"
  },
  "nodeTypes": [
    {
      "key": "Disease",
      "label": "疾病",
      "color": "#d66a55",
      "desc": "疾病节点"
    },
    {
      "key": "Pathogen",
      "label": "病原",
      "color": "#9b7bb8",
      "desc": "常见病原"
    },
    {
      "key": "SymptomSign",
      "label": "症状体征",
      "color": "#c98a4b",
      "desc": "症状与体征"
    },
    {
      "key": "Exam",
      "label": "检查",
      "color": "#517f9f",
      "desc": "检查与评估手段"
    },
    {
      "key": "NursingAssessment",
      "label": "护理评估",
      "color": "#247a6b",
      "desc": "护理评估维度"
    },
    {
      "key": "NursingMeasure",
      "label": "护理措施",
      "color": "#2f8f7a",
      "desc": "护理措施"
    },
    {
      "key": "Treatment",
      "label": "治疗",
      "color": "#b98a2e",
      "desc": "治疗与操作"
    },
    {
      "key": "Drug",
      "label": "药物",
      "color": "#a8741d",
      "desc": "药物"
    },
    {
      "key": "Complication",
      "label": "并发症",
      "color": "#b25442",
      "desc": "并发症"
    },
    {
      "key": "Prevention",
      "label": "预防宣教",
      "color": "#5c8b57",
      "desc": "预防与健康教育"
    },
    {
      "key": "Reference",
      "label": "文献",
      "color": "#54758a",
      "desc": "指南与文献"
    },
    {
      "key": "Cause",
      "label": "病因",
      "color": "#9b7bb8",
      "desc": "病因与诱因"
    },
    {
      "key": "Category",
      "label": "大类",
      "color": "#145c52",
      "desc": "核心知识大类"
    },
    {
      "key": "Definition",
      "label": "定义",
      "color": "#54758a",
      "desc": "疾病定义与疾病负担"
    },
    {
      "key": "Anatomy",
      "label": "解剖",
      "color": "#8a5a2b",
      "desc": "呼吸系统解剖特点"
    },
    {
      "key": "SharedConcept",
      "label": "共同点",
      "color": "#3a6ea5",
      "desc": "跨病种共同概念"
    }
  ],
  "relationTypes": [
    {
      "key": "CAUSED_BY",
      "label": "常见病原",
      "desc": "疾病 → 病原"
    },
    {
      "key": "PRESENTS",
      "label": "表现为",
      "desc": "疾病 → 症状体征"
    },
    {
      "key": "DIAGNOSED_BY",
      "label": "诊断依据",
      "desc": "疾病 → 检查"
    },
    {
      "key": "TREATED_BY",
      "label": "治疗",
      "desc": "疾病 → 治疗"
    },
    {
      "key": "USES",
      "label": "使用",
      "desc": "治疗 → 药物"
    },
    {
      "key": "ASSESSED_BY",
      "label": "评估",
      "desc": "疾病 → 护理评估"
    },
    {
      "key": "NURSED_BY",
      "label": "护理",
      "desc": "疾病 → 护理措施"
    },
    {
      "key": "COMPLICATES",
      "label": "并发症",
      "desc": "疾病 → 并发症"
    },
    {
      "key": "PREVENTED_BY",
      "label": "预防",
      "desc": "疾病 → 预防宣教"
    },
    {
      "key": "SUPPORTED_BY",
      "label": "依据",
      "desc": "任意 → 文献"
    },
    {
      "key": "HIGH_RISK",
      "label": "高危因素",
      "desc": "疾病 → 高危儿童"
    },
    {
      "key": "HAS_CATEGORY",
      "label": "大类",
      "desc": "疾病 → 知识大类"
    },
    {
      "key": "CATEGORY_ITEM",
      "label": "包含",
      "desc": "知识大类 → 具体节点"
    },
    {
      "key": "DEFINED_BY",
      "label": "定义",
      "desc": "疾病 → 定义与临床特征"
    },
    {
      "key": "COMMON",
      "label": "共同点",
      "desc": "跨病种关联"
    }
  ],
  "panorama": {
    "groups": [
      {
        "key": "G1",
        "label": "上呼吸道与气道梗阻",
        "short": "上呼吸道 · 气道梗阻",
        "style": "HubG1",
        "kind": "上呼吸道与气道梗阻",
        "diseases": [
          "D_URI",
          "D_LARYNGITIS",
          "D_LARYNGOMALACIA",
          "D_FOREIGN_BODY",
          "D_SDB"
        ]
      },
      {
        "key": "G2",
        "label": "急性下呼吸道感染",
        "short": "急性下呼吸道感染",
        "style": "HubG2",
        "kind": "急性下呼吸道感染",
        "diseases": [
          "D_CAP",
          "D_BRON",
          "D_BCH",
          "D_VIRAL_PN",
          "D_BACTERIAL_PN",
          "D_ATYPICAL_PN",
          "D_PERTUSSIS"
        ]
      },
      {
        "key": "G3",
        "label": "慢性气道疾病",
        "short": "慢性气道疾病",
        "style": "HubG3",
        "kind": "慢性气道疾病",
        "diseases": [
          "D_ASTHMA",
          "D_CC",
          "D_BO",
          "D_PBB",
          "D_BRONCHIECTASIS"
        ]
      },
      {
        "key": "G4",
        "label": "特殊病原与肺炎并发症",
        "short": "特殊病原 · 并发症",
        "style": "HubG4",
        "kind": "特殊病原与肺炎并发症",
        "diseases": [
          "D_TB",
          "D_FUNGAL_PN",
          "D_LUNG_ABSCESS",
          "D_PNEUMOTHORAX"
        ]
      }
    ],
    "kinds": [
      {
        "key": "PATHOGEN",
        "label": "共同病原"
      },
      {
        "key": "SIGN",
        "label": "共同表现与机制"
      },
      {
        "key": "CARE",
        "label": "共同护理主线"
      },
      {
        "key": "CHECK",
        "label": "共同检查与治疗"
      },
      {
        "key": "COMP",
        "label": "共同并发症与演变"
      },
      {
        "key": "RISK",
        "label": "共同高危人群"
      }
    ],
    "nodes": [
      {
        "id": "PAN_ROOT",
        "type": "GroupCore",
        "name": "儿科呼吸疾病谱",
        "summary": "4 条临床主线 · 21 个病种 · 20 个跨病种共同点",
        "styleType": "CoreRoot",
        "attrs": [
          {
            "k": "怎么读",
            "v": "根节点是整棵图谱；往下一层是 4 条临床主线（核心分支），再往下是每个主线下的病种。"
          },
          {
            "k": "底部横带",
            "v": "共同点按类别排在最下方，虚线连到它覆盖的病种——横线就是病种之间的关联。"
          },
          {
            "k": "特异点",
            "v": "每个病种卡片下方的分组色对应它所属的主线；点开病种看它自己的特异点。"
          }
        ]
      },
      {
        "id": "PAN_G1",
        "type": "GroupCore",
        "name": "上呼吸道与气道梗阻",
        "summary": "5 个病种：急性上呼吸道感染、急性喉炎、喉软化、气道异物、儿童睡眠呼吸障碍（SDB）",
        "styleType": "HubG1",
        "group": "G1",
        "attrs": [
          {
            "k": "病种数",
            "v": "5 个"
          },
          {
            "k": "包含",
            "v": "急性上呼吸道感染、急性喉炎、喉软化、气道异物、儿童睡眠呼吸障碍（SDB）"
          },
          {
            "k": "共同点",
            "v": "上气道梗阻、呼吸道病毒谱重叠、咳嗽、家庭照护与就医信号、影像与内镜、慢性咳嗽（>4 周）、气道异物与单侧喘鸣、雾化吸入"
          }
        ]
      },
      {
        "id": "PAN_D_URI",
        "type": "Disease",
        "name": "急性上呼吸道感染",
        "summary": "从鼻塞流涕、发热、咳嗽出发，区分病毒性上感与需要就医的信号，落实退热、补液与手卫生。",
        "details": [
          {
            "k": "常见病原",
            "v": "以病毒为主，不应常规使用抗菌药物。",
            "quote": "由于大部分上呼吸道感染系病毒感染，故不应滥用抗菌药物",
            "src": "REF-RRTI2008",
            "page": 1
          },
          {
            "k": "照护重点",
            "v": "护理恰当、营养与卫生习惯、预防交叉感染是反复上呼吸道感染处理原则的一部分。",
            "quote": "养成良好的卫生习惯、预防交叉感染",
            "src": "REF-RRTI2008",
            "page": 1
          },
          {
            "k": "反复感染定义",
            "v": "反复呼吸道感染指 1 年内上、下呼吸道感染次数频繁，超出正常范围。",
            "quote": "反复呼吸道感染指1年以内发生上、下呼吸道感染的次数频繁，超出正常范围。",
            "src": "REF-RRTI2008",
            "page": 1
          },
          {
            "k": "定义",
            "v": "普通感冒即急性鼻咽炎，是上呼吸道感染最常见类型。",
            "quote": "普通感冒即急性鼻咽炎，是上呼吸道感染",
            "src": "REF-URI2013",
            "page": 1
          },
          {
            "k": "诱因",
            "v": "营养不良、贫血、维生素 AD 缺乏、疲劳、着凉、拥挤和空气污染等是诱因。",
            "quote": "营养不良、贫血、维生素AD 缺乏、过度疲劳、着凉或缺乏锻炼、居住环境拥挤、大气污染等均是普通感冒的诱因。",
            "src": "REF-URI2013",
            "page": 1
          },
          {
            "k": "急性咳嗽病程",
            "v": "急性咳嗽通常自限，3–4 周内好转，多为病毒性上呼吸道感染。",
            "quote": "is usually self-limiting and gets better within 3 to 4 weeks without antibiotics",
            "src": "REF-NICE-NG120",
            "page": 5
          }
        ],
        "goto": "D_URI",
        "caption": "上呼吸道 · 气道梗阻",
        "group": "G1",
        "styleType": "HubG1",
        "attrs": [
          {
            "k": "英文",
            "v": "Acute upper respiratory infection"
          },
          {
            "k": "定位",
            "v": "症状观察 × 退热 × 交叉感染预防"
          },
          {
            "k": "所属主线",
            "v": "上呼吸道与气道梗阻"
          },
          {
            "k": "特异点",
            "v": "儿童最常见的上呼吸道感染；自限性病程 7～10 天，可并发鼻窦炎、中耳炎与肺炎。"
          },
          {
            "k": "共同点",
            "v": "与 3 个病种共享：呼吸道病毒谱重叠、咳嗽、家庭照护与就医信号"
          }
        ]
      },
      {
        "id": "PAN_D_LARYNGITIS",
        "type": "Disease",
        "name": "急性喉炎",
        "summary": "急性喉炎是儿童常见的上气道梗阻性疾病，多由病毒引起；典型表现为犬吠样咳嗽、声音嘶哑和吸气性喉鸣，重者出现呼吸困难。",
        "goto": "D_LARYNGITIS",
        "caption": "上呼吸道 · 气道梗阻",
        "group": "G1",
        "styleType": "HubG1",
        "attrs": [
          {
            "k": "英文",
            "v": "Croup / Acute laryngitis"
          },
          {
            "k": "定位",
            "v": "犬吠样咳嗽 × 声嘶/喉鸣 × 激素与雾化"
          },
          {
            "k": "所属主线",
            "v": "上呼吸道与气道梗阻"
          },
          {
            "k": "特异点",
            "v": "声门下水肿造成吸气性喉鸣与犬吠样咳嗽；约 75% 由副流感病毒引起。"
          },
          {
            "k": "共同点",
            "v": "与 3 个病种共享：呼吸道病毒谱重叠、上气道梗阻、雾化吸入"
          }
        ]
      },
      {
        "id": "PAN_D_LARYNGOMALACIA",
        "type": "Disease",
        "name": "喉软化",
        "summary": "婴幼儿最常见的先天性喉鸣原因；多在出生后数周出现吸气性喉鸣，俯卧或哭闹时加重，多数可自行缓解。重点看呼吸做功、喂养和体重。",
        "goto": "D_LARYNGOMALACIA",
        "caption": "上呼吸道 · 气道梗阻",
        "group": "G1",
        "styleType": "HubG1",
        "attrs": [
          {
            "k": "英文",
            "v": "Laryngomalacia"
          },
          {
            "k": "定位",
            "v": "先天性喉软骨软化 × 吸气性喉鸣 × 喂养与体位"
          },
          {
            "k": "所属主线",
            "v": "上呼吸道与气道梗阻"
          },
          {
            "k": "特异点",
            "v": "吸气期声门上软组织塌陷的先天畸形；Narcy 征阳性为直接诊断依据，多数 2 岁左右自愈。"
          },
          {
            "k": "共同点",
            "v": "与 2 个病种共享：上气道梗阻、家庭照护与就医信号"
          }
        ]
      },
      {
        "id": "PAN_D_FOREIGN_BODY",
        "type": "Disease",
        "name": "气道异物",
        "summary": "气道异物多见于 3 岁以下儿童，常有呛咳史；可表现为突发咳嗽、喘息、单侧呼吸音减弱，属急症。",
        "goto": "D_FOREIGN_BODY",
        "caption": "上呼吸道 · 气道梗阻",
        "group": "G1",
        "styleType": "HubG1",
        "attrs": [
          {
            "k": "英文",
            "v": "Airway foreign body"
          },
          {
            "k": "定位",
            "v": "突发呛咳 × 单侧喘鸣 × 支气管镜"
          },
          {
            "k": "所属主线",
            "v": "上呼吸道与气道梗阻"
          },
          {
            "k": "特异点",
            "v": "3 岁以下高发；约 50% 气管异物胸片正常，需支气管镜确诊，急性完全阻塞是急症。"
          },
          {
            "k": "共同点",
            "v": "与 4 个病种共享：上气道梗阻、慢性咳嗽（>4 周）、影像与内镜、气道异物与单侧喘鸣"
          }
        ]
      },
      {
        "id": "PAN_D_SDB",
        "type": "Disease",
        "name": "儿童睡眠呼吸障碍（SDB）",
        "summary": "从打鼾、呼吸暂停、日间嗜睡与行为问题识别 SDB，掌握问卷、脉氧、PSG 与 CPAP/手术路径。",
        "details": [
          {
            "k": "定义",
            "v": "无合并症儿童的 SDB 与打鼾和上气道阻塞有关，通常称为 OSA。",
            "quote": "sleep-disordered breathing (SDB) in children without comorbidities is related to snoring and upper airway obstruction and commonly referred to as obstructive sleep apnoea (OSA).",
            "src": "REF-BTS-SDB2023",
            "page": 8
          },
          {
            "k": "影响范围",
            "v": "SDB 影响 2%–11% 儿童，可导致睡眠破坏、教育与认知损害、行为问题。",
            "quote": "This guideline will focus on SDB, which affects between 2% and 11% of children, and causes a range of problems for children, including sleep disruption, educational and cognitive impairment, behavioural problems",
            "src": "REF-BTS-SDB2023",
            "page": 13
          },
          {
            "k": "复杂类型",
            "v": "有基础疾病的儿童可能有更复杂的呼吸异常，常为多因素。",
            "quote": "More complex findings that are found in children",
            "src": "REF-BTS-SDB2023",
            "page": 13
          }
        ],
        "goto": "D_SDB",
        "caption": "上呼吸道 · 气道梗阻",
        "group": "G1",
        "styleType": "HubG1",
        "attrs": [
          {
            "k": "英文",
            "v": "Sleep-disordered breathing"
          },
          {
            "k": "定位",
            "v": "打鼾 × 脉氧/PSG × 长期监测"
          },
          {
            "k": "所属主线",
            "v": "上呼吸道与气道梗阻"
          },
          {
            "k": "特异点",
            "v": "打鼾 + 上气道梗阻；长期可造成认知与行为损害，评估从问卷到多导睡眠监测逐级进行。"
          },
          {
            "k": "共同点",
            "v": "与 1 个病种共享：上气道梗阻"
          }
        ]
      },
      {
        "id": "PAN_G2",
        "type": "GroupCore",
        "name": "急性下呼吸道感染",
        "summary": "7 个病种：社区获得性肺炎、急性支气管炎、毛细支气管炎、病毒性肺炎、细菌性肺炎、支原体/衣原体肺炎、百日咳",
        "styleType": "HubG2",
        "group": "G2",
        "attrs": [
          {
            "k": "病种数",
            "v": "7 个"
          },
          {
            "k": "包含",
            "v": "社区获得性肺炎、急性支气管炎、毛细支气管炎、病毒性肺炎、细菌性肺炎、支原体/衣原体肺炎、百日咳"
          },
          {
            "k": "共同点",
            "v": "免疫低下与基础病高危、呼吸道合胞病毒（RSV）、呼吸道病毒谱重叠、咳嗽、喘息、家庭照护与就医信号、影像与内镜、慢性咳嗽（>4 周）、抗菌药物与耐药边界、气道异物与单侧喘鸣、氧疗与呼吸支持、百日咳鲍特菌、肺炎支原体（MP）、肺炎链球菌、脓胸 / 脓气胸 / 肺脓肿、腺病毒、营养与喂养、雾化吸入"
          }
        ]
      },
      {
        "id": "PAN_D_CAP",
        "type": "Disease",
        "name": "社区获得性肺炎",
        "summary": "从症状识别到病原判断，从护理评估到治疗用药，每一条要点都能落到指南原文与逐字引文。",
        "details": [
          {
            "k": "疾病负担",
            "v": "肺炎是儿童常见呼吸系统疾病，也是全球 5 岁以下儿童感染性疾病发病和死亡的主要原因。",
            "quote": "肺炎是儿童常见呼吸系统疾病，是全球5岁以下儿童感染性疾病发病和死亡的主要原因。",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "年龄提示病原",
            "v": "年龄可以很好地提示儿童肺炎的可能病原。",
            "quote": "年龄可以很好地提示儿童肺炎可能病原",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "年龄相关病原",
            "v": "年幼儿肺炎 50% 以上由病毒引起，大龄儿童常由肺炎支原体或细菌感染所致。",
            "quote": "年幼儿肺炎50%以上由病毒引起；大龄儿童常由MP或细菌感染所致",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "定义",
            "v": "原本健康的儿童在医院外获得的感染性肺炎。",
            "quote": "社区获得性肺炎(community acquired pneumonia，CAP)是指原本健康的儿童在医院外获得的感染性肺炎",
            "src": "REF-CAP2007A"
          },
          {
            "k": "范围边界",
            "v": "不涉及吸入性、过敏性、尿毒症性等非感染性肺炎。",
            "quote": "本指南不涉及吸入性、过敏性、尿毒症性等非感染性肺炎",
            "src": "REF-CAP2007A"
          },
          {
            "k": "典型临床画像",
            "v": "常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音，并有胸部 X 线异常。",
            "quote": "CAP是肺实质和(或)肺间质部位的急性感染，引起机体不同程度缺氧和感染中毒症状，通常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音等呼吸道征象，并有胸部X线的异常改变",
            "src": "REF-CAP2007A"
          },
          {
            "k": "门诊与转诊",
            "v": "轻度 CAP 可在门诊/家中治疗，但须定期访视；治疗 48h 无效或病情恶化必须及时转诊。",
            "quote": "轻度CAP可以在门诊/家中治疗，由社区/乡镇医疗中心管理，但须定期访视，治疗48h无效或出现病情恶化征象者必须及时转诊治疗",
            "src": "REF-CAP2007B"
          },
          {
            "k": "住院指征",
            "v": "关键指征是低氧血症。",
            "quote": "收住院的关键指征是低氧血症",
            "src": "REF-CAP2007A"
          },
          {
            "k": "随访宣教",
            "v": "治疗后要随访并进行健康宣教。",
            "quote": "治疗后随访，并进行健康宣教",
            "src": "REF-CAP2024",
            "page": 7
          },
          {
            "k": "首位死因",
            "v": "肺炎是 5 岁以下儿童感染性疾病首位死亡原因。",
            "quote": "是5岁以下儿童感染性疾病首位死亡原因",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "轻症门诊",
            "v": "轻症肺炎可以在门诊或家中治疗，由社区或乡镇医疗中心管理。",
            "quote": "轻症肺炎可以在门诊或家中治疗，由社区或乡镇医疗中心管理",
            "src": "REF-CAP2024",
            "page": 5
          },
          {
            "k": "发病率",
            "v": "我国 5 岁以下儿童肺炎城市发病率为 65.8/千人年。",
            "quote": "我国儿童肺炎城市发病率5岁以下为65.8/千人年",
            "src": "REF-CAP2024",
            "page": 2
          }
        ],
        "goto": "D_CAP",
        "caption": "急性下呼吸道感染",
        "group": "G2",
        "styleType": "HubG2",
        "attrs": [
          {
            "k": "英文",
            "v": "Community-acquired pneumonia"
          },
          {
            "k": "定位",
            "v": "疾病 × 护理 × 指南"
          },
          {
            "k": "所属主线",
            "v": "急性下呼吸道感染"
          },
          {
            "k": "特异点",
            "v": "院外获得的感染性肺炎；年幼儿以病毒为主，5 岁以上肺炎支原体比例升高，重症危险因素集中在 <2 月龄与基础病。"
          },
          {
            "k": "共同点",
            "v": "与 14 个病种共享：呼吸道合胞病毒（RSV）、肺炎链球菌、肺炎支原体（MP）、腺病毒、百日咳鲍特菌、呼吸道病毒谱重叠、咳嗽、脓胸 / 脓气胸 / 肺脓肿、氧疗与呼吸支持、雾化吸入、家庭照护与就医信号、抗菌药物与耐药边界、影像与内镜、免疫低下与基础病高危"
          }
        ]
      },
      {
        "id": "PAN_D_BRON",
        "type": "Disease",
        "name": "急性支气管炎",
        "summary": "以咳嗽、咳痰为主线，先评估痰液性状再选择祛痰/雾化，避免不恰当镇咳。",
        "details": [
          {
            "k": "常见诱因",
            "v": "多由反复上呼吸道感染治疗不当、病情向下蔓延所致，多与致病微生物有关。",
            "quote": "多由于反复上呼吸道感染治疗不当，使病情向下蔓延所致。大多也是致病微生物引起",
            "src": "REF-RRTI2008",
            "page": 2
          },
          {
            "k": "临床线索",
            "v": "伴喘息或咳痰的急性支气管炎是雾化治疗讨论的常见情形。",
            "quote": "伴喘息的急性支气管炎/肺炎",
            "src": "REF-NEB2012",
            "page": 3
          },
          {
            "k": "鉴别诊断",
            "v": "反复气管支气管炎需与哮喘、喘息性支气管炎、复发性痉挛性喉炎等鉴别。",
            "quote": "注意与支气管哮喘、喘息性支气管炎、复发性痉挛性喉炎等鉴别",
            "src": "REF-RRTI2008",
            "page": 2
          },
          {
            "k": "定义与病原",
            "v": "急性支气管炎是下呼吸道感染，通常为病毒性，也可为细菌性。",
            "quote": "can also be caused by acute bronchitis, a lower respiratory tract infection, which is usually a viral infection but can be bacterial",
            "src": "REF-NICE-NG120",
            "page": 5
          },
          {
            "k": "抗生素边界",
            "v": "对无全身严重表现或高危因素者，不常规使用抗生素。",
            "quote": "Do not routinely offer an antibiotic to treat an acute cough associated with acute bronchitis",
            "src": "REF-NICE-NG120",
            "page": 7
          }
        ],
        "goto": "D_BRON",
        "caption": "急性下呼吸道感染",
        "group": "G2",
        "styleType": "HubG2",
        "attrs": [
          {
            "k": "英文",
            "v": "Acute bronchitis"
          },
          {
            "k": "定位",
            "v": "咳嗽咳痰 × 雾化排痰 × 镇咳边界"
          },
          {
            "k": "所属主线",
            "v": "急性下呼吸道感染"
          },
          {
            "k": "特异点",
            "v": "咳嗽与咳痰最长可持续 3 周；抗菌药物不改善整体病情，用药重点是「不做什么」。"
          },
          {
            "k": "共同点",
            "v": "与 5 个病种共享：咳嗽、喘息、雾化吸入、抗菌药物与耐药边界、气道异物与单侧喘鸣"
          }
        ]
      },
      {
        "id": "PAN_D_BCH",
        "type": "Disease",
        "name": "毛细支气管炎",
        "summary": "识别呼吸费力、喂养困难与呼吸暂停，落实支持治疗、家庭安全信息与烟雾回避。",
        "details": [
          {
            "k": "病原与抗生素边界",
            "v": "毛细支气管炎由病毒感染引起，不应使用抗生素治疗。",
            "quote": "Bronchiolitis is caused by a viral infection so antibiotics should not be used as treatment.",
            "src": "REF-NICE-QS122",
            "page": 4
          },
          {
            "k": "自然病程",
            "v": "多数患儿 5 天内呼吸与喂养好转，咳嗽可能持续约 3 周或更久。",
            "quote": "In most children, bronchiolitis is mild and their breathing and feeding will get better within 5 days, though their cough may take longer to go (usually around 3 weeks, but sometimes it can be longer).",
            "src": "REF-NICE-QS122",
            "page": 11
          },
          {
            "k": "季节与负担",
            "v": "毛细支气管炎多见于冬季；约 1/3 儿童在 1 岁内发生，2%–3% 需住院。",
            "quote": "Bronchiolitis is most common in the winter months. Approximately 1 in 3 children will develop bronchiolitis in the first year of life and 2% to 3% of them will require hospitalisation.",
            "src": "REF-NICE-QS122",
            "page": 13
          }
        ],
        "goto": "D_BCH",
        "caption": "急性下呼吸道感染",
        "group": "G2",
        "styleType": "HubG2",
        "attrs": [
          {
            "k": "英文",
            "v": "Bronchiolitis"
          },
          {
            "k": "定位",
            "v": "病毒性 × 自限性 × 家庭安全信息"
          },
          {
            "k": "所属主线",
            "v": "急性下呼吸道感染"
          },
          {
            "k": "特异点",
            "v": "婴幼儿病毒性下呼吸道感染，80% 以上由 RSV 引起；喘息、喂养困难与呼吸暂停是核心观察点。"
          },
          {
            "k": "共同点",
            "v": "与 7 个病种共享：呼吸道合胞病毒（RSV）、咳嗽、喘息、氧疗与呼吸支持、雾化吸入、家庭照护与就医信号、营养与喂养"
          }
        ]
      },
      {
        "id": "PAN_D_VIRAL_PN",
        "type": "Disease",
        "name": "病毒性肺炎",
        "summary": "病毒是儿童肺炎的常见病原，年幼儿以 RSV、流感、腺病毒、鼻病毒等为主；以对症支持为主，单纯病毒性肺炎不常规使用抗菌药物。",
        "goto": "D_VIRAL_PN",
        "caption": "急性下呼吸道感染",
        "group": "G2",
        "styleType": "HubG2",
        "attrs": [
          {
            "k": "英文",
            "v": "Viral pneumonia"
          },
          {
            "k": "定位",
            "v": "病毒病原 × 喘息/咳嗽 × 支持治疗"
          },
          {
            "k": "所属主线",
            "v": "急性下呼吸道感染"
          },
          {
            "k": "特异点",
            "v": "病毒性下呼吸道感染；年幼儿肺炎 50% 以上由病毒引起，流感病毒与 RSV 最常见。"
          },
          {
            "k": "共同点",
            "v": "与 3 个病种共享：呼吸道合胞病毒（RSV）、呼吸道病毒谱重叠、氧疗与呼吸支持"
          }
        ]
      },
      {
        "id": "PAN_D_BACTERIAL_PN",
        "type": "Disease",
        "name": "细菌性肺炎",
        "summary": "肺炎链球菌、金黄色葡萄球菌、流感嗜血杆菌等是儿童细菌性肺炎的常见病原；感染中毒症状较重，按年龄、病情和耐药风险选择抗菌药物。",
        "goto": "D_BACTERIAL_PN",
        "caption": "急性下呼吸道感染",
        "group": "G2",
        "styleType": "HubG2",
        "attrs": [
          {
            "k": "英文",
            "v": "Bacterial pneumonia"
          },
          {
            "k": "定位",
            "v": "细菌病原 × 高热/局灶体征 × 抗菌治疗"
          },
          {
            "k": "所属主线",
            "v": "急性下呼吸道感染"
          },
          {
            "k": "特异点",
            "v": "各年龄段细菌性肺炎；肺炎链球菌是新生儿期以后最重要的细菌病原。"
          },
          {
            "k": "共同点",
            "v": "与 4 个病种共享：肺炎链球菌、脓胸 / 脓气胸 / 肺脓肿、抗菌药物与耐药边界、免疫低下与基础病高危"
          }
        ]
      },
      {
        "id": "PAN_D_ATYPICAL_PN",
        "type": "Disease",
        "name": "支原体/衣原体肺炎",
        "summary": "肺炎支原体和肺炎衣原体是学龄儿童肺炎的重要病原；咳嗽常较突出，肺部体征与影像可不完全平行。",
        "goto": "D_ATYPICAL_PN",
        "caption": "急性下呼吸道感染",
        "group": "G2",
        "styleType": "HubG2",
        "attrs": [
          {
            "k": "英文",
            "v": "Mycoplasma/Chlamydia pneumonia"
          },
          {
            "k": "定位",
            "v": "学龄期 × 干咳突出 × 大环内酯类"
          },
          {
            "k": "所属主线",
            "v": "急性下呼吸道感染"
          },
          {
            "k": "特异点",
            "v": "肺炎支原体与肺炎衣原体；MP 检出率 8%~60% 且对大环内酯类耐药率高。"
          },
          {
            "k": "共同点",
            "v": "与 2 个病种共享：肺炎支原体（MP）、抗菌药物与耐药边界"
          }
        ]
      },
      {
        "id": "PAN_D_PERTUSSIS",
        "type": "Disease",
        "name": "百日咳",
        "summary": "百日咳由百日咳鲍特菌引起，表现为阵发性痉挛性咳嗽、鸡鸣样回声和咳后呕吐；婴儿可表现呼吸暂停。",
        "goto": "D_PERTUSSIS",
        "caption": "急性下呼吸道感染",
        "group": "G2",
        "styleType": "HubG2",
        "attrs": [
          {
            "k": "英文",
            "v": "Pertussis"
          },
          {
            "k": "定位",
            "v": "阵发性痉挛性咳嗽 × 鸡鸣样回声 × 大环内酯类"
          },
          {
            "k": "所属主线",
            "v": "急性下呼吸道感染"
          },
          {
            "k": "特异点",
            "v": "阵发性痉咳伴鸡鸣样回声；婴儿可仅表现为呼吸暂停与发绀，国内大环内酯耐药常见。"
          },
          {
            "k": "共同点",
            "v": "与 6 个病种共享：百日咳鲍特菌、慢性咳嗽（>4 周）、氧疗与呼吸支持、家庭照护与就医信号、抗菌药物与耐药边界、营养与喂养"
          }
        ]
      },
      {
        "id": "PAN_G3",
        "type": "GroupCore",
        "name": "慢性气道疾病",
        "summary": "5 个病种：支气管哮喘、慢性咳嗽、闭塞性细支气管炎（BO）、迁延性细菌性支气管炎、支气管扩张",
        "styleType": "HubG3",
        "group": "G3",
        "attrs": [
          {
            "k": "病种数",
            "v": "5 个"
          },
          {
            "k": "包含",
            "v": "支气管哮喘、慢性咳嗽、闭塞性细支气管炎（BO）、迁延性细菌性支气管炎、支气管扩张"
          },
          {
            "k": "共同点",
            "v": "咳嗽、喘息、家庭照护与就医信号、影像与内镜、慢性咳嗽（>4 周）、抗菌药物与耐药边界、气道异物与单侧喘鸣、氧疗与呼吸支持、腺病毒、营养与喂养、迁延性支气管炎 → 支气管扩张、雾化吸入"
          }
        ]
      },
      {
        "id": "PAN_D_ASTHMA",
        "type": "Disease",
        "name": "支气管哮喘",
        "summary": "从喘息、咳嗽、气促识别哮喘，抓住肺功能、吸入技术、行动计划与 ICS 四条主线。",
        "details": [
          {
            "k": "2025 定义",
            "v": "哮喘是以慢性气道炎症和气道高反应性为特征的异质性疾病，以反复发作的喘息、咳嗽、气促、胸闷为主要表现，常在夜间或凌晨发作或加剧。",
            "quote": "哮喘是以慢性气道炎症和气道高反应性（airway hyperresponsiveness，AHR）为特征的异质性疾病，以反复发作的喘息、咳嗽、气促、胸闷为主要临床表现，常在夜间和（或）凌晨发作或加剧。",
            "src": "REF-ASTHMA2025",
            "page": 2
          },
          {
            "k": "控制现状",
            "v": "我国儿童哮喘总体控制水平尚不理想，20% 以上患儿未达到良好控制。",
            "quote": "我国儿童哮喘的总体控制水平尚不理想，20%以上的哮喘患儿未达到良好控制",
            "src": "REF-ASTHMA2025",
            "page": 1
          },
          {
            "k": "定义（中文常规）",
            "v": "哮喘是多种细胞和细胞组分参与的气道慢性炎症性疾患。",
            "quote": "支气管哮喘是由多种细胞(如嗜酸性粒细胞、肥大细胞、T淋巴细胞、中性粒细胞及气道上皮细胞等)和细胞组分共同参与的气道慢性炎症性疾患。",
            "src": "REF-ASTHMA2004",
            "page": 1
          },
          {
            "k": "定义（GINA）",
            "v": "哮喘是一种异质性疾病，通常以慢性气道炎症为特征。",
            "quote": "Asthma is a heterogeneous disease, usually characterized by chronic airway inflammation.",
            "src": "REF-GINA2026",
            "page": 26
          },
          {
            "k": "流行病学",
            "v": "哮喘是儿童期最常见的慢性呼吸道疾病之一。",
            "quote": "支气管哮喘是儿童时期最常见的呼吸道慢性疾病之一。",
            "src": "REF-ASTHMA2004",
            "page": 1
          },
          {
            "k": "特应质识别",
            "v": "特应质可通过皮肤点刺或特异性 IgE 识别，但不是所有哮喘都有。",
            "quote": "Atopic status can be identified by skin prick testing or by measuring the level of specific immunoglobulin E (sIgE) in serum.",
            "src": "REF-GINA2026",
            "page": 35
          }
        ],
        "goto": "D_ASTHMA",
        "caption": "慢性气道疾病",
        "group": "G3",
        "styleType": "HubG3",
        "attrs": [
          {
            "k": "英文",
            "v": "Asthma"
          },
          {
            "k": "定位",
            "v": "长期控制 × 急性发作 × 患者教育"
          },
          {
            "k": "所属主线",
            "v": "慢性气道疾病"
          },
          {
            "k": "特异点",
            "v": "慢性气道炎症 + 可逆气流受限；夜间与清晨发作加重，长期管理以吸入治疗与自我管理为核心。"
          },
          {
            "k": "共同点",
            "v": "与 6 个病种共享：咳嗽、喘息、慢性咳嗽（>4 周）、氧疗与呼吸支持、雾化吸入、家庭照护与就医信号"
          }
        ]
      },
      {
        "id": "PAN_D_CC",
        "type": "Disease",
        "name": "慢性咳嗽",
        "summary": "以 4 周为界，按年龄与伴随症状寻找上气道咳嗽综合征、咳嗽变异性哮喘、感染后咳嗽和胃食管反流。",
        "details": [
          {
            "k": "定义",
            "v": "咳嗽症状持续超过 4 周称为慢性咳嗽。",
            "quote": "咳嗽症状持续>4周称为慢性咳嗽。",
            "src": "REF-CC2008",
            "page": 1,
            "verified": "page"
          },
          {
            "k": "诊断路径",
            "v": "先做系统评估、病史询问和体格检查，再按年龄考虑常见病因。",
            "quote": "需要仔细的系统评估、详尽的病史询问和体格检查",
            "src": "REF-CC2008",
            "page": 1,
            "verified": "page"
          },
          {
            "k": "年龄差异",
            "v": "儿童慢性咳嗽的病因与成人不尽相同，不同年龄病因也有差别。",
            "quote": "儿童慢性咳嗽的病因与成人不尽相同，而不同年龄儿童慢性咳嗽的原因也有差别",
            "src": "REF-CC2008",
            "page": 1
          }
        ],
        "goto": "D_CC",
        "caption": "慢性气道疾病",
        "group": "G3",
        "styleType": "HubG3",
        "attrs": [
          {
            "k": "英文",
            "v": "Chronic cough"
          },
          {
            "k": "定位",
            "v": "4 周分界 × 病因导向 × 再评估"
          },
          {
            "k": "所属主线",
            "v": "慢性气道疾病"
          },
          {
            "k": "特异点",
            "v": "以 4 周为界线的病因排查病；常见于上气道咳嗽综合征、咳嗽变异性哮喘、感染后咳嗽与胃食管反流。"
          },
          {
            "k": "共同点",
            "v": "与 4 个病种共享：咳嗽、慢性咳嗽（>4 周）、影像与内镜、气道异物与单侧喘鸣"
          }
        ]
      },
      {
        "id": "PAN_D_BO",
        "type": "Disease",
        "name": "闭塞性细支气管炎（BO）",
        "summary": "感染后持续咳嗽、喘息、运动不耐受，抓住 HRCT 马赛克灌注、不可逆阻塞与氧疗/理疗/随访。",
        "details": [
          {
            "k": "定义",
            "v": "BO 是细支气管炎性损伤所致的慢性气流受限综合征。",
            "quote": "闭塞性细支气管炎（bronchiolitis obliterans，BO）是一种细支气管炎性损伤所致的慢性气流受限综合征。",
            "src": "REF-BO2012",
            "page": 1,
            "verified": "page"
          },
          {
            "k": "临床画像",
            "v": "多数表现为持续咳嗽、喘息、呼吸急促、呼吸困难，运动耐受力差。",
            "quote": "多数表现为持续的咳嗽、喘息、呼吸急促、呼吸困难，运动耐受力差。",
            "src": "REF-BO2012",
            "page": 1,
            "verified": "page"
          },
          {
            "k": "病理概念",
            "v": "BO 是病理学概念：炎症和免疫反应损伤细支气管上皮及上皮下组织，导致纤维化和管腔闭塞。",
            "quote": "BO是一个病理学的概念，由于炎症和免疫反应损伤细支气管上皮以及上皮下组织",
            "src": "REF-BO2012",
            "page": 1,
            "verified": "page"
          },
          {
            "k": "预后",
            "v": "BO 预后不确定，可能与病因和病情进展速度相关。",
            "quote": "BO的预后不确定，可能与BO的病因和病情发展的速度相关。",
            "src": "REF-BO2012",
            "page": 3,
            "verified": "page"
          }
        ],
        "goto": "D_BO",
        "caption": "慢性气道疾病",
        "group": "G3",
        "styleType": "HubG3",
        "attrs": [
          {
            "k": "英文",
            "v": "Bronchiolitis obliterans"
          },
          {
            "k": "定位",
            "v": "感染后损伤 × 慢性气流受限 × 长期随访"
          },
          {
            "k": "所属主线",
            "v": "慢性气道疾病"
          },
          {
            "k": "特异点",
            "v": "细支气管损伤后的慢性气流受限；HRCT 马赛克灌注征 + 肺功能不可逆阻塞 + 6 周以上病程。"
          },
          {
            "k": "共同点",
            "v": "与 5 个病种共享：腺病毒、喘息、氧疗与呼吸支持、影像与内镜、营养与喂养"
          }
        ]
      },
      {
        "id": "PAN_D_PBB",
        "type": "Disease",
        "name": "迁延性细菌性支气管炎",
        "summary": "迁延性细菌性支气管炎以持续超过 4 周的湿咳为主要表现，常见病原为流感嗜血杆菌、肺炎链球菌等；需与哮喘、支气管扩张鉴别。",
        "goto": "D_PBB",
        "caption": "慢性气道疾病",
        "group": "G3",
        "styleType": "HubG3",
        "attrs": [
          {
            "k": "英文",
            "v": "Protracted bacterial bronchitis"
          },
          {
            "k": "定位",
            "v": ">4 周湿咳 × 抗菌治疗有效 × 避免误诊哮喘"
          },
          {
            "k": "所属主线",
            "v": "慢性气道疾病"
          },
          {
            "k": "特异点",
            "v": "学龄前儿童的慢性湿咳（>4 周）；规范抗生素 2 周可缓解，是支气管扩张的前哨。"
          },
          {
            "k": "共同点",
            "v": "与 4 个病种共享：慢性咳嗽（>4 周）、迁延性支气管炎 → 支气管扩张、家庭照护与就医信号、抗菌药物与耐药边界"
          }
        ]
      },
      {
        "id": "PAN_D_BRONCHIECTASIS",
        "type": "Disease",
        "name": "支气管扩张",
        "summary": "支气管扩张表现为慢性湿咳、反复呼吸道感染和气流受限；诊断依赖 HRCT，治疗核心是气道廓清和感染控制。",
        "goto": "D_BRONCHIECTASIS",
        "caption": "慢性气道疾病",
        "group": "G3",
        "styleType": "HubG3",
        "attrs": [
          {
            "k": "英文",
            "v": "Bronchiectasis"
          },
          {
            "k": "定位",
            "v": "慢性湿咳 × 反复感染 × 气道廓清"
          },
          {
            "k": "所属主线",
            "v": "慢性气道疾病"
          },
          {
            "k": "特异点",
            "v": "支气管不可逆扩张；流感嗜血杆菌最常见，需要长期气道廓清与感染控制。"
          },
          {
            "k": "共同点",
            "v": "与 4 个病种共享：慢性咳嗽（>4 周）、迁延性支气管炎 → 支气管扩张、抗菌药物与耐药边界、影像与内镜"
          }
        ]
      },
      {
        "id": "PAN_G4",
        "type": "GroupCore",
        "name": "特殊病原与肺炎并发症",
        "summary": "4 个病种：肺结核、真菌性肺炎、肺脓肿、气胸",
        "styleType": "HubG4",
        "group": "G4",
        "attrs": [
          {
            "k": "病种数",
            "v": "4 个"
          },
          {
            "k": "包含",
            "v": "肺结核、真菌性肺炎、肺脓肿、气胸"
          },
          {
            "k": "共同点",
            "v": "免疫低下与基础病高危、影像与内镜、慢性咳嗽（>4 周）、抗菌药物与耐药边界、氧疗与呼吸支持、肺炎链球菌、脓胸 / 脓气胸 / 肺脓肿、营养与喂养"
          }
        ]
      },
      {
        "id": "PAN_D_TB",
        "type": "Disease",
        "name": "肺结核",
        "summary": "儿童肺结核常有结核接触史，表现为慢性咳嗽、发热、盗汗、体重不增；诊断结合免疫学、病原学和影像。",
        "goto": "D_TB",
        "caption": "特殊病原 · 并发症",
        "group": "G4",
        "styleType": "HubG4",
        "attrs": [
          {
            "k": "英文",
            "v": "Pulmonary tuberculosis"
          },
          {
            "k": "定位",
            "v": "结核接触史 × 慢性咳嗽/盗汗 × 抗结核治疗"
          },
          {
            "k": "所属主线",
            "v": "特殊病原与肺炎并发症"
          },
          {
            "k": "特异点",
            "v": "结核分枝杆菌感染；儿童更易进展为结核病，疗程 4~6 个月，服药依从性决定疗效。"
          },
          {
            "k": "共同点",
            "v": "与 4 个病种共享：慢性咳嗽（>4 周）、抗菌药物与耐药边界、影像与内镜、营养与喂养"
          }
        ]
      },
      {
        "id": "PAN_D_FUNGAL_PN",
        "type": "Disease",
        "name": "真菌性肺炎",
        "summary": "真菌性肺炎多见于免疫功能受损、长期广谱抗菌药物或留置导管患儿；以侵袭性肺曲霉病为代表，诊断需结合宿主因素、影像和真菌学证据。",
        "goto": "D_FUNGAL_PN",
        "caption": "特殊病原 · 并发症",
        "group": "G4",
        "styleType": "HubG4",
        "attrs": [
          {
            "k": "英文",
            "v": "Fungal pneumonia"
          },
          {
            "k": "定位",
            "v": "免疫受损 × 持续发热 × 影像结节/空洞"
          },
          {
            "k": "所属主线",
            "v": "特殊病原与肺炎并发症"
          },
          {
            "k": "特异点",
            "v": "多见于免疫受损或结构性肺病儿童；抗真菌治疗与保护性护理是主线。"
          },
          {
            "k": "共同点",
            "v": "与 1 个病种共享：免疫低下与基础病高危"
          }
        ]
      },
      {
        "id": "PAN_D_LUNG_ABSCESS",
        "type": "Disease",
        "name": "肺脓肿",
        "summary": "肺脓肿是肺组织坏死液化形成的空洞性病变，常继发于细菌性肺炎或吸入；以抗生素为主，必要时经皮引流或手术。",
        "goto": "D_LUNG_ABSCESS",
        "caption": "特殊病原 · 并发症",
        "group": "G4",
        "styleType": "HubG4",
        "attrs": [
          {
            "k": "英文",
            "v": "Lung abscess"
          },
          {
            "k": "定位",
            "v": "坏死性感染 × 高热咳嗽 × 影像空洞"
          },
          {
            "k": "所属主线",
            "v": "特殊病原与肺炎并发症"
          },
          {
            "k": "特异点",
            "v": "肺脓腔形成；约 90% 可经系统抗感染吸收，失败者需影像引导下引流。"
          },
          {
            "k": "共同点",
            "v": "与 6 个病种共享：肺炎链球菌、脓胸 / 脓气胸 / 肺脓肿、抗菌药物与耐药边界、影像与内镜、免疫低下与基础病高危、营养与喂养"
          }
        ]
      },
      {
        "id": "PAN_D_PNEUMOTHORAX",
        "type": "Disease",
        "name": "气胸",
        "summary": "气胸是气体进入胸膜腔导致肺萎陷；儿童可继发于肺炎、哮喘、异物或机械通气，张力性气胸需紧急处理。",
        "goto": "D_PNEUMOTHORAX",
        "caption": "特殊病原 · 并发症",
        "group": "G4",
        "styleType": "HubG4",
        "attrs": [
          {
            "k": "英文",
            "v": "Pneumothorax"
          },
          {
            "k": "定位",
            "v": "突发呼吸困难 × 胸痛 × 影像确认"
          },
          {
            "k": "所属主线",
            "v": "特殊病原与肺炎并发症"
          },
          {
            "k": "特异点",
            "v": "胸膜腔积气；原发性多见于瘦高青春期男孩，非手术治疗复发率明显高于手术后。"
          },
          {
            "k": "共同点",
            "v": "与 3 个病种共享：脓胸 / 脓气胸 / 肺脓肿、氧疗与呼吸支持、影像与内镜"
          }
        ]
      },
      {
        "id": "SC_RSV",
        "type": "SharedConcept",
        "name": "呼吸道合胞病毒（RSV）",
        "summary": "RSV 是婴幼儿下呼吸道感染的首位病原，把社区获得性肺炎、毛细支气管炎与病毒性肺炎连在一起。",
        "details": [
          {
            "k": "好发年龄",
            "v": "≤3 岁，尤其≤6 月龄。",
            "quote": "≤3岁，尤其≤6月龄",
            "src": "REF-CAP2024",
            "page": 3
          },
          {
            "k": "病原占比",
            "v": "毛细支气管炎 80% 以上由呼吸道合胞病毒感染所致。",
            "quote": "毛细支气管炎80%以上由呼吸道合胞病毒感染所致",
            "src": "REF-NEB2012",
            "page": 2
          },
          {
            "k": "RSV 与下呼吸道",
            "v": "RSV 感染可导致婴幼儿下呼吸道疾病，包括毛细支气管炎。",
            "quote": "Respiratory syncytial virus (RSV) infection causes lower respiratory tract disease in infants, including bronchiolitis",
            "src": "REF-GINA2026",
            "page": 194
          }
        ],
        "kind": "PATHOGEN",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同病原"
          },
          {
            "k": "毛细支气管炎",
            "v": "共同病原"
          },
          {
            "k": "病毒性肺炎",
            "v": "共同病原"
          }
        ]
      },
      {
        "id": "SC_SP",
        "type": "SharedConcept",
        "name": "肺炎链球菌",
        "summary": "新生儿期以后各年龄段儿童肺炎最重要的细菌病原，贯穿 CAP、细菌性肺炎与肺脓肿。",
        "details": [
          {
            "k": "最重要细菌病原",
            "v": "肺炎链球菌是新生儿期以后各年龄段儿童肺炎最重要的细菌病原。",
            "quote": "是新生儿期以后各个年龄段儿童肺炎最重要的细菌病原。",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "首位病原",
            "v": "肺炎链球菌是新生儿期以后各年龄段儿童肺炎最重要的细菌病原。",
            "quote": "肺炎链球菌是新生儿期以后各个年龄段儿童肺炎最重要的细菌病原",
            "src": "REF-CAP2024"
          },
          {
            "k": "病原谱",
            "v": "原发肺脓肿可由革兰阳性球菌、革兰阴性杆菌、厌氧菌或真菌引起。",
            "quote": "Primary lung abscesses may be caused by gram-positive cocci (e.g., Streptococcus pneumoniae and Staphylococcus aureus), gram-negative bacilli (e.g., Pseudomonas aeruginosa and Klebsiella pneumoniae), anaerobic bacteria, or fungi.",
            "src": "REF-LUNG-ABSCESS2026"
          }
        ],
        "kind": "PATHOGEN",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同病原"
          },
          {
            "k": "细菌性肺炎",
            "v": "共同病原"
          },
          {
            "k": "肺脓肿",
            "v": "共同病原"
          }
        ]
      },
      {
        "id": "SC_MP",
        "type": "SharedConcept",
        "name": "肺炎支原体（MP）",
        "summary": "学龄期肺炎的重要非典型病原，与 CAP 的经验治疗选择直接相关。",
        "details": [
          {
            "k": "主要病原",
            "v": "肺炎支原体是我国主要的肺炎病原之一，检出率 8%~60%。",
            "quote": "MP是我国主要的肺炎病原之一，检出率8%~60%",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "MP 地位",
            "v": "MP 是我国主要肺炎病原之一，检出率 8%–60%，对大环内酯类耐药率高。",
            "quote": "MP 是我国主要的肺炎病原之一,检出率8%~60%,对大环内酯类抗菌药物耐药率高",
            "src": "REF-CAP2024"
          }
        ],
        "kind": "PATHOGEN",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同病原"
          },
          {
            "k": "支原体/衣原体肺炎",
            "v": "共同病原"
          }
        ]
      },
      {
        "id": "SC_ADV",
        "type": "SharedConcept",
        "name": "腺病毒",
        "summary": "CAP 的重要病毒病原，也是感染后闭塞性细支气管炎最常见的病原。",
        "details": [
          {
            "k": "临床特征",
            "v": "起病急，持续高热、咳嗽、喘息；肺部细湿啰音和（或）喘鸣音，重者呼吸困难。",
            "quote": "起病急，持续高热、咳嗽、喘息，肺部有细湿啰音和（或）喘鸣音，重者出现呼吸困难",
            "src": "REF-CAP2024",
            "page": 3
          },
          {
            "k": "首位病因",
            "v": "感染是儿童 BO 首位发病因素，PBO 最常见病原是腺病毒。",
            "quote": "感染是儿童BO的首位发病因素。PBO最常见的病原是腺病毒。",
            "src": "REF-BO2012",
            "page": 1,
            "verified": "page"
          }
        ],
        "kind": "PATHOGEN",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同病原"
          },
          {
            "k": "闭塞性细支气管炎（BO）",
            "v": "共同病原"
          }
        ]
      },
      {
        "id": "SC_BP",
        "type": "SharedConcept",
        "name": "百日咳鲍特菌",
        "summary": "CAP 与百日咳共同的病原；国内致病株对大环内酯类耐药常见。",
        "details": [
          {
            "k": "流行与耐药",
            "v": "国内婴儿百日咳报告病例数明显上升，致病株对大环内酯类药物耐药常见。",
            "quote": "国内婴儿百日咳报告病例数明显上升，且致病株对大环内酯类药物耐药常见",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "耐药",
            "v": "国内婴儿百日咳报告增加，致病株对大环内酯类耐药常见。",
            "quote": "近十年来,国内婴儿百日咳报告病例数明显上升,且致病株对大环内酯类药物耐药常见",
            "src": "REF-CAP2024"
          }
        ],
        "kind": "PATHOGEN",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同病原"
          },
          {
            "k": "百日咳",
            "v": "共同病原"
          }
        ]
      },
      {
        "id": "SC_VIRUS",
        "type": "SharedConcept",
        "name": "呼吸道病毒谱重叠",
        "summary": "鼻病毒、流感/副流感病毒、腺病毒等在上呼吸道感染、下呼吸道感染与喉炎之间重叠出现。",
        "details": [
          {
            "k": "病毒谱",
            "v": "鼻病毒最常见（30%–50%），其次为冠状病毒、RSV、副流感病毒、腺病毒等。",
            "quote": "病毒的病原学地位突出，其中以鼻病毒最常见（30%～50%）",
            "src": "REF-URI2013",
            "page": 1
          },
          {
            "k": "住院比例",
            "v": "住院肺炎患儿中病毒感染比例可达 46.9%–73%。",
            "quote": "在住院肺炎患儿中,病毒感染比例可达46.9%~73%",
            "src": "REF-CAP2024"
          },
          {
            "k": "病原",
            "v": "约 75% 的感染由副流感病毒引起。",
            "quote": "75% of infections are caused by parainfluenza virus.",
            "src": "REF-CROUP2014"
          }
        ],
        "kind": "PATHOGEN",
        "attrs": [
          {
            "k": "急性上呼吸道感染",
            "v": "共同病原"
          },
          {
            "k": "病毒性肺炎",
            "v": "共同病原"
          },
          {
            "k": "急性喉炎",
            "v": "共同病原"
          },
          {
            "k": "社区获得性肺炎",
            "v": "共同病原"
          }
        ]
      },
      {
        "id": "SC_COUGH",
        "type": "SharedConcept",
        "name": "咳嗽",
        "summary": "儿童呼吸系统疾病最常见的症状之一，从普通感冒到慢性咳嗽都绕不开。",
        "details": [
          {
            "k": "症状地位",
            "v": "咳嗽是儿童呼吸系统疾病最常见的症状之一。",
            "quote": "咳嗽是儿童呼吸系统疾病最常见的症状之一",
            "src": "REF-CC2008",
            "page": 1,
            "verified": "page"
          },
          {
            "k": "主要症状",
            "v": "发热和咳嗽是肺炎的主要症状。",
            "quote": "发热和咳嗽是肺炎的主要症状",
            "src": "REF-CAP2024",
            "page": 2
          },
          {
            "k": "咳嗽病程",
            "v": "急性咳嗽可持续 3–4 周。",
            "quote": "the usual course of acute cough (lasts up to 3 or 4 weeks)",
            "src": "REF-NICE-NG120",
            "page": 6
          }
        ],
        "kind": "SIGN",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同表现"
          },
          {
            "k": "急性上呼吸道感染",
            "v": "共同表现"
          },
          {
            "k": "急性支气管炎",
            "v": "共同表现"
          },
          {
            "k": "毛细支气管炎",
            "v": "共同表现"
          },
          {
            "k": "支气管哮喘",
            "v": "共同表现"
          },
          {
            "k": "慢性咳嗽",
            "v": "共同表现"
          }
        ]
      },
      {
        "id": "SC_WHEEZE",
        "type": "SharedConcept",
        "name": "喘息",
        "summary": "婴幼儿首次喘息多为毛细支气管炎，需与哮喘鉴别；是横跨感染性与慢性病种的共同主诉。",
        "details": [
          {
            "k": "典型表现",
            "v": "反复发作的喘息、气促、胸闷、咳嗽，夜间或清晨加重。",
            "quote": "出现反复发作的喘息、气促、胸闷、咳嗽等症状,常在夜间和(或)清晨发作或加剧",
            "src": "REF-ASTHMA2004",
            "page": 1
          },
          {
            "k": "与哮喘鉴别",
            "v": "12 月龄前首次喘息通常由毛细支气管炎引起，不是哮喘。",
            "quote": "A first episode of wheezing before age 12 months is usually due to bronchiolitis, not asthma.",
            "src": "REF-GINA2026",
            "page": 199
          },
          {
            "k": "伴喘息",
            "v": "伴喘息的急性支气管炎/肺炎是雾化治疗讨论的情形之一。",
            "quote": "伴喘息的急性支气管炎/肺炎",
            "src": "REF-NEB2012",
            "page": 3
          }
        ],
        "kind": "SIGN",
        "attrs": [
          {
            "k": "急性支气管炎",
            "v": "共同表现"
          },
          {
            "k": "毛细支气管炎",
            "v": "共同表现"
          },
          {
            "k": "支气管哮喘",
            "v": "共同表现"
          },
          {
            "k": "闭塞性细支气管炎（BO）",
            "v": "共同表现"
          }
        ]
      },
      {
        "id": "SC_UPPER",
        "type": "SharedConcept",
        "name": "上气道梗阻",
        "summary": "喉软化、睡眠呼吸障碍、喉炎与气道异物共享同一解剖通路：上气道阻塞。",
        "details": [
          {
            "k": "定义",
            "v": "吸气时声门上软组织向声门塌陷，造成间歇性气流受阻和吸气性喉鸣。",
            "quote": "喉软化症是以吸气时声门上区软组织向声门塌陷导致间歇性气流受阻,进而产生以吸气性喉喘鸣和上气道梗阻为主要表现的临床病理现象。",
            "src": "REF-LARYNGO2020"
          },
          {
            "k": "病因框架",
            "v": "打鼾和上气道阻塞是无合并症儿童 SDB 的核心。",
            "quote": "Breathing abnormalities related to snoring and upper airway obstruction that are found in otherwise typically developing children",
            "src": "REF-BTS-SDB2023",
            "page": 13
          },
          {
            "k": "定义",
            "v": "喉炎是上气道梗阻的表现，由喉、气管和支气管肿胀引起，导致吸气性喉鸣和犬吠样咳嗽。",
            "quote": "Croup is a manifestation of upper airway obstruction resulting from swelling of the larynx, trachea, and bronchi, leading to inspiratory stridor and a barking cough.",
            "src": "REF-CROUP2018"
          }
        ],
        "kind": "SIGN",
        "attrs": [
          {
            "k": "喉软化",
            "v": "共同机制"
          },
          {
            "k": "儿童睡眠呼吸障碍（SDB）",
            "v": "共同机制"
          },
          {
            "k": "急性喉炎",
            "v": "共同机制"
          },
          {
            "k": "气道异物",
            "v": "共同机制"
          }
        ]
      },
      {
        "id": "SC_CHCOUGH",
        "type": "SharedConcept",
        "name": "慢性咳嗽（>4 周）",
        "summary": "咳嗽超过 4 周即进入慢性咳嗽鉴别路径，牵出哮喘、感染后咳嗽、气道异物与肺结核。",
        "details": [
          {
            "k": "定义",
            "v": "咳嗽症状持续超过 4 周称为慢性咳嗽。",
            "quote": "咳嗽症状持续>4周称为慢性咳嗽",
            "src": "REF-CC2008",
            "page": 1
          },
          {
            "k": "定义",
            "v": "PBB 是学龄前儿童慢性湿咳的常见原因，通常 2 周规范口服抗生素后缓解。",
            "quote": "Protracted bacterial bronchitis (PBB) is a common cause of chronic wet cough in preschool children with no symptoms or signs of other specific causes, and resolution usually follows a 2-week course of an appropriate oral antibiotic.",
            "src": "REF-PBB2020"
          },
          {
            "k": "诊断线索",
            "v": "持续咳嗽超过 4 周，夜间或清晨发作，运动、冷空气后加重。",
            "quote": "持续咳嗽>4周，常在夜间和(或)清晨发作，运动、遇冷空气后咳嗽加重",
            "src": "REF-CC2008",
            "page": 2,
            "verified": "page"
          },
          {
            "k": "支气管异物",
            "v": "支气管异物症状可很轻，常表现为单侧喘鸣和呼吸音减低。",
            "quote": "Bronchial foreign bodies may produce minimal symptoms; unilateral whizzing and decreasing breath sound unilaterally are usually seen",
            "src": "REF-FOREIGN-BODY2023"
          }
        ],
        "kind": "SIGN",
        "attrs": [
          {
            "k": "慢性咳嗽",
            "v": "共同主诉"
          },
          {
            "k": "迁延性细菌性支气管炎",
            "v": "共同主诉"
          },
          {
            "k": "支气管扩张",
            "v": "共同主诉"
          },
          {
            "k": "支气管哮喘",
            "v": "需鉴别"
          },
          {
            "k": "百日咳",
            "v": "需鉴别"
          },
          {
            "k": "气道异物",
            "v": "需鉴别"
          },
          {
            "k": "肺结核",
            "v": "需鉴别"
          }
        ]
      },
      {
        "id": "SC_PBBBR",
        "type": "SharedConcept",
        "name": "迁延性支气管炎 → 支气管扩张",
        "summary": "反复迁延性细菌性支气管炎与流感嗜血杆菌下气道感染，是支气管扩张的已知危险因素。",
        "details": [
          {
            "k": "支扩风险",
            "v": "反复 PBB（>3 次/年）和下气道流感嗜血杆菌感染是支气管扩张的重要危险因素。",
            "quote": "recurrent PBB (>3 episodes/years) and the presence of H. influenzae infection in the lower airways seem to be significant risk factors to develop bronchiectasis.",
            "src": "REF-PBB2020"
          },
          {
            "k": "常见病原",
            "v": "流感嗜血杆菌是儿童支气管扩张下气道最常见的细菌病原。",
            "quote": "H. influenzae is consistently the most common bacterial pathogen isolated from the lower airways of children with bronchiectasis",
            "src": "REF-BRONCHIECTASIS2024"
          }
        ],
        "kind": "COMP",
        "attrs": [
          {
            "k": "迁延性细菌性支气管炎",
            "v": "病程演变"
          },
          {
            "k": "支气管扩张",
            "v": "病程演变"
          }
        ]
      },
      {
        "id": "SC_EMPYEMA",
        "type": "SharedConcept",
        "name": "脓胸 / 脓气胸 / 肺脓肿",
        "summary": "细菌性肺炎、肺脓肿与气胸共享同一组化脓性胸膜腔并发症。",
        "details": [
          {
            "k": "呼吸系统并发症谱",
            "v": "包括胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞及急性呼吸衰竭等。",
            "quote": "呼吸系统并发症：胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞以及急性呼吸衰竭等",
            "src": "REF-CAP2024",
            "page": 3
          },
          {
            "k": "呼吸系统并发症",
            "v": "胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞及急性呼吸衰竭。",
            "quote": "胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞以及急性呼吸衰竭等",
            "src": "REF-CAP2024"
          },
          {
            "k": "局部并发症",
            "v": "未及时治疗可导致脓胸、脓气胸或气胸。",
            "quote": "If not treated appropriately, a lung abscess can lead to empyema, pyothorax, or pneumothorax.",
            "src": "REF-LUNG-ABSCESS2026"
          }
        ],
        "kind": "COMP",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同并发症"
          },
          {
            "k": "细菌性肺炎",
            "v": "共同并发症"
          },
          {
            "k": "肺脓肿",
            "v": "共同并发症"
          },
          {
            "k": "气胸",
            "v": "共同并发症"
          }
        ]
      },
      {
        "id": "SC_O2",
        "type": "SharedConcept",
        "name": "氧疗与呼吸支持",
        "summary": "几乎所有呼吸病种的共同护理主线：按指征给氧、监测血氧、家庭氧疗指导。",
        "details": [
          {
            "k": "目标血氧",
            "v": "使 SaO2 维持在 0.92 以上。",
            "quote": "使SaO2维持在0.92以上",
            "src": "REF-CAP2007B"
          },
          {
            "k": "氧疗目标",
            "v": "对持续低氧血症患儿应提供氧疗，使血氧饱和度达到 94% 以上。",
            "quote": "对持续存在低氧血症的患儿应提供氧疗，使血氧饱和度达到94%以上。",
            "src": "REF-BO2012",
            "page": 3,
            "verified": "page"
          },
          {
            "k": "氧疗目标",
            "v": "所有危重哮喘患儿均存在低氧血症，需湿化高浓度氧，维持氧饱和度 ≥0.95。",
            "quote": "所有危重哮喘患儿均存在低氧血症,需用密闭面罩或双鼻导管提供高浓度湿化氧气,以维持氧饱和度≥0.95",
            "src": "REF-ASTHMA-SEVERE2004",
            "page": 2
          },
          {
            "k": "氧疗",
            "v": "低氧应及时氧疗，保证氧合。",
            "quote": "In cases with hypoxia, oxygen therapy should be promptly administered to ensure adequate oxygenation.",
            "src": "REF-PERTUSSIS2024"
          }
        ],
        "kind": "CARE",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同护理"
          },
          {
            "k": "毛细支气管炎",
            "v": "共同护理"
          },
          {
            "k": "支气管哮喘",
            "v": "共同护理"
          },
          {
            "k": "闭塞性细支气管炎（BO）",
            "v": "共同护理"
          },
          {
            "k": "病毒性肺炎",
            "v": "共同护理"
          },
          {
            "k": "气胸",
            "v": "共同护理"
          },
          {
            "k": "百日咳",
            "v": "共同护理"
          }
        ]
      },
      {
        "id": "SC_NEB",
        "type": "SharedConcept",
        "name": "雾化吸入",
        "summary": "祛痰、高渗盐水、支气管舒张剂与喉炎急救都靠雾化完成，是最常见的共同操作。",
        "details": [
          {
            "k": "雾化目的",
            "v": "雾化吸入袪痰药物有利于痰液排出。",
            "quote": "雾化吸入袪痰药物有利于痰液排出",
            "src": "REF-NEB2012",
            "page": 2
          },
          {
            "k": "证据与方案",
            "v": "3% 高渗盐水可缩短住院时间并降低症状评分严重度。",
            "quote": "3%高渗盐水能有效缩短急性毛细支气管炎患儿住院时间，有效降低毛细支气管炎患儿临床症状评分的严重度。",
            "src": "REF-NEB2012",
            "page": 2
          },
          {
            "k": "雾化",
            "v": "中重度喉炎加用雾化肾上腺素可改善症状、缩短住院。",
            "quote": "In patients with moderate to severe croup, the addition of nebulized epinephrine improves symptoms and reduces length of hospitalization.",
            "src": "REF-CROUP2018"
          },
          {
            "k": "对症处理",
            "v": "发热、咳嗽咯痰可酌情退热、祛痰；喘息时雾化沙丁胺醇或特布他林联合异丙托溴铵。",
            "quote": "对于发热、咳嗽咯痰患儿，可酌情给予退热、祛痰治疗；喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵（B）。",
            "src": "REF-CAP2024",
            "page": 6
          }
        ],
        "kind": "CARE",
        "attrs": [
          {
            "k": "急性支气管炎",
            "v": "共同护理"
          },
          {
            "k": "毛细支气管炎",
            "v": "共同护理"
          },
          {
            "k": "急性喉炎",
            "v": "共同护理"
          },
          {
            "k": "社区获得性肺炎",
            "v": "共同护理"
          },
          {
            "k": "支气管哮喘",
            "v": "共同护理"
          }
        ]
      },
      {
        "id": "SC_FAMILY",
        "type": "SharedConcept",
        "name": "家庭照护与就医信号",
        "summary": "多数病种以家庭管理为主：家长能否识别危险信号、能否正确用药，决定转归。",
        "details": [
          {
            "k": "家庭治疗条件",
            "v": "家长须有 CAP 护理、病情观察的知识。",
            "quote": "家庭治疗的基本条件是家长须有CAP护理、病情观察的知识",
            "src": "REF-CAP2007B"
          },
          {
            "k": "安全信息",
            "v": "家长需知道预期病程与需要立即求助的信号。",
            "quote": "Parents and carers of children with bronchiolitis are given key safety information about what to expect and when to be concerned if caring for the child at home.",
            "src": "REF-NICE-QS122",
            "page": 9
          },
          {
            "k": "行动计划",
            "v": "提供书面哮喘行动计划，帮助患者/照护者识别并应对症状加重。",
            "quote": "Provide a written asthma action plan (Box 9-2, p.174) so the patient/caregiver knows how to recognize and respond if symptoms worsen.",
            "src": "REF-GINA2026",
            "page": 37
          }
        ],
        "kind": "CARE",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同护理"
          },
          {
            "k": "毛细支气管炎",
            "v": "共同护理"
          },
          {
            "k": "急性上呼吸道感染",
            "v": "共同护理"
          },
          {
            "k": "支气管哮喘",
            "v": "共同护理"
          },
          {
            "k": "喉软化",
            "v": "共同护理"
          },
          {
            "k": "百日咳",
            "v": "共同护理"
          },
          {
            "k": "迁延性细菌性支气管炎",
            "v": "共同护理"
          }
        ]
      },
      {
        "id": "SC_ABX",
        "type": "SharedConcept",
        "name": "抗菌药物与耐药边界",
        "summary": "经验用药的适应证、疗程与年龄限制，是感染类病种共同的处方边界。",
        "details": [
          {
            "k": "抗菌指征",
            "v": "抗菌药物只用于细菌、肺炎支原体和衣原体肺炎等，单纯病毒性肺炎无使用指征。",
            "quote": "抗菌药物治疗应限于细菌、MP和衣原体肺炎等，单纯病毒性肺炎无使用抗菌药物指征。",
            "src": "REF-CAP2024",
            "page": 6
          },
          {
            "k": "抗菌药物疗效",
            "v": "抗菌药物不能改善急性支气管炎患者的整体临床状况。",
            "quote": "antibiotics do not improve the overall clinical condition of people with acute bronchitis",
            "src": "REF-NICE-NG120"
          },
          {
            "k": "证据",
            "v": "≤14 岁慢性湿咳儿童，规范抗生素可提高咳嗽缓解率。",
            "quote": "high-quality evidence in children aged ≤ 14 years with chronic (> 4 weeks' duration) wet/productive cough that using appropriate antibiotics improves cough resolution",
            "src": "REF-PBB2017"
          },
          {
            "k": "常用药物",
            "v": "常用药物为异烟肼、利福平、吡嗪酰胺、乙胺丁醇。",
            "quote": "The most common antibiotics used are: rifampicin isoniazid pyrazinamide ethambutol.",
            "src": "REF-TB-WHO2026"
          }
        ],
        "kind": "CHECK",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同治疗"
          },
          {
            "k": "细菌性肺炎",
            "v": "共同治疗"
          },
          {
            "k": "支原体/衣原体肺炎",
            "v": "共同治疗"
          },
          {
            "k": "百日咳",
            "v": "共同治疗"
          },
          {
            "k": "迁延性细菌性支气管炎",
            "v": "共同治疗"
          },
          {
            "k": "支气管扩张",
            "v": "共同治疗"
          },
          {
            "k": "肺脓肿",
            "v": "共同治疗"
          },
          {
            "k": "肺结核",
            "v": "共同治疗"
          },
          {
            "k": "急性支气管炎",
            "v": "用药边界"
          }
        ]
      },
      {
        "id": "SC_IMAGING",
        "type": "SharedConcept",
        "name": "影像与内镜",
        "summary": "胸部 X 线、CT 与支气管镜是呼吸病种共同的确认手段，各自有明确的使用边界。",
        "details": [
          {
            "k": "拍片指征",
            "v": "轻度无合并症的急性下呼吸道感染患儿不必常规拍摄胸片。",
            "quote": "对轻度无合并症的急性下呼吸道感染患儿不必常规拍摄胸片",
            "src": "REF-CAP2007A"
          },
          {
            "k": "胸片",
            "v": "胸片是首选影像，可帮助确认但不能排除异物。",
            "quote": "the first diagnostic procedure is chest radiography which can help confirm the diagnosis but not rule it out as a possibility.",
            "src": "REF-FOREIGN-BODY2023"
          },
          {
            "k": "影像征象",
            "v": "HRCT 显示马赛克灌注征、支气管扩张、支气管壁增厚。",
            "quote": "胸部HRCT显示马赛克灌注征、支气管扩张、支气管壁增厚",
            "src": "REF-BO2012",
            "page": 2,
            "verified": "page"
          },
          {
            "k": "Xpert Ultra",
            "v": "Xpert Ultra 被推荐作为疑似儿童结核的初始诊断试验，也可用于粪便标本。",
            "quote": "The Xpert Ultra assay is now recommended as the initial diagnostic test for TB in children with presumed TB and can also be used on stool samples.",
            "src": "REF-TB-REVIEW2023"
          }
        ],
        "kind": "CHECK",
        "attrs": [
          {
            "k": "社区获得性肺炎",
            "v": "共同检查"
          },
          {
            "k": "肺脓肿",
            "v": "共同检查"
          },
          {
            "k": "气胸",
            "v": "共同检查"
          },
          {
            "k": "气道异物",
            "v": "共同检查"
          },
          {
            "k": "闭塞性细支气管炎（BO）",
            "v": "共同检查"
          },
          {
            "k": "支气管扩张",
            "v": "共同检查"
          },
          {
            "k": "肺结核",
            "v": "共同检查"
          },
          {
            "k": "慢性咳嗽",
            "v": "共同检查"
          }
        ]
      },
      {
        "id": "SC_IMMUNO",
        "type": "SharedConcept",
        "name": "免疫低下与基础病高危",
        "summary": "免疫受损与结构性肺病儿童在多个病种中共属高危人群，是护理评估的固定入口。",
        "details": [
          {
            "k": "高危宿主",
            "v": "血液肿瘤、既往器官移植和其他原发/获得性免疫缺陷是儿童 IPA 的危险因素。",
            "quote": "Haematological malignancies, previous organ transplant and other primary or acquired immunodeficiency were identified as risk factors for IPA in children.",
            "src": "REF-FUNGAL2023"
          },
          {
            "k": "年龄与基础病",
            "v": "年龄<2 月龄、早产、先天性心脏病、支气管肺发育不良等是重症肺炎危险因素。",
            "quote": "发生重症肺炎的危险因素（B）：（1）年龄<2月龄；（2）有基础疾病包括早产儿、先天性心脏病、支气管肺发育不良",
            "src": "REF-CAP2024",
            "page": 5
          }
        ],
        "kind": "RISK",
        "attrs": [
          {
            "k": "真菌性肺炎",
            "v": "高危宿主"
          },
          {
            "k": "社区获得性肺炎",
            "v": "高危宿主"
          },
          {
            "k": "肺脓肿",
            "v": "高危宿主"
          },
          {
            "k": "细菌性肺炎",
            "v": "高危宿主"
          }
        ]
      },
      {
        "id": "SC_NUTR",
        "type": "SharedConcept",
        "name": "营养与喂养",
        "summary": "摄入不足与能量消耗增加同时出现时，喂养困难与脱水是最早的护理信号。",
        "details": [
          {
            "k": "评估要点",
            "v": "吃奶量、湿尿布与精神反应是家庭观察重点。",
            "quote": "not taking in enough feeds (half to three quarters of normal, or no wet nappy for 12 hours) – these are signs they might be dehydrated",
            "src": "REF-NICE-QS122",
            "page": 11
          },
          {
            "k": "营养风险",
            "v": "BO 患儿能量消耗增加，需要足够热卡和能量支持，以保证正常生长发育及免疫功能。",
            "quote": "BO患儿的能量消耗增加，需要给予足够热卡和能量支持，以保证机体正常的生长发育及免疫功能",
            "src": "REF-BO2012",
            "page": 3,
            "verified": "page"
          },
          {
            "k": "鼻饲",
            "v": "婴儿可鼻饲以防止误吸和吸入性肺炎。",
            "quote": "Nasal feeding may be employed to prevent aspiration and minimize the risk of aspiration pneumonia in infants.",
            "src": "REF-PERTUSSIS2024"
          }
        ],
        "kind": "CARE",
        "attrs": [
          {
            "k": "毛细支气管炎",
            "v": "共同护理"
          },
          {
            "k": "闭塞性细支气管炎（BO）",
            "v": "共同护理"
          },
          {
            "k": "肺脓肿",
            "v": "共同护理"
          },
          {
            "k": "百日咳",
            "v": "共同护理"
          },
          {
            "k": "肺结核",
            "v": "共同护理"
          }
        ]
      },
      {
        "id": "SC_FOREIGN",
        "type": "SharedConcept",
        "name": "气道异物与单侧喘鸣",
        "summary": "单侧喘鸣与呼吸音减弱既可能是异物，也可能被误当作支气管炎或哮喘。",
        "details": [
          {
            "k": "支气管异物",
            "v": "支气管异物症状可很轻，常表现为单侧喘鸣和呼吸音减低。",
            "quote": "Bronchial foreign bodies may produce minimal symptoms; unilateral whizzing and decreasing breath sound unilaterally are usually seen",
            "src": "REF-FOREIGN-BODY2023"
          },
          {
            "k": "正常胸片",
            "v": "约 50% 气管异物、25% 支气管异物胸片可正常。",
            "quote": "scans are normal in about 50% of tracheal inhalation cases, and in 25% of bronchial inhalation",
            "src": "REF-FOREIGN-BODY2023"
          },
          {
            "k": "SABA 试验",
            "v": "有反复喘息症状的患儿，可考虑 SABA 吸入治疗。",
            "quote": "有反复喘息症状的患儿，可以考虑使用SABA 吸入治疗",
            "src": "REF-NEB2012",
            "page": 2
          }
        ],
        "kind": "SIGN",
        "attrs": [
          {
            "k": "气道异物",
            "v": "急症主线"
          },
          {
            "k": "慢性咳嗽",
            "v": "需鉴别"
          },
          {
            "k": "急性支气管炎",
            "v": "需鉴别"
          }
        ]
      }
    ],
    "edges": [
      {
        "source": "PAN_ROOT",
        "target": "PAN_G1",
        "type": "TREE",
        "label": "主线"
      },
      {
        "source": "PAN_G1",
        "target": "PAN_D_URI",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G1",
        "target": "PAN_D_LARYNGITIS",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G1",
        "target": "PAN_D_LARYNGOMALACIA",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G1",
        "target": "PAN_D_FOREIGN_BODY",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G1",
        "target": "PAN_D_SDB",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_ROOT",
        "target": "PAN_G2",
        "type": "TREE",
        "label": "主线"
      },
      {
        "source": "PAN_G2",
        "target": "PAN_D_CAP",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G2",
        "target": "PAN_D_BRON",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G2",
        "target": "PAN_D_BCH",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G2",
        "target": "PAN_D_VIRAL_PN",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G2",
        "target": "PAN_D_BACTERIAL_PN",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G2",
        "target": "PAN_D_ATYPICAL_PN",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G2",
        "target": "PAN_D_PERTUSSIS",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_ROOT",
        "target": "PAN_G3",
        "type": "TREE",
        "label": "主线"
      },
      {
        "source": "PAN_G3",
        "target": "PAN_D_ASTHMA",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G3",
        "target": "PAN_D_CC",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G3",
        "target": "PAN_D_BO",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G3",
        "target": "PAN_D_PBB",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G3",
        "target": "PAN_D_BRONCHIECTASIS",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_ROOT",
        "target": "PAN_G4",
        "type": "TREE",
        "label": "主线"
      },
      {
        "source": "PAN_G4",
        "target": "PAN_D_TB",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G4",
        "target": "PAN_D_FUNGAL_PN",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G4",
        "target": "PAN_D_LUNG_ABSCESS",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "PAN_G4",
        "target": "PAN_D_PNEUMOTHORAX",
        "type": "TREE",
        "label": "病种"
      },
      {
        "source": "SC_RSV",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_RSV",
        "target": "PAN_D_BCH",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_RSV",
        "target": "PAN_D_VIRAL_PN",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_SP",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_SP",
        "target": "PAN_D_BACTERIAL_PN",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_SP",
        "target": "PAN_D_LUNG_ABSCESS",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_MP",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_MP",
        "target": "PAN_D_ATYPICAL_PN",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_ADV",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_ADV",
        "target": "PAN_D_BO",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_BP",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_BP",
        "target": "PAN_D_PERTUSSIS",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_VIRUS",
        "target": "PAN_D_URI",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_VIRUS",
        "target": "PAN_D_VIRAL_PN",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_VIRUS",
        "target": "PAN_D_LARYNGITIS",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_VIRUS",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同病原"
      },
      {
        "source": "SC_COUGH",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_COUGH",
        "target": "PAN_D_URI",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_COUGH",
        "target": "PAN_D_BRON",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_COUGH",
        "target": "PAN_D_BCH",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_COUGH",
        "target": "PAN_D_ASTHMA",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_COUGH",
        "target": "PAN_D_CC",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_WHEEZE",
        "target": "PAN_D_BRON",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_WHEEZE",
        "target": "PAN_D_BCH",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_WHEEZE",
        "target": "PAN_D_ASTHMA",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_WHEEZE",
        "target": "PAN_D_BO",
        "type": "COMMON",
        "label": "共同表现"
      },
      {
        "source": "SC_UPPER",
        "target": "PAN_D_LARYNGOMALACIA",
        "type": "COMMON",
        "label": "共同机制"
      },
      {
        "source": "SC_UPPER",
        "target": "PAN_D_SDB",
        "type": "COMMON",
        "label": "共同机制"
      },
      {
        "source": "SC_UPPER",
        "target": "PAN_D_LARYNGITIS",
        "type": "COMMON",
        "label": "共同机制"
      },
      {
        "source": "SC_UPPER",
        "target": "PAN_D_FOREIGN_BODY",
        "type": "COMMON",
        "label": "共同机制"
      },
      {
        "source": "SC_CHCOUGH",
        "target": "PAN_D_CC",
        "type": "COMMON",
        "label": "共同主诉"
      },
      {
        "source": "SC_CHCOUGH",
        "target": "PAN_D_PBB",
        "type": "COMMON",
        "label": "共同主诉"
      },
      {
        "source": "SC_CHCOUGH",
        "target": "PAN_D_BRONCHIECTASIS",
        "type": "COMMON",
        "label": "共同主诉"
      },
      {
        "source": "SC_CHCOUGH",
        "target": "PAN_D_ASTHMA",
        "type": "COMMON",
        "label": "需鉴别"
      },
      {
        "source": "SC_CHCOUGH",
        "target": "PAN_D_PERTUSSIS",
        "type": "COMMON",
        "label": "需鉴别"
      },
      {
        "source": "SC_CHCOUGH",
        "target": "PAN_D_FOREIGN_BODY",
        "type": "COMMON",
        "label": "需鉴别"
      },
      {
        "source": "SC_CHCOUGH",
        "target": "PAN_D_TB",
        "type": "COMMON",
        "label": "需鉴别"
      },
      {
        "source": "SC_PBBBR",
        "target": "PAN_D_PBB",
        "type": "COMMON",
        "label": "病程演变"
      },
      {
        "source": "SC_PBBBR",
        "target": "PAN_D_BRONCHIECTASIS",
        "type": "COMMON",
        "label": "病程演变"
      },
      {
        "source": "SC_EMPYEMA",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同并发症"
      },
      {
        "source": "SC_EMPYEMA",
        "target": "PAN_D_BACTERIAL_PN",
        "type": "COMMON",
        "label": "共同并发症"
      },
      {
        "source": "SC_EMPYEMA",
        "target": "PAN_D_LUNG_ABSCESS",
        "type": "COMMON",
        "label": "共同并发症"
      },
      {
        "source": "SC_EMPYEMA",
        "target": "PAN_D_PNEUMOTHORAX",
        "type": "COMMON",
        "label": "共同并发症"
      },
      {
        "source": "SC_O2",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_O2",
        "target": "PAN_D_BCH",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_O2",
        "target": "PAN_D_ASTHMA",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_O2",
        "target": "PAN_D_BO",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_O2",
        "target": "PAN_D_VIRAL_PN",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_O2",
        "target": "PAN_D_PNEUMOTHORAX",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_O2",
        "target": "PAN_D_PERTUSSIS",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NEB",
        "target": "PAN_D_BRON",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NEB",
        "target": "PAN_D_BCH",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NEB",
        "target": "PAN_D_LARYNGITIS",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NEB",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NEB",
        "target": "PAN_D_ASTHMA",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FAMILY",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FAMILY",
        "target": "PAN_D_BCH",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FAMILY",
        "target": "PAN_D_URI",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FAMILY",
        "target": "PAN_D_ASTHMA",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FAMILY",
        "target": "PAN_D_LARYNGOMALACIA",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FAMILY",
        "target": "PAN_D_PERTUSSIS",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FAMILY",
        "target": "PAN_D_PBB",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_BACTERIAL_PN",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_ATYPICAL_PN",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_PERTUSSIS",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_PBB",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_BRONCHIECTASIS",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_LUNG_ABSCESS",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_TB",
        "type": "COMMON",
        "label": "共同治疗"
      },
      {
        "source": "SC_ABX",
        "target": "PAN_D_BRON",
        "type": "COMMON",
        "label": "用药边界"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_LUNG_ABSCESS",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_PNEUMOTHORAX",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_FOREIGN_BODY",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_BO",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_BRONCHIECTASIS",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_TB",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMAGING",
        "target": "PAN_D_CC",
        "type": "COMMON",
        "label": "共同检查"
      },
      {
        "source": "SC_IMMUNO",
        "target": "PAN_D_FUNGAL_PN",
        "type": "COMMON",
        "label": "高危宿主"
      },
      {
        "source": "SC_IMMUNO",
        "target": "PAN_D_CAP",
        "type": "COMMON",
        "label": "高危宿主"
      },
      {
        "source": "SC_IMMUNO",
        "target": "PAN_D_LUNG_ABSCESS",
        "type": "COMMON",
        "label": "高危宿主"
      },
      {
        "source": "SC_IMMUNO",
        "target": "PAN_D_BACTERIAL_PN",
        "type": "COMMON",
        "label": "高危宿主"
      },
      {
        "source": "SC_NUTR",
        "target": "PAN_D_BCH",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NUTR",
        "target": "PAN_D_BO",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NUTR",
        "target": "PAN_D_LUNG_ABSCESS",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NUTR",
        "target": "PAN_D_PERTUSSIS",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_NUTR",
        "target": "PAN_D_TB",
        "type": "COMMON",
        "label": "共同护理"
      },
      {
        "source": "SC_FOREIGN",
        "target": "PAN_D_FOREIGN_BODY",
        "type": "COMMON",
        "label": "急症主线"
      },
      {
        "source": "SC_FOREIGN",
        "target": "PAN_D_CC",
        "type": "COMMON",
        "label": "需鉴别"
      },
      {
        "source": "SC_FOREIGN",
        "target": "PAN_D_BRON",
        "type": "COMMON",
        "label": "需鉴别"
      }
    ]
  },
  "diseases": [
    {
      "id": "D_CAP",
      "name": "社区获得性肺炎",
      "en": "Community-acquired pneumonia",
      "tagline": "疾病 × 护理 × 指南",
      "summary": "从症状识别到病原判断，从护理评估到治疗用药，每一条要点都能落到指南原文与逐字引文。",
      "core": {
        "Pathogen": "P_SP",
        "SymptomSign": "S_FEVER",
        "Exam": "E_CXR",
        "NursingAssessment": "NA_SEVERITY",
        "NursingMeasure": "NM_SYMPTOM",
        "Treatment": "T_ABX",
        "Drug": "M_AMOX",
        "Complication": "C_EFFUSION",
        "Prevention": "CAP_PR_GENERAL",
        "Cause": "CAP_C_HIGH_RISK"
      },
      "coreList": [
        "CAT_CAP_DIAGNOSIS",
        "CAT_CAP_DEF",
        "CAT_CAP_PATHOGEN",
        "CAT_CAP_ANATOMY",
        "CAT_CAP_DRUG",
        "CAT_CAP_NURSING",
        "CAT_CAP_SEVERITY",
        "CAT_CAP_COMPLICATION",
        "CAT_CAP_PREVENTION"
      ],
      "path": [
        {
          "stage": "① 识别症状",
          "note": "从一个主诉出发，先分清哪些表现提示肺炎、哪些提示重症。",
          "nodes": [
            "S_FEVER",
            "S_COUGH",
            "S_TACHYPNEA",
            "S_RETRACTION",
            "S_CRACKLES",
            "S_RESTLESS"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再按年龄想到可能的病原。",
          "nodes": [
            "D_CAP",
            "P_SP",
            "P_MP",
            "P_CT",
            "P_RSV",
            "P_SA",
            "CAP_C_COINFECTION",
            "CAP_C_HIGH_RISK"
          ]
        },
        {
          "stage": "③ 护理评估",
          "note": "呼吸与氧合、体温、家庭照护能力与严重度/住院指征一起评估。",
          "nodes": [
            "NA_RESP",
            "NA_TEMP",
            "NA_FAMILY",
            "E_SPO2",
            "NA_SEVERITY"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与雾化、补液等护理措施一起看。",
          "nodes": [
            "T_ABX",
            "T_ANTIPY",
            "M_AMOX",
            "M_AZITHRO",
            "M_PARA",
            "M_IBU",
            "NM_O2",
            "NM_FEVER",
            "NM_FLUID",
            "NM_SYMPTOM",
            "NM_NUTRITION"
          ]
        },
        {
          "stage": "⑤ 病例复盘与出院宣教",
          "note": "回到并发症、随访与预防，完成一次病例闭环。",
          "nodes": [
            "C_EFFUSION",
            "C_ATELECTASIS",
            "PR_VACCINE",
            "NM_CHESTPT",
            "CAP_PR_GENERAL"
          ]
        }
      ],
      "members": [
        "D_CAP",
        "P_SP",
        "P_MP",
        "P_CT",
        "S_FEVER",
        "S_COUGH",
        "S_TACHYPNEA",
        "S_RETRACTION",
        "S_CRACKLES",
        "S_RESTLESS",
        "E_LAB",
        "E_PATH",
        "E_CXR",
        "E_SPO2",
        "NA_RESP",
        "NA_TEMP",
        "NA_FAMILY",
        "NM_O2",
        "NM_FEVER",
        "NM_FLUID",
        "NM_CHESTPT",
        "T_ABX",
        "T_ANTIPY",
        "M_AMOX",
        "M_AZITHRO",
        "M_PARA",
        "M_IBU",
        "C_EFFUSION",
        "C_ATELECTASIS",
        "PR_VACCINE",
        "NA_SEVERITY",
        "NM_SYMPTOM",
        "NM_NUTRITION",
        "CAP_C_COINFECTION",
        "CAP_PR_GENERAL",
        "P_RSV",
        "P_ADV",
        "P_IFV",
        "P_RHINO",
        "P_SA",
        "P_HI",
        "P_CP",
        "P_BP",
        "CAP_C_HIGH_RISK",
        "CAP_M_MUCOLYTIC",
        "CAP_M_BRONCHODILATOR",
        "CAP_M_STEROID",
        "CAP_M_ANTIHISTAMINE",
        "CAT_CAP_DIAGNOSIS",
        "CAT_CAP_DEF",
        "CAT_CAP_PATHOGEN",
        "CAT_CAP_ANATOMY",
        "CAT_CAP_DRUG",
        "CAT_CAP_NURSING",
        "CAT_CAP_SEVERITY",
        "CAT_CAP_COMPLICATION",
        "CAT_CAP_PREVENTION",
        "CAP_DEFINITION",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "REF-ANTIPY",
        "REF-CAP2007A",
        "REF-CAP2007B",
        "REF-CAP2024",
        "REF-IDSA-DEBRID",
        "REF-IDSA-DRAIN",
        "REF-IDSA-FIBRIN",
        "REF-IDSA-TUBE",
        "REF-IDSA-US",
        "REF-NEB2012",
        "REF-NICE-NG120"
      ]
    },
    {
      "id": "D_URI",
      "name": "急性上呼吸道感染",
      "en": "Acute upper respiratory infection",
      "tagline": "症状观察 × 退热 × 交叉感染预防",
      "summary": "从鼻塞流涕、发热、咳嗽出发，区分病毒性上感与需要就医的信号，落实退热、补液与手卫生。",
      "core": {
        "Pathogen": "URI_P_VIRUS",
        "SymptomSign": "URI_S_FEVER",
        "NursingAssessment": "URI_NA_SYMPTOM",
        "Treatment": "URI_T_SYMPTOM",
        "Prevention": "URI_PR_HYGIENE"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "URI_S_FEVER",
            "URI_S_NASAL",
            "URI_S_COUGH"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_URI",
            "URI_DEF",
            "URI_P_VIRUS",
            "URI_E_LAB"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "URI_NA_SYMPTOM",
            "URI_NA_COURSE",
            "URI_NM_GENERAL",
            "URI_NM_HYGIENE",
            "URI_NM_NUTRITION",
            "URI_NM_NASAL"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "URI_T_SYMPTOM"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "URI_C_COMPLICATIONS",
            "URI_PR_HYGIENE"
          ]
        }
      ],
      "members": [
        "D_URI",
        "URI_P_VIRUS",
        "URI_S_FEVER",
        "URI_S_NASAL",
        "URI_S_COUGH",
        "URI_E_LAB",
        "URI_C_COMPLICATIONS",
        "URI_NA_SYMPTOM",
        "URI_NA_COURSE",
        "URI_NM_GENERAL",
        "URI_NM_HYGIENE",
        "URI_T_SYMPTOM",
        "URI_NM_NUTRITION",
        "URI_NM_NASAL",
        "URI_PR_HYGIENE",
        "URI_DEF",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_URI_DIAGNOSIS",
        "CAT_URI_DEF",
        "CAT_URI_PATHOGEN",
        "CAT_URI_ANATOMY",
        "CAT_URI_DRUG",
        "CAT_URI_NURSING",
        "CAT_URI_SEVERITY",
        "CAT_URI_COMPLICATION",
        "CAT_URI_PREVENTION",
        "REF-ANTIPY",
        "REF-NICE-NG120",
        "REF-RRTI2008",
        "REF-URI2013"
      ],
      "coreList": [
        "CAT_URI_DIAGNOSIS",
        "CAT_URI_DEF",
        "CAT_URI_PATHOGEN",
        "CAT_URI_ANATOMY",
        "CAT_URI_DRUG",
        "CAT_URI_NURSING",
        "CAT_URI_SEVERITY",
        "CAT_URI_COMPLICATION",
        "CAT_URI_PREVENTION"
      ]
    },
    {
      "id": "D_BRON",
      "name": "急性支气管炎",
      "en": "Acute bronchitis",
      "tagline": "咳嗽咳痰 × 雾化排痰 × 镇咳边界",
      "summary": "以咳嗽、咳痰为主线，先评估痰液性状再选择祛痰/雾化，避免不恰当镇咳。",
      "core": {
        "Pathogen": "BRON_P_MICROBE",
        "SymptomSign": "BRON_S_COUGH",
        "NursingMeasure": "BRON_NM_NEB",
        "Prevention": "BRON_PR_HYGIENE"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "BRON_S_COUGH",
            "BRON_S_SPUTUM",
            "BRON_S_WHEEZE"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_BRON",
            "BRON_DEF",
            "BRON_P_MICROBE",
            "BRON_E"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "BRON_NA_SPUTUM",
            "BRON_NA_COURSE",
            "BRON_NM_NEB",
            "BRON_NM_SELFCARE"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "BRON_TX"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "BRON_C",
            "BRON_PR_HYGIENE"
          ]
        }
      ],
      "members": [
        "D_BRON",
        "BRON_P_MICROBE",
        "BRON_S_COUGH",
        "BRON_S_SPUTUM",
        "BRON_S_WHEEZE",
        "BRON_NA_SPUTUM",
        "BRON_NA_COURSE",
        "BRON_NM_NEB",
        "BRON_NM_SELFCARE",
        "BRON_PR_HYGIENE",
        "BRON_DEF",
        "BRON_E",
        "BRON_TX",
        "BRON_C",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_BRON_DIAGNOSIS",
        "CAT_BRON_DEF",
        "CAT_BRON_PATHOGEN",
        "CAT_BRON_ANATOMY",
        "CAT_BRON_DRUG",
        "CAT_BRON_NURSING",
        "CAT_BRON_SEVERITY",
        "CAT_BRON_COMPLICATION",
        "CAT_BRON_PREVENTION",
        "REF-ANTIPY",
        "REF-NEB-STEROID2014",
        "REF-NEB2012",
        "REF-NICE-NG120",
        "REF-RRTI2008"
      ],
      "coreList": [
        "CAT_BRON_DIAGNOSIS",
        "CAT_BRON_DEF",
        "CAT_BRON_PATHOGEN",
        "CAT_BRON_ANATOMY",
        "CAT_BRON_DRUG",
        "CAT_BRON_NURSING",
        "CAT_BRON_SEVERITY",
        "CAT_BRON_COMPLICATION",
        "CAT_BRON_PREVENTION"
      ]
    },
    {
      "id": "D_BCH",
      "name": "毛细支气管炎",
      "en": "Bronchiolitis",
      "tagline": "病毒性 × 自限性 × 家庭安全信息",
      "summary": "识别呼吸费力、喂养困难与呼吸暂停，落实支持治疗、家庭安全信息与烟雾回避。",
      "core": {
        "Pathogen": "BCH_P_RSV",
        "SymptomSign": "BCH_S_WHEEZE",
        "NursingAssessment": "BCH_NA_RESP",
        "NursingMeasure": "BCH_NM_SAFETY",
        "Treatment": "BCH_T_SUPPORTIVE",
        "Complication": "BCH_C_RESP_FAILURE",
        "Prevention": "BCH_PR_SMOKE"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "BCH_S_WHEEZE",
            "BCH_S_COUGH",
            "BCH_S_FEEDING",
            "BCH_S_APNEA",
            "BCH_S_CYANOSIS"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_BCH",
            "BCH_DEF",
            "BCH_P_RSV",
            "BCH_E"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "BCH_NA_RESP",
            "BCH_NA_FEEDING",
            "BCH_NA_TREND",
            "BCH_NM_EDUCATION",
            "BCH_NM_FEEDING",
            "BCH_NM_SAFETY"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "BCH_T_SUPPORTIVE",
            "BCH_T_HTS"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "BCH_C_RESP_FAILURE",
            "BCH_PR_SMOKE"
          ]
        }
      ],
      "members": [
        "D_BCH",
        "BCH_P_RSV",
        "BCH_S_WHEEZE",
        "BCH_S_COUGH",
        "BCH_S_FEEDING",
        "BCH_S_APNEA",
        "BCH_S_CYANOSIS",
        "BCH_NA_RESP",
        "BCH_NA_FEEDING",
        "BCH_NA_TREND",
        "BCH_NM_EDUCATION",
        "BCH_NM_FEEDING",
        "BCH_NM_SAFETY",
        "BCH_T_SUPPORTIVE",
        "BCH_T_HTS",
        "BCH_PR_SMOKE",
        "BCH_C_RESP_FAILURE",
        "BCH_DEF",
        "BCH_E",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_BCH_DIAGNOSIS",
        "CAT_BCH_DEF",
        "CAT_BCH_PATHOGEN",
        "CAT_BCH_ANATOMY",
        "CAT_BCH_DRUG",
        "CAT_BCH_NURSING",
        "CAT_BCH_SEVERITY",
        "CAT_BCH_COMPLICATION",
        "CAT_BCH_PREVENTION",
        "REF-GINA2026",
        "REF-NEB2012",
        "REF-NICE-QS122"
      ],
      "coreList": [
        "CAT_BCH_DIAGNOSIS",
        "CAT_BCH_DEF",
        "CAT_BCH_PATHOGEN",
        "CAT_BCH_ANATOMY",
        "CAT_BCH_DRUG",
        "CAT_BCH_NURSING",
        "CAT_BCH_SEVERITY",
        "CAT_BCH_COMPLICATION",
        "CAT_BCH_PREVENTION"
      ]
    },
    {
      "id": "D_ASTHMA",
      "name": "支气管哮喘",
      "en": "Asthma",
      "tagline": "长期控制 × 急性发作 × 患者教育",
      "summary": "从喘息、咳嗽、气促识别哮喘，抓住肺功能、吸入技术、行动计划与 ICS 四条主线。",
      "core": {
        "Cause": "ASTH_C_TRIGGER",
        "SymptomSign": "ASTH_S_WHEEZE",
        "Exam": "ASTH_E_SPIRO",
        "NursingAssessment": "ASTH_NA_INHALER",
        "NursingMeasure": "ASTH_NM_INHALER",
        "Treatment": "ASTH_T_ICS",
        "Complication": "ASTH_C_EXACERBATION"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "ASTH_S_WHEEZE",
            "ASTH_S_COUGH",
            "ASTH_S_DYSPNEA",
            "ASTH_S_NIGHT"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_ASTHMA",
            "ASTHMA_DEF",
            "ASTH_C_TRIGGER",
            "ASTH_E_SPIRO",
            "ASTH_E_PEF",
            "ASTH_E_ALLERGY"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "ASTH_NA_CONTROL",
            "ASTH_NA_INHALER",
            "ASTH_NA_TRIGGER",
            "ASTH_NA_ADHERENCE",
            "ASTH_NM_INHALER",
            "ASTH_NM_ACTION",
            "ASTH_NM_TRIGGER",
            "ASTH_NM_EDUCATION",
            "ASTH_NM_SMOKE"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "ASTH_T_ICS",
            "ASTH_T_SABA",
            "ASTH_T_OCS",
            "ASTH_T_O2",
            "ASTH_M_MONTELUKAST"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "ASTH_C_EXACERBATION",
            "ASTH_C_RESP_FAILURE",
            "ASTH_PR_FOLLOWUP",
            "ASTH_PR_VACCINE"
          ]
        }
      ],
      "members": [
        "D_ASTHMA",
        "ASTH_C_TRIGGER",
        "ASTH_S_WHEEZE",
        "ASTH_S_COUGH",
        "ASTH_S_DYSPNEA",
        "ASTH_E_SPIRO",
        "ASTH_E_PEF",
        "ASTH_E_ALLERGY",
        "ASTH_NA_CONTROL",
        "ASTH_NA_INHALER",
        "ASTH_NA_TRIGGER",
        "ASTH_NM_INHALER",
        "ASTH_NM_ACTION",
        "ASTH_NM_TRIGGER",
        "ASTH_T_ICS",
        "ASTH_T_SABA",
        "ASTH_T_OCS",
        "ASTH_T_O2",
        "ASTH_T_LTRA",
        "ASTH_M_MONTELUKAST",
        "ASTH_C_EXACERBATION",
        "ASTH_PR_FOLLOWUP",
        "ASTH_S_NIGHT",
        "ASTH_NM_EDUCATION",
        "ASTH_NA_ADHERENCE",
        "ASTH_NM_SMOKE",
        "ASTH_C_RESP_FAILURE",
        "ASTH_PR_VACCINE",
        "ASTHMA_DEF",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_ASTHMA_DIAGNOSIS",
        "CAT_ASTHMA_DEF",
        "CAT_ASTHMA_PATHOGEN",
        "CAT_ASTHMA_ANATOMY",
        "CAT_ASTHMA_DRUG",
        "CAT_ASTHMA_NURSING",
        "CAT_ASTHMA_SEVERITY",
        "CAT_ASTHMA_COMPLICATION",
        "CAT_ASTHMA_PREVENTION",
        "REF-ASTHMA-INTL2012",
        "REF-ASTHMA-SEVERE2004",
        "REF-ASTHMA2004",
        "REF-ASTHMA2025",
        "REF-GINA2026",
        "REF-NEB-STEROID2014",
        "REF-NEB2012",
        "REF-PFT2014"
      ],
      "coreList": [
        "CAT_ASTHMA_DIAGNOSIS",
        "CAT_ASTHMA_DEF",
        "CAT_ASTHMA_PATHOGEN",
        "CAT_ASTHMA_ANATOMY",
        "CAT_ASTHMA_DRUG",
        "CAT_ASTHMA_NURSING",
        "CAT_ASTHMA_SEVERITY",
        "CAT_ASTHMA_COMPLICATION",
        "CAT_ASTHMA_PREVENTION"
      ]
    },
    {
      "id": "D_CC",
      "name": "慢性咳嗽",
      "en": "Chronic cough",
      "tagline": "4 周分界 × 病因导向 × 再评估",
      "summary": "以 4 周为界，按年龄与伴随症状寻找上气道咳嗽综合征、咳嗽变异性哮喘、感染后咳嗽和胃食管反流。",
      "core": {
        "Cause": "CC_C_CVA",
        "SymptomSign": "CC_S_COUGH",
        "Exam": "CC_E_CXR",
        "NursingAssessment": "CC_NA_HISTORY",
        "NursingMeasure": "CC_NM_ENV",
        "Treatment": "CC_T_CAUSE",
        "Prevention": "CC_PR_FOLLOWUP"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "CC_S_COUGH"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_CC",
            "CC_DEF",
            "CC_C_UACS",
            "CC_C_CVA",
            "CC_E_CXR",
            "CC_E_PFT"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "CC_NA_HISTORY",
            "CC_NA_REASSESS",
            "CC_NA_TRIGGER",
            "CC_NM_AIRWAY",
            "CC_NM_PSYCH",
            "CC_NM_VACCINE",
            "CC_NM_ENV",
            "CC_NM_ADHERENCE"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "CC_T_CAUSE"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "CC_C",
            "CC_PR_FOLLOWUP"
          ]
        }
      ],
      "members": [
        "D_CC",
        "CC_C_UACS",
        "CC_C_CVA",
        "CC_C_PIC",
        "CC_C_GERC",
        "CC_S_COUGH",
        "CC_E_CXR",
        "CC_E_PFT",
        "CC_NA_HISTORY",
        "CC_NA_REASSESS",
        "CC_NA_TRIGGER",
        "CC_NM_AIRWAY",
        "CC_NM_PSYCH",
        "CC_NM_VACCINE",
        "CC_T_CAUSE",
        "CC_NM_ENV",
        "CC_NM_ADHERENCE",
        "CC_PR_FOLLOWUP",
        "CC_DEF",
        "CC_C",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_CC_DIAGNOSIS",
        "CAT_CC_DEF",
        "CAT_CC_PATHOGEN",
        "CAT_CC_ANATOMY",
        "CAT_CC_DRUG",
        "CAT_CC_NURSING",
        "CAT_CC_SEVERITY",
        "CAT_CC_COMPLICATION",
        "CAT_CC_PREVENTION",
        "REF-CC2008",
        "REF-GINA2026"
      ],
      "coreList": [
        "CAT_CC_DIAGNOSIS",
        "CAT_CC_DEF",
        "CAT_CC_PATHOGEN",
        "CAT_CC_ANATOMY",
        "CAT_CC_DRUG",
        "CAT_CC_NURSING",
        "CAT_CC_SEVERITY",
        "CAT_CC_COMPLICATION",
        "CAT_CC_PREVENTION"
      ]
    },
    {
      "id": "D_BO",
      "name": "闭塞性细支气管炎（BO）",
      "en": "Bronchiolitis obliterans",
      "tagline": "感染后损伤 × 慢性气流受限 × 长期随访",
      "summary": "感染后持续咳嗽、喘息、运动不耐受，抓住 HRCT 马赛克灌注、不可逆阻塞与氧疗/理疗/随访。",
      "core": {
        "Pathogen": "BO_P_ADENOVIRUS",
        "SymptomSign": "BO_S_COUGH",
        "Exam": "BO_E_HRCT",
        "NursingAssessment": "BO_NA_RESP",
        "NursingMeasure": "BO_NM_O2",
        "Treatment": "BO_T_STEROID",
        "Prevention": "BO_PR_FOLLOWUP"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "BO_S_COUGH",
            "BO_S_WHEEZE",
            "BO_S_EXERCISE"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_BO",
            "BO_DEF",
            "BO_P_ADENOVIRUS",
            "BO_E_HRCT",
            "BO_E_PFT"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "BO_NA_RESP",
            "BO_NA_NUTRITION",
            "BO_NA_INFECTION",
            "BO_NM_HOME_O2",
            "BO_NM_O2",
            "BO_NM_CHESTPT",
            "BO_NM_NUTRITION"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "BO_T_STEROID",
            "BO_T_MACROLIDE"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "BO_C",
            "BO_PR_FOLLOWUP"
          ]
        }
      ],
      "members": [
        "D_BO",
        "BO_P_ADENOVIRUS",
        "BO_S_COUGH",
        "BO_S_WHEEZE",
        "BO_S_EXERCISE",
        "BO_E_HRCT",
        "BO_E_PFT",
        "BO_NA_RESP",
        "BO_NA_NUTRITION",
        "BO_NA_INFECTION",
        "BO_NM_HOME_O2",
        "BO_NM_O2",
        "BO_NM_CHESTPT",
        "BO_T_STEROID",
        "BO_T_MACROLIDE",
        "BO_NM_NUTRITION",
        "BO_PR_FOLLOWUP",
        "BO_DEF",
        "BO_C",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_BO_DIAGNOSIS",
        "CAT_BO_DEF",
        "CAT_BO_PATHOGEN",
        "CAT_BO_ANATOMY",
        "CAT_BO_DRUG",
        "CAT_BO_NURSING",
        "CAT_BO_SEVERITY",
        "CAT_BO_COMPLICATION",
        "CAT_BO_PREVENTION",
        "REF-BO2012"
      ],
      "coreList": [
        "CAT_BO_DIAGNOSIS",
        "CAT_BO_DEF",
        "CAT_BO_PATHOGEN",
        "CAT_BO_ANATOMY",
        "CAT_BO_DRUG",
        "CAT_BO_NURSING",
        "CAT_BO_SEVERITY",
        "CAT_BO_COMPLICATION",
        "CAT_BO_PREVENTION"
      ]
    },
    {
      "id": "D_SDB",
      "name": "儿童睡眠呼吸障碍（SDB）",
      "en": "Sleep-disordered breathing",
      "tagline": "打鼾 × 脉氧/PSG × 长期监测",
      "summary": "从打鼾、呼吸暂停、日间嗜睡与行为问题识别 SDB，掌握问卷、脉氧、PSG 与 CPAP/手术路径。",
      "core": {
        "Cause": "SDB_C_UPPER_AIRWAY",
        "SymptomSign": "SDB_S_SNORING",
        "Exam": "SDB_E_OXIMETRY",
        "NursingAssessment": "SDB_NA_SLEEP",
        "NursingMeasure": "SDB_NM_CPAP",
        "Treatment": "SDB_T_ADENOTONSILLECTOMY",
        "Complication": "SDB_C_COGNITIVE",
        "Prevention": "SDB_PR_MONITOR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "SDB_S_SNORING",
            "SDB_S_APNEA",
            "SDB_S_DAYTIME",
            "SDB_S_BEHAVIOR",
            "SDB_S_GROWTH"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_SDB",
            "SDB_DEF",
            "SDB_C_UPPER_AIRWAY",
            "SDB_E_QUESTIONNAIRE",
            "SDB_E_OXIMETRY",
            "SDB_E_PSG"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "SDB_NA_SLEEP",
            "SDB_NA_HOME",
            "SDB_NA_SYMPTOMS",
            "SDB_NA_COMORBID",
            "SDB_NM_PERIOP",
            "SDB_NM_CPAP",
            "SDB_NM_TRAINING",
            "SDB_NM_SHARED"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "SDB_T_ADENOTONSILLECTOMY",
            "SDB_T_CPAP"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "SDB_C_COGNITIVE",
            "SDB_PR_MONITOR"
          ]
        }
      ],
      "members": [
        "D_SDB",
        "SDB_C_UPPER_AIRWAY",
        "SDB_S_SNORING",
        "SDB_S_APNEA",
        "SDB_S_DAYTIME",
        "SDB_S_BEHAVIOR",
        "SDB_S_GROWTH",
        "SDB_E_QUESTIONNAIRE",
        "SDB_E_OXIMETRY",
        "SDB_E_PSG",
        "SDB_NA_SLEEP",
        "SDB_NA_HOME",
        "SDB_NA_SYMPTOMS",
        "SDB_NA_COMORBID",
        "SDB_NM_PERIOP",
        "SDB_NM_CPAP",
        "SDB_NM_TRAINING",
        "SDB_NM_SHARED",
        "SDB_T_ADENOTONSILLECTOMY",
        "SDB_T_CPAP",
        "SDB_PR_MONITOR",
        "SDB_C_COGNITIVE",
        "SDB_DEF",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_SDB_DIAGNOSIS",
        "CAT_SDB_DEF",
        "CAT_SDB_PATHOGEN",
        "CAT_SDB_ANATOMY",
        "CAT_SDB_DRUG",
        "CAT_SDB_NURSING",
        "CAT_SDB_SEVERITY",
        "CAT_SDB_COMPLICATION",
        "CAT_SDB_PREVENTION",
        "REF-BTS-SDB2023"
      ],
      "coreList": [
        "CAT_SDB_DIAGNOSIS",
        "CAT_SDB_DEF",
        "CAT_SDB_PATHOGEN",
        "CAT_SDB_ANATOMY",
        "CAT_SDB_DRUG",
        "CAT_SDB_NURSING",
        "CAT_SDB_SEVERITY",
        "CAT_SDB_COMPLICATION",
        "CAT_SDB_PREVENTION"
      ]
    },
    {
      "id": "D_LARYNGOMALACIA",
      "name": "喉软化",
      "en": "Laryngomalacia",
      "tagline": "先天性喉软骨软化 × 吸气性喉鸣 × 喂养与体位",
      "summary": "婴幼儿最常见的先天性喉鸣原因；多在出生后数周出现吸气性喉鸣，俯卧或哭闹时加重，多数可自行缓解。重点看呼吸做功、喂养和体重。",
      "core": {
        "Definition": "LARYNGOMALACIA_DEF",
        "Cause": "LARYNGOMALACIA_CAUSE",
        "SymptomSign": "LARYNGOMALACIA_S",
        "Exam": "LARYNGOMALACIA_EXAM",
        "NursingAssessment": "LARYNGOMALACIA_NA",
        "NursingMeasure": "LARYNGOMALACIA_NM",
        "Treatment": "LARYNGOMALACIA_TX",
        "Complication": "LARYNGOMALACIA_C",
        "Prevention": "LARYNGOMALACIA_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "LARYNGOMALACIA_S",
            "LARYNGOMALACIA_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_LARYNGOMALACIA",
            "LARYNGOMALACIA_DEF",
            "LARYNGOMALACIA_CAUSE",
            "LARYNGOMALACIA_EXAM",
            "LARYNGOMALACIA_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "LARYNGOMALACIA_NA",
            "LARYNGOMALACIA_NA2",
            "LARYNGOMALACIA_NM",
            "LARYNGOMALACIA_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "LARYNGOMALACIA_TX",
            "LARYNGOMALACIA_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "LARYNGOMALACIA_C",
            "LARYNGOMALACIA_PR"
          ]
        }
      ],
      "members": [
        "D_LARYNGOMALACIA",
        "LARYNGOMALACIA_DEF",
        "LARYNGOMALACIA_CAUSE",
        "LARYNGOMALACIA_S",
        "LARYNGOMALACIA_EXAM",
        "LARYNGOMALACIA_NA",
        "LARYNGOMALACIA_NM",
        "LARYNGOMALACIA_TX",
        "LARYNGOMALACIA_C",
        "LARYNGOMALACIA_PR",
        "LARYNGOMALACIA_S2",
        "LARYNGOMALACIA_EXAM2",
        "LARYNGOMALACIA_NA2",
        "LARYNGOMALACIA_NM2",
        "LARYNGOMALACIA_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_LARYNGOMALACIA_DIAGNOSIS",
        "CAT_LARYNGOMALACIA_DEF",
        "CAT_LARYNGOMALACIA_PATHOGEN",
        "CAT_LARYNGOMALACIA_ANATOMY",
        "CAT_LARYNGOMALACIA_DRUG",
        "CAT_LARYNGOMALACIA_NURSING",
        "CAT_LARYNGOMALACIA_SEVERITY",
        "CAT_LARYNGOMALACIA_COMPLICATION",
        "CAT_LARYNGOMALACIA_PREVENTION",
        "REF-LARYNGO2020"
      ],
      "coreList": [
        "CAT_LARYNGOMALACIA_DIAGNOSIS",
        "CAT_LARYNGOMALACIA_DEF",
        "CAT_LARYNGOMALACIA_PATHOGEN",
        "CAT_LARYNGOMALACIA_ANATOMY",
        "CAT_LARYNGOMALACIA_DRUG",
        "CAT_LARYNGOMALACIA_NURSING",
        "CAT_LARYNGOMALACIA_SEVERITY",
        "CAT_LARYNGOMALACIA_COMPLICATION",
        "CAT_LARYNGOMALACIA_PREVENTION"
      ]
    },
    {
      "id": "D_VIRAL_PN",
      "name": "病毒性肺炎",
      "en": "Viral pneumonia",
      "tagline": "病毒病原 × 喘息/咳嗽 × 支持治疗",
      "summary": "病毒是儿童肺炎的常见病原，年幼儿以 RSV、流感、腺病毒、鼻病毒等为主；以对症支持为主，单纯病毒性肺炎不常规使用抗菌药物。",
      "core": {
        "Definition": "VIRAL_PN_DEF",
        "Pathogen": "VIRAL_PN_PATH",
        "SymptomSign": "VIRAL_PN_S",
        "Exam": "VIRAL_PN_EXAM",
        "NursingAssessment": "VIRAL_PN_NA",
        "NursingMeasure": "VIRAL_PN_NM",
        "Treatment": "VIRAL_PN_TX",
        "Complication": "VIRAL_PN_C",
        "Prevention": "VIRAL_PN_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "VIRAL_PN_S",
            "VIRAL_PN_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_VIRAL_PN",
            "VIRAL_PN_DEF",
            "VIRAL_PN_PATH",
            "VIRAL_PN_EXAM",
            "VIRAL_PN_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "VIRAL_PN_NA",
            "VIRAL_PN_NA2",
            "VIRAL_PN_NM",
            "VIRAL_PN_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "VIRAL_PN_TX",
            "VIRAL_PN_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "VIRAL_PN_C",
            "VIRAL_PN_PR"
          ]
        }
      ],
      "members": [
        "D_VIRAL_PN",
        "VIRAL_PN_DEF",
        "VIRAL_PN_PATH",
        "VIRAL_PN_S",
        "VIRAL_PN_EXAM",
        "VIRAL_PN_NA",
        "VIRAL_PN_NM",
        "VIRAL_PN_TX",
        "VIRAL_PN_C",
        "VIRAL_PN_PR",
        "VIRAL_PN_S2",
        "VIRAL_PN_EXAM2",
        "VIRAL_PN_NA2",
        "VIRAL_PN_NM2",
        "VIRAL_PN_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_VIRAL_PN_DIAGNOSIS",
        "CAT_VIRAL_PN_DEF",
        "CAT_VIRAL_PN_PATHOGEN",
        "CAT_VIRAL_PN_ANATOMY",
        "CAT_VIRAL_PN_DRUG",
        "CAT_VIRAL_PN_NURSING",
        "CAT_VIRAL_PN_SEVERITY",
        "CAT_VIRAL_PN_COMPLICATION",
        "CAT_VIRAL_PN_PREVENTION",
        "REF-CAP2024"
      ],
      "coreList": [
        "CAT_VIRAL_PN_DIAGNOSIS",
        "CAT_VIRAL_PN_DEF",
        "CAT_VIRAL_PN_PATHOGEN",
        "CAT_VIRAL_PN_ANATOMY",
        "CAT_VIRAL_PN_DRUG",
        "CAT_VIRAL_PN_NURSING",
        "CAT_VIRAL_PN_SEVERITY",
        "CAT_VIRAL_PN_COMPLICATION",
        "CAT_VIRAL_PN_PREVENTION"
      ]
    },
    {
      "id": "D_LARYNGITIS",
      "name": "急性喉炎",
      "en": "Croup / Acute laryngitis",
      "tagline": "犬吠样咳嗽 × 声嘶/喉鸣 × 激素与雾化",
      "summary": "急性喉炎是儿童常见的上气道梗阻性疾病，多由病毒引起；典型表现为犬吠样咳嗽、声音嘶哑和吸气性喉鸣，重者出现呼吸困难。",
      "core": {
        "Definition": "LARYNGITIS_DEF",
        "Pathogen": "LARYNGITIS_PATH",
        "SymptomSign": "LARYNGITIS_S",
        "Exam": "LARYNGITIS_EXAM",
        "NursingAssessment": "LARYNGITIS_NA",
        "NursingMeasure": "LARYNGITIS_NM",
        "Treatment": "LARYNGITIS_TX",
        "Complication": "LARYNGITIS_C",
        "Prevention": "LARYNGITIS_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "LARYNGITIS_S",
            "LARYNGITIS_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_LARYNGITIS",
            "LARYNGITIS_DEF",
            "LARYNGITIS_PATH",
            "LARYNGITIS_EXAM",
            "LARYNGITIS_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "LARYNGITIS_NA",
            "LARYNGITIS_NA2",
            "LARYNGITIS_NM",
            "LARYNGITIS_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "LARYNGITIS_TX",
            "LARYNGITIS_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "LARYNGITIS_C",
            "LARYNGITIS_PR"
          ]
        }
      ],
      "members": [
        "D_LARYNGITIS",
        "LARYNGITIS_DEF",
        "LARYNGITIS_PATH",
        "LARYNGITIS_S",
        "LARYNGITIS_EXAM",
        "LARYNGITIS_NA",
        "LARYNGITIS_NM",
        "LARYNGITIS_TX",
        "LARYNGITIS_C",
        "LARYNGITIS_PR",
        "LARYNGITIS_S2",
        "LARYNGITIS_EXAM2",
        "LARYNGITIS_NA2",
        "LARYNGITIS_NM2",
        "LARYNGITIS_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_LARYNGITIS_DIAGNOSIS",
        "CAT_LARYNGITIS_DEF",
        "CAT_LARYNGITIS_PATHOGEN",
        "CAT_LARYNGITIS_ANATOMY",
        "CAT_LARYNGITIS_DRUG",
        "CAT_LARYNGITIS_NURSING",
        "CAT_LARYNGITIS_SEVERITY",
        "CAT_LARYNGITIS_COMPLICATION",
        "CAT_LARYNGITIS_PREVENTION",
        "REF-CROUP-COCHRANE2023",
        "REF-CROUP2014",
        "REF-CROUP2018",
        "REF-CROUP2026"
      ],
      "coreList": [
        "CAT_LARYNGITIS_DIAGNOSIS",
        "CAT_LARYNGITIS_DEF",
        "CAT_LARYNGITIS_PATHOGEN",
        "CAT_LARYNGITIS_ANATOMY",
        "CAT_LARYNGITIS_DRUG",
        "CAT_LARYNGITIS_NURSING",
        "CAT_LARYNGITIS_SEVERITY",
        "CAT_LARYNGITIS_COMPLICATION",
        "CAT_LARYNGITIS_PREVENTION"
      ]
    },
    {
      "id": "D_BACTERIAL_PN",
      "name": "细菌性肺炎",
      "en": "Bacterial pneumonia",
      "tagline": "细菌病原 × 高热/局灶体征 × 抗菌治疗",
      "summary": "肺炎链球菌、金黄色葡萄球菌、流感嗜血杆菌等是儿童细菌性肺炎的常见病原；感染中毒症状较重，按年龄、病情和耐药风险选择抗菌药物。",
      "core": {
        "Definition": "BACTERIAL_PN_DEF",
        "Pathogen": "BACTERIAL_PN_PATH",
        "SymptomSign": "BACTERIAL_PN_S",
        "Exam": "BACTERIAL_PN_EXAM",
        "NursingAssessment": "BACTERIAL_PN_NA",
        "NursingMeasure": "BACTERIAL_PN_NM",
        "Treatment": "BACTERIAL_PN_TX",
        "Complication": "BACTERIAL_PN_C",
        "Prevention": "BACTERIAL_PN_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "BACTERIAL_PN_S",
            "BACTERIAL_PN_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_BACTERIAL_PN",
            "BACTERIAL_PN_DEF",
            "BACTERIAL_PN_PATH",
            "BACTERIAL_PN_EXAM",
            "BACTERIAL_PN_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "BACTERIAL_PN_NA",
            "BACTERIAL_PN_NA2",
            "BACTERIAL_PN_NM",
            "BACTERIAL_PN_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "BACTERIAL_PN_TX",
            "BACTERIAL_PN_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "BACTERIAL_PN_C",
            "BACTERIAL_PN_PR"
          ]
        }
      ],
      "members": [
        "D_BACTERIAL_PN",
        "BACTERIAL_PN_DEF",
        "BACTERIAL_PN_PATH",
        "BACTERIAL_PN_S",
        "BACTERIAL_PN_EXAM",
        "BACTERIAL_PN_NA",
        "BACTERIAL_PN_NM",
        "BACTERIAL_PN_TX",
        "BACTERIAL_PN_C",
        "BACTERIAL_PN_PR",
        "BACTERIAL_PN_S2",
        "BACTERIAL_PN_EXAM2",
        "BACTERIAL_PN_NA2",
        "BACTERIAL_PN_NM2",
        "BACTERIAL_PN_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_BACTERIAL_PN_DIAGNOSIS",
        "CAT_BACTERIAL_PN_DEF",
        "CAT_BACTERIAL_PN_PATHOGEN",
        "CAT_BACTERIAL_PN_ANATOMY",
        "CAT_BACTERIAL_PN_DRUG",
        "CAT_BACTERIAL_PN_NURSING",
        "CAT_BACTERIAL_PN_SEVERITY",
        "CAT_BACTERIAL_PN_COMPLICATION",
        "CAT_BACTERIAL_PN_PREVENTION",
        "REF-CAP2024"
      ],
      "coreList": [
        "CAT_BACTERIAL_PN_DIAGNOSIS",
        "CAT_BACTERIAL_PN_DEF",
        "CAT_BACTERIAL_PN_PATHOGEN",
        "CAT_BACTERIAL_PN_ANATOMY",
        "CAT_BACTERIAL_PN_DRUG",
        "CAT_BACTERIAL_PN_NURSING",
        "CAT_BACTERIAL_PN_SEVERITY",
        "CAT_BACTERIAL_PN_COMPLICATION",
        "CAT_BACTERIAL_PN_PREVENTION"
      ]
    },
    {
      "id": "D_ATYPICAL_PN",
      "name": "支原体/衣原体肺炎",
      "en": "Mycoplasma/Chlamydia pneumonia",
      "tagline": "学龄期 × 干咳突出 × 大环内酯类",
      "summary": "肺炎支原体和肺炎衣原体是学龄儿童肺炎的重要病原；咳嗽常较突出，肺部体征与影像可不完全平行。",
      "core": {
        "Definition": "ATYPICAL_PN_DEF",
        "Pathogen": "ATYPICAL_PN_PATH",
        "SymptomSign": "ATYPICAL_PN_S",
        "Exam": "ATYPICAL_PN_EXAM",
        "NursingAssessment": "ATYPICAL_PN_NA",
        "NursingMeasure": "ATYPICAL_PN_NM",
        "Treatment": "ATYPICAL_PN_TX",
        "Complication": "ATYPICAL_PN_C",
        "Prevention": "ATYPICAL_PN_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "ATYPICAL_PN_S",
            "ATYPICAL_PN_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_ATYPICAL_PN",
            "ATYPICAL_PN_DEF",
            "ATYPICAL_PN_PATH",
            "ATYPICAL_PN_EXAM",
            "ATYPICAL_PN_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "ATYPICAL_PN_NA",
            "ATYPICAL_PN_NA2",
            "ATYPICAL_PN_NM",
            "ATYPICAL_PN_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "ATYPICAL_PN_TX",
            "ATYPICAL_PN_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "ATYPICAL_PN_C",
            "ATYPICAL_PN_PR"
          ]
        }
      ],
      "members": [
        "D_ATYPICAL_PN",
        "ATYPICAL_PN_DEF",
        "ATYPICAL_PN_PATH",
        "ATYPICAL_PN_S",
        "ATYPICAL_PN_EXAM",
        "ATYPICAL_PN_NA",
        "ATYPICAL_PN_NM",
        "ATYPICAL_PN_TX",
        "ATYPICAL_PN_C",
        "ATYPICAL_PN_PR",
        "ATYPICAL_PN_S2",
        "ATYPICAL_PN_EXAM2",
        "ATYPICAL_PN_NA2",
        "ATYPICAL_PN_NM2",
        "ATYPICAL_PN_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_ATYPICAL_PN_DIAGNOSIS",
        "CAT_ATYPICAL_PN_DEF",
        "CAT_ATYPICAL_PN_PATHOGEN",
        "CAT_ATYPICAL_PN_ANATOMY",
        "CAT_ATYPICAL_PN_DRUG",
        "CAT_ATYPICAL_PN_NURSING",
        "CAT_ATYPICAL_PN_SEVERITY",
        "CAT_ATYPICAL_PN_COMPLICATION",
        "CAT_ATYPICAL_PN_PREVENTION",
        "REF-CAP2024"
      ],
      "coreList": [
        "CAT_ATYPICAL_PN_DIAGNOSIS",
        "CAT_ATYPICAL_PN_DEF",
        "CAT_ATYPICAL_PN_PATHOGEN",
        "CAT_ATYPICAL_PN_ANATOMY",
        "CAT_ATYPICAL_PN_DRUG",
        "CAT_ATYPICAL_PN_NURSING",
        "CAT_ATYPICAL_PN_SEVERITY",
        "CAT_ATYPICAL_PN_COMPLICATION",
        "CAT_ATYPICAL_PN_PREVENTION"
      ]
    },
    {
      "id": "D_FUNGAL_PN",
      "name": "真菌性肺炎",
      "en": "Fungal pneumonia",
      "tagline": "免疫受损 × 持续发热 × 影像结节/空洞",
      "summary": "真菌性肺炎多见于免疫功能受损、长期广谱抗菌药物或留置导管患儿；以侵袭性肺曲霉病为代表，诊断需结合宿主因素、影像和真菌学证据。",
      "core": {
        "Definition": "FUNGAL_PN_DEF",
        "Pathogen": "FUNGAL_PN_PATH",
        "SymptomSign": "FUNGAL_PN_S",
        "Exam": "FUNGAL_PN_EXAM",
        "NursingAssessment": "FUNGAL_PN_NA",
        "NursingMeasure": "FUNGAL_PN_NM",
        "Treatment": "FUNGAL_PN_TX",
        "Complication": "FUNGAL_PN_C",
        "Prevention": "FUNGAL_PN_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "FUNGAL_PN_S",
            "FUNGAL_PN_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_FUNGAL_PN",
            "FUNGAL_PN_DEF",
            "FUNGAL_PN_PATH",
            "FUNGAL_PN_EXAM",
            "FUNGAL_PN_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "FUNGAL_PN_NA",
            "FUNGAL_PN_NA2",
            "FUNGAL_PN_NM",
            "FUNGAL_PN_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "FUNGAL_PN_TX",
            "FUNGAL_PN_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "FUNGAL_PN_C",
            "FUNGAL_PN_PR"
          ]
        }
      ],
      "members": [
        "D_FUNGAL_PN",
        "FUNGAL_PN_DEF",
        "FUNGAL_PN_PATH",
        "FUNGAL_PN_S",
        "FUNGAL_PN_EXAM",
        "FUNGAL_PN_NA",
        "FUNGAL_PN_NM",
        "FUNGAL_PN_TX",
        "FUNGAL_PN_C",
        "FUNGAL_PN_PR",
        "FUNGAL_PN_S2",
        "FUNGAL_PN_EXAM2",
        "FUNGAL_PN_NA2",
        "FUNGAL_PN_NM2",
        "FUNGAL_PN_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_FUNGAL_PN_DIAGNOSIS",
        "CAT_FUNGAL_PN_DEF",
        "CAT_FUNGAL_PN_PATHOGEN",
        "CAT_FUNGAL_PN_ANATOMY",
        "CAT_FUNGAL_PN_DRUG",
        "CAT_FUNGAL_PN_NURSING",
        "CAT_FUNGAL_PN_SEVERITY",
        "CAT_FUNGAL_PN_COMPLICATION",
        "CAT_FUNGAL_PN_PREVENTION",
        "REF-FUNGAL2023"
      ],
      "coreList": [
        "CAT_FUNGAL_PN_DIAGNOSIS",
        "CAT_FUNGAL_PN_DEF",
        "CAT_FUNGAL_PN_PATHOGEN",
        "CAT_FUNGAL_PN_ANATOMY",
        "CAT_FUNGAL_PN_DRUG",
        "CAT_FUNGAL_PN_NURSING",
        "CAT_FUNGAL_PN_SEVERITY",
        "CAT_FUNGAL_PN_COMPLICATION",
        "CAT_FUNGAL_PN_PREVENTION"
      ]
    },
    {
      "id": "D_TB",
      "name": "肺结核",
      "en": "Pulmonary tuberculosis",
      "tagline": "结核接触史 × 慢性咳嗽/盗汗 × 抗结核治疗",
      "summary": "儿童肺结核常有结核接触史，表现为慢性咳嗽、发热、盗汗、体重不增；诊断结合免疫学、病原学和影像。",
      "core": {
        "Definition": "TB_DEF",
        "Pathogen": "TB_PATH",
        "SymptomSign": "TB_S",
        "Exam": "TB_EXAM",
        "NursingAssessment": "TB_NA",
        "NursingMeasure": "TB_NM",
        "Treatment": "TB_TX",
        "Complication": "TB_C",
        "Prevention": "TB_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "TB_S",
            "TB_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_TB",
            "TB_DEF",
            "TB_PATH",
            "TB_EXAM",
            "TB_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "TB_NA",
            "TB_NA2",
            "TB_NM",
            "TB_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "TB_TX",
            "TB_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "TB_C",
            "TB_PR"
          ]
        }
      ],
      "members": [
        "D_TB",
        "TB_DEF",
        "TB_PATH",
        "TB_S",
        "TB_EXAM",
        "TB_NA",
        "TB_NM",
        "TB_TX",
        "TB_C",
        "TB_PR",
        "TB_S2",
        "TB_EXAM2",
        "TB_NA2",
        "TB_NM2",
        "TB_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_TB_DIAGNOSIS",
        "CAT_TB_DEF",
        "CAT_TB_PATHOGEN",
        "CAT_TB_ANATOMY",
        "CAT_TB_DRUG",
        "CAT_TB_NURSING",
        "CAT_TB_SEVERITY",
        "CAT_TB_COMPLICATION",
        "CAT_TB_PREVENTION",
        "REF-TB-REVIEW2023",
        "REF-TB-WHO2026"
      ],
      "coreList": [
        "CAT_TB_DIAGNOSIS",
        "CAT_TB_DEF",
        "CAT_TB_PATHOGEN",
        "CAT_TB_ANATOMY",
        "CAT_TB_DRUG",
        "CAT_TB_NURSING",
        "CAT_TB_SEVERITY",
        "CAT_TB_COMPLICATION",
        "CAT_TB_PREVENTION"
      ]
    },
    {
      "id": "D_LUNG_ABSCESS",
      "name": "肺脓肿",
      "en": "Lung abscess",
      "tagline": "坏死性感染 × 高热咳嗽 × 影像空洞",
      "summary": "肺脓肿是肺组织坏死液化形成的空洞性病变，常继发于细菌性肺炎或吸入；以抗生素为主，必要时经皮引流或手术。",
      "core": {
        "Definition": "LUNG_ABSCESS_DEF",
        "Pathogen": "LUNG_ABSCESS_PATH",
        "SymptomSign": "LUNG_ABSCESS_S",
        "Exam": "LUNG_ABSCESS_EXAM",
        "NursingAssessment": "LUNG_ABSCESS_NA",
        "NursingMeasure": "LUNG_ABSCESS_NM",
        "Treatment": "LUNG_ABSCESS_TX",
        "Complication": "LUNG_ABSCESS_C",
        "Prevention": "LUNG_ABSCESS_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "LUNG_ABSCESS_S",
            "LUNG_ABSCESS_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_LUNG_ABSCESS",
            "LUNG_ABSCESS_DEF",
            "LUNG_ABSCESS_PATH",
            "LUNG_ABSCESS_EXAM",
            "LUNG_ABSCESS_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "LUNG_ABSCESS_NA",
            "LUNG_ABSCESS_NA2",
            "LUNG_ABSCESS_NM",
            "LUNG_ABSCESS_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "LUNG_ABSCESS_TX",
            "LUNG_ABSCESS_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "LUNG_ABSCESS_C",
            "LUNG_ABSCESS_PR"
          ]
        }
      ],
      "members": [
        "D_LUNG_ABSCESS",
        "LUNG_ABSCESS_DEF",
        "LUNG_ABSCESS_PATH",
        "LUNG_ABSCESS_S",
        "LUNG_ABSCESS_EXAM",
        "LUNG_ABSCESS_NA",
        "LUNG_ABSCESS_NM",
        "LUNG_ABSCESS_TX",
        "LUNG_ABSCESS_C",
        "LUNG_ABSCESS_PR",
        "LUNG_ABSCESS_S2",
        "LUNG_ABSCESS_EXAM2",
        "LUNG_ABSCESS_NA2",
        "LUNG_ABSCESS_NM2",
        "LUNG_ABSCESS_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_LUNG_ABSCESS_DIAGNOSIS",
        "CAT_LUNG_ABSCESS_DEF",
        "CAT_LUNG_ABSCESS_PATHOGEN",
        "CAT_LUNG_ABSCESS_ANATOMY",
        "CAT_LUNG_ABSCESS_DRUG",
        "CAT_LUNG_ABSCESS_NURSING",
        "CAT_LUNG_ABSCESS_SEVERITY",
        "CAT_LUNG_ABSCESS_COMPLICATION",
        "CAT_LUNG_ABSCESS_PREVENTION",
        "REF-LUNG-ABSCESS2024",
        "REF-LUNG-ABSCESS2026"
      ],
      "coreList": [
        "CAT_LUNG_ABSCESS_DIAGNOSIS",
        "CAT_LUNG_ABSCESS_DEF",
        "CAT_LUNG_ABSCESS_PATHOGEN",
        "CAT_LUNG_ABSCESS_ANATOMY",
        "CAT_LUNG_ABSCESS_DRUG",
        "CAT_LUNG_ABSCESS_NURSING",
        "CAT_LUNG_ABSCESS_SEVERITY",
        "CAT_LUNG_ABSCESS_COMPLICATION",
        "CAT_LUNG_ABSCESS_PREVENTION"
      ]
    },
    {
      "id": "D_PNEUMOTHORAX",
      "name": "气胸",
      "en": "Pneumothorax",
      "tagline": "突发呼吸困难 × 胸痛 × 影像确认",
      "summary": "气胸是气体进入胸膜腔导致肺萎陷；儿童可继发于肺炎、哮喘、异物或机械通气，张力性气胸需紧急处理。",
      "core": {
        "Definition": "PNEUMOTHORAX_DEF",
        "Cause": "PNEUMOTHORAX_CAUSE",
        "SymptomSign": "PNEUMOTHORAX_S",
        "Exam": "PNEUMOTHORAX_EXAM",
        "NursingAssessment": "PNEUMOTHORAX_NA",
        "NursingMeasure": "PNEUMOTHORAX_NM",
        "Treatment": "PNEUMOTHORAX_TX",
        "Complication": "PNEUMOTHORAX_C",
        "Prevention": "PNEUMOTHORAX_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "PNEUMOTHORAX_S",
            "PNEUMOTHORAX_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_PNEUMOTHORAX",
            "PNEUMOTHORAX_DEF",
            "PNEUMOTHORAX_CAUSE",
            "PNEUMOTHORAX_EXAM",
            "PNEUMOTHORAX_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "PNEUMOTHORAX_NA",
            "PNEUMOTHORAX_NA2",
            "PNEUMOTHORAX_NM",
            "PNEUMOTHORAX_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "PNEUMOTHORAX_TX",
            "PNEUMOTHORAX_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "PNEUMOTHORAX_C",
            "PNEUMOTHORAX_PR"
          ]
        }
      ],
      "members": [
        "D_PNEUMOTHORAX",
        "PNEUMOTHORAX_DEF",
        "PNEUMOTHORAX_CAUSE",
        "PNEUMOTHORAX_S",
        "PNEUMOTHORAX_EXAM",
        "PNEUMOTHORAX_NA",
        "PNEUMOTHORAX_NM",
        "PNEUMOTHORAX_TX",
        "PNEUMOTHORAX_C",
        "PNEUMOTHORAX_PR",
        "PNEUMOTHORAX_S2",
        "PNEUMOTHORAX_EXAM2",
        "PNEUMOTHORAX_NA2",
        "PNEUMOTHORAX_NM2",
        "PNEUMOTHORAX_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_PNEUMOTHORAX_DIAGNOSIS",
        "CAT_PNEUMOTHORAX_DEF",
        "CAT_PNEUMOTHORAX_PATHOGEN",
        "CAT_PNEUMOTHORAX_ANATOMY",
        "CAT_PNEUMOTHORAX_DRUG",
        "CAT_PNEUMOTHORAX_NURSING",
        "CAT_PNEUMOTHORAX_SEVERITY",
        "CAT_PNEUMOTHORAX_COMPLICATION",
        "CAT_PNEUMOTHORAX_PREVENTION",
        "REF-PNEUMOTHORAX2012",
        "REF-PNEUMOTHORAX2020",
        "REF-PNEUMOTHORAX2023"
      ],
      "coreList": [
        "CAT_PNEUMOTHORAX_DIAGNOSIS",
        "CAT_PNEUMOTHORAX_DEF",
        "CAT_PNEUMOTHORAX_PATHOGEN",
        "CAT_PNEUMOTHORAX_ANATOMY",
        "CAT_PNEUMOTHORAX_DRUG",
        "CAT_PNEUMOTHORAX_NURSING",
        "CAT_PNEUMOTHORAX_SEVERITY",
        "CAT_PNEUMOTHORAX_COMPLICATION",
        "CAT_PNEUMOTHORAX_PREVENTION"
      ]
    },
    {
      "id": "D_BRONCHIECTASIS",
      "name": "支气管扩张",
      "en": "Bronchiectasis",
      "tagline": "慢性湿咳 × 反复感染 × 气道廓清",
      "summary": "支气管扩张表现为慢性湿咳、反复呼吸道感染和气流受限；诊断依赖 HRCT，治疗核心是气道廓清和感染控制。",
      "core": {
        "Definition": "BRONCHIECTASIS_DEF",
        "Cause": "BRONCHIECTASIS_CAUSE",
        "SymptomSign": "BRONCHIECTASIS_S",
        "Exam": "BRONCHIECTASIS_EXAM",
        "NursingAssessment": "BRONCHIECTASIS_NA",
        "NursingMeasure": "BRONCHIECTASIS_NM",
        "Treatment": "BRONCHIECTASIS_TX",
        "Complication": "BRONCHIECTASIS_C",
        "Prevention": "BRONCHIECTASIS_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "BRONCHIECTASIS_S",
            "BRONCHIECTASIS_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_BRONCHIECTASIS",
            "BRONCHIECTASIS_DEF",
            "BRONCHIECTASIS_CAUSE",
            "BRONCHIECTASIS_EXAM",
            "BRONCHIECTASIS_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "BRONCHIECTASIS_NA",
            "BRONCHIECTASIS_NA2",
            "BRONCHIECTASIS_NM",
            "BRONCHIECTASIS_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "BRONCHIECTASIS_TX",
            "BRONCHIECTASIS_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "BRONCHIECTASIS_C",
            "BRONCHIECTASIS_PR"
          ]
        }
      ],
      "members": [
        "D_BRONCHIECTASIS",
        "BRONCHIECTASIS_DEF",
        "BRONCHIECTASIS_CAUSE",
        "BRONCHIECTASIS_S",
        "BRONCHIECTASIS_EXAM",
        "BRONCHIECTASIS_NA",
        "BRONCHIECTASIS_NM",
        "BRONCHIECTASIS_TX",
        "BRONCHIECTASIS_C",
        "BRONCHIECTASIS_PR",
        "BRONCHIECTASIS_S2",
        "BRONCHIECTASIS_EXAM2",
        "BRONCHIECTASIS_NA2",
        "BRONCHIECTASIS_NM2",
        "BRONCHIECTASIS_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_BRONCHIECTASIS_DIAGNOSIS",
        "CAT_BRONCHIECTASIS_DEF",
        "CAT_BRONCHIECTASIS_PATHOGEN",
        "CAT_BRONCHIECTASIS_ANATOMY",
        "CAT_BRONCHIECTASIS_DRUG",
        "CAT_BRONCHIECTASIS_NURSING",
        "CAT_BRONCHIECTASIS_SEVERITY",
        "CAT_BRONCHIECTASIS_COMPLICATION",
        "CAT_BRONCHIECTASIS_PREVENTION",
        "REF-BRONCHIECTASIS-LANCET2018",
        "REF-BRONCHIECTASIS2021",
        "REF-BRONCHIECTASIS2024"
      ],
      "coreList": [
        "CAT_BRONCHIECTASIS_DIAGNOSIS",
        "CAT_BRONCHIECTASIS_DEF",
        "CAT_BRONCHIECTASIS_PATHOGEN",
        "CAT_BRONCHIECTASIS_ANATOMY",
        "CAT_BRONCHIECTASIS_DRUG",
        "CAT_BRONCHIECTASIS_NURSING",
        "CAT_BRONCHIECTASIS_SEVERITY",
        "CAT_BRONCHIECTASIS_COMPLICATION",
        "CAT_BRONCHIECTASIS_PREVENTION"
      ]
    },
    {
      "id": "D_PBB",
      "name": "迁延性细菌性支气管炎",
      "en": "Protracted bacterial bronchitis",
      "tagline": ">4 周湿咳 × 抗菌治疗有效 × 避免误诊哮喘",
      "summary": "迁延性细菌性支气管炎以持续超过 4 周的湿咳为主要表现，常见病原为流感嗜血杆菌、肺炎链球菌等；需与哮喘、支气管扩张鉴别。",
      "core": {
        "Definition": "PBB_DEF",
        "Pathogen": "PBB_PATH",
        "SymptomSign": "PBB_S",
        "Exam": "PBB_EXAM",
        "NursingAssessment": "PBB_NA",
        "NursingMeasure": "PBB_NM",
        "Treatment": "PBB_TX",
        "Complication": "PBB_C",
        "Prevention": "PBB_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "PBB_S",
            "PBB_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_PBB",
            "PBB_DEF",
            "PBB_PATH",
            "PBB_EXAM",
            "PBB_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "PBB_NA",
            "PBB_NA2",
            "PBB_NM",
            "PBB_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "PBB_TX",
            "PBB_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "PBB_C",
            "PBB_PR"
          ]
        }
      ],
      "members": [
        "D_PBB",
        "PBB_DEF",
        "PBB_PATH",
        "PBB_S",
        "PBB_EXAM",
        "PBB_NA",
        "PBB_NM",
        "PBB_TX",
        "PBB_C",
        "PBB_PR",
        "PBB_S2",
        "PBB_EXAM2",
        "PBB_NA2",
        "PBB_NM2",
        "PBB_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_PBB_DIAGNOSIS",
        "CAT_PBB_DEF",
        "CAT_PBB_PATHOGEN",
        "CAT_PBB_ANATOMY",
        "CAT_PBB_DRUG",
        "CAT_PBB_NURSING",
        "CAT_PBB_SEVERITY",
        "CAT_PBB_COMPLICATION",
        "CAT_PBB_PREVENTION",
        "REF-PBB2017",
        "REF-PBB2020"
      ],
      "coreList": [
        "CAT_PBB_DIAGNOSIS",
        "CAT_PBB_DEF",
        "CAT_PBB_PATHOGEN",
        "CAT_PBB_ANATOMY",
        "CAT_PBB_DRUG",
        "CAT_PBB_NURSING",
        "CAT_PBB_SEVERITY",
        "CAT_PBB_COMPLICATION",
        "CAT_PBB_PREVENTION"
      ]
    },
    {
      "id": "D_FOREIGN_BODY",
      "name": "气道异物",
      "en": "Airway foreign body",
      "tagline": "突发呛咳 × 单侧喘鸣 × 支气管镜",
      "summary": "气道异物多见于 3 岁以下儿童，常有呛咳史；可表现为突发咳嗽、喘息、单侧呼吸音减弱，属急症。",
      "core": {
        "Definition": "FOREIGN_BODY_DEF",
        "Cause": "FOREIGN_BODY_CAUSE",
        "SymptomSign": "FOREIGN_BODY_S",
        "Exam": "FOREIGN_BODY_EXAM",
        "NursingAssessment": "FOREIGN_BODY_NA",
        "NursingMeasure": "FOREIGN_BODY_NM",
        "Treatment": "FOREIGN_BODY_TX",
        "Complication": "FOREIGN_BODY_C",
        "Prevention": "FOREIGN_BODY_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "FOREIGN_BODY_S",
            "FOREIGN_BODY_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_FOREIGN_BODY",
            "FOREIGN_BODY_DEF",
            "FOREIGN_BODY_CAUSE",
            "FOREIGN_BODY_EXAM",
            "FOREIGN_BODY_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "FOREIGN_BODY_NA",
            "FOREIGN_BODY_NA2",
            "FOREIGN_BODY_NM",
            "FOREIGN_BODY_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "FOREIGN_BODY_TX",
            "FOREIGN_BODY_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "FOREIGN_BODY_C",
            "FOREIGN_BODY_PR"
          ]
        }
      ],
      "members": [
        "D_FOREIGN_BODY",
        "FOREIGN_BODY_DEF",
        "FOREIGN_BODY_CAUSE",
        "FOREIGN_BODY_S",
        "FOREIGN_BODY_EXAM",
        "FOREIGN_BODY_NA",
        "FOREIGN_BODY_NM",
        "FOREIGN_BODY_TX",
        "FOREIGN_BODY_C",
        "FOREIGN_BODY_PR",
        "FOREIGN_BODY_S2",
        "FOREIGN_BODY_EXAM2",
        "FOREIGN_BODY_NA2",
        "FOREIGN_BODY_NM2",
        "FOREIGN_BODY_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_FOREIGN_BODY_DIAGNOSIS",
        "CAT_FOREIGN_BODY_DEF",
        "CAT_FOREIGN_BODY_PATHOGEN",
        "CAT_FOREIGN_BODY_ANATOMY",
        "CAT_FOREIGN_BODY_DRUG",
        "CAT_FOREIGN_BODY_NURSING",
        "CAT_FOREIGN_BODY_SEVERITY",
        "CAT_FOREIGN_BODY_COMPLICATION",
        "CAT_FOREIGN_BODY_PREVENTION",
        "REF-FOREIGN-BODY2023"
      ],
      "coreList": [
        "CAT_FOREIGN_BODY_DIAGNOSIS",
        "CAT_FOREIGN_BODY_DEF",
        "CAT_FOREIGN_BODY_PATHOGEN",
        "CAT_FOREIGN_BODY_ANATOMY",
        "CAT_FOREIGN_BODY_DRUG",
        "CAT_FOREIGN_BODY_NURSING",
        "CAT_FOREIGN_BODY_SEVERITY",
        "CAT_FOREIGN_BODY_COMPLICATION",
        "CAT_FOREIGN_BODY_PREVENTION"
      ]
    },
    {
      "id": "D_PERTUSSIS",
      "name": "百日咳",
      "en": "Pertussis",
      "tagline": "阵发性痉挛性咳嗽 × 鸡鸣样回声 × 大环内酯类",
      "summary": "百日咳由百日咳鲍特菌引起，表现为阵发性痉挛性咳嗽、鸡鸣样回声和咳后呕吐；婴儿可表现呼吸暂停。",
      "core": {
        "Definition": "PERTUSSIS_DEF",
        "Pathogen": "PERTUSSIS_PATH",
        "SymptomSign": "PERTUSSIS_S",
        "Exam": "PERTUSSIS_EXAM",
        "NursingAssessment": "PERTUSSIS_NA",
        "NursingMeasure": "PERTUSSIS_NM",
        "Treatment": "PERTUSSIS_TX",
        "Complication": "PERTUSSIS_C",
        "Prevention": "PERTUSSIS_PR"
      },
      "path": [
        {
          "stage": "① 识别症状",
          "note": "先看这个疾病最典型的表现与危险信号。",
          "nodes": [
            "PERTUSSIS_S",
            "PERTUSSIS_S2"
          ]
        },
        {
          "stage": "② 理解疾病",
          "note": "把症状收拢到疾病，再看定义、病因/诱因与关键检查。",
          "nodes": [
            "D_PERTUSSIS",
            "PERTUSSIS_DEF",
            "PERTUSSIS_PATH",
            "PERTUSSIS_EXAM",
            "PERTUSSIS_EXAM2"
          ]
        },
        {
          "stage": "③ 护理评估与措施",
          "note": "把观察落到可记录的评估维度，再对应护理措施。",
          "nodes": [
            "PERTUSSIS_NA",
            "PERTUSSIS_NA2",
            "PERTUSSIS_NM",
            "PERTUSSIS_NM2"
          ]
        },
        {
          "stage": "④ 治疗与用药",
          "note": "治疗、药物与对应护理措施一起看。",
          "nodes": [
            "PERTUSSIS_TX",
            "PERTUSSIS_TX2"
          ]
        },
        {
          "stage": "⑤ 并发症、预防与随访",
          "note": "回到并发症、预防宣教与复诊节点。",
          "nodes": [
            "PERTUSSIS_C",
            "PERTUSSIS_PR"
          ]
        }
      ],
      "members": [
        "D_PERTUSSIS",
        "PERTUSSIS_DEF",
        "PERTUSSIS_PATH",
        "PERTUSSIS_S",
        "PERTUSSIS_EXAM",
        "PERTUSSIS_NA",
        "PERTUSSIS_NM",
        "PERTUSSIS_TX",
        "PERTUSSIS_C",
        "PERTUSSIS_PR",
        "PERTUSSIS_S2",
        "PERTUSSIS_EXAM2",
        "PERTUSSIS_NA2",
        "PERTUSSIS_NM2",
        "PERTUSSIS_TX2",
        "ANATOMY_UPPER",
        "ANATOMY_LOWER",
        "CAT_PERTUSSIS_DIAGNOSIS",
        "CAT_PERTUSSIS_DEF",
        "CAT_PERTUSSIS_PATHOGEN",
        "CAT_PERTUSSIS_ANATOMY",
        "CAT_PERTUSSIS_DRUG",
        "CAT_PERTUSSIS_NURSING",
        "CAT_PERTUSSIS_SEVERITY",
        "CAT_PERTUSSIS_COMPLICATION",
        "CAT_PERTUSSIS_PREVENTION",
        "REF-CAP2024",
        "REF-PERTUSSIS2024"
      ],
      "coreList": [
        "CAT_PERTUSSIS_DIAGNOSIS",
        "CAT_PERTUSSIS_DEF",
        "CAT_PERTUSSIS_PATHOGEN",
        "CAT_PERTUSSIS_ANATOMY",
        "CAT_PERTUSSIS_DRUG",
        "CAT_PERTUSSIS_NURSING",
        "CAT_PERTUSSIS_SEVERITY",
        "CAT_PERTUSSIS_COMPLICATION",
        "CAT_PERTUSSIS_PREVENTION"
      ]
    }
  ],
  "nodes": [
    {
      "id": "D_CAP",
      "type": "Disease",
      "name": "社区获得性肺炎",
      "aliases": [
        "CAP",
        "Community-acquired pneumonia"
      ],
      "summary": "原本健康的儿童在医院外获得的感染性肺炎，是肺实质和（或）肺间质部位的急性感染；常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音，并有胸部 X 线异常。",
      "attrs": [
        {
          "k": "简称",
          "v": "CAP"
        },
        {
          "k": "人群",
          "v": "儿童（按年龄分层评估）"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        },
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "疾病负担",
          "v": "肺炎是儿童常见呼吸系统疾病，也是全球 5 岁以下儿童感染性疾病发病和死亡的主要原因。",
          "quote": "肺炎是儿童常见呼吸系统疾病，是全球5岁以下儿童感染性疾病发病和死亡的主要原因。",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "年龄提示病原",
          "v": "年龄可以很好地提示儿童肺炎的可能病原。",
          "quote": "年龄可以很好地提示儿童肺炎可能病原",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "年龄相关病原",
          "v": "年幼儿肺炎 50% 以上由病毒引起，大龄儿童常由肺炎支原体或细菌感染所致。",
          "quote": "年幼儿肺炎50%以上由病毒引起；大龄儿童常由MP或细菌感染所致",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "定义",
          "v": "原本健康的儿童在医院外获得的感染性肺炎。",
          "quote": "社区获得性肺炎(community acquired pneumonia，CAP)是指原本健康的儿童在医院外获得的感染性肺炎",
          "src": "REF-CAP2007A"
        },
        {
          "k": "范围边界",
          "v": "不涉及吸入性、过敏性、尿毒症性等非感染性肺炎。",
          "quote": "本指南不涉及吸入性、过敏性、尿毒症性等非感染性肺炎",
          "src": "REF-CAP2007A"
        },
        {
          "k": "典型临床画像",
          "v": "常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音，并有胸部 X 线异常。",
          "quote": "CAP是肺实质和(或)肺间质部位的急性感染，引起机体不同程度缺氧和感染中毒症状，通常有发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、肺部湿性啰音和管状呼吸音等呼吸道征象，并有胸部X线的异常改变",
          "src": "REF-CAP2007A"
        },
        {
          "k": "门诊与转诊",
          "v": "轻度 CAP 可在门诊/家中治疗，但须定期访视；治疗 48h 无效或病情恶化必须及时转诊。",
          "quote": "轻度CAP可以在门诊/家中治疗，由社区/乡镇医疗中心管理，但须定期访视，治疗48h无效或出现病情恶化征象者必须及时转诊治疗",
          "src": "REF-CAP2007B"
        },
        {
          "k": "住院指征",
          "v": "关键指征是低氧血症。",
          "quote": "收住院的关键指征是低氧血症",
          "src": "REF-CAP2007A"
        },
        {
          "k": "随访宣教",
          "v": "治疗后要随访并进行健康宣教。",
          "quote": "治疗后随访，并进行健康宣教",
          "src": "REF-CAP2024",
          "page": 7
        },
        {
          "k": "首位死因",
          "v": "肺炎是 5 岁以下儿童感染性疾病首位死亡原因。",
          "quote": "是5岁以下儿童感染性疾病首位死亡原因",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "轻症门诊",
          "v": "轻症肺炎可以在门诊或家中治疗，由社区或乡镇医疗中心管理。",
          "quote": "轻症肺炎可以在门诊或家中治疗，由社区或乡镇医疗中心管理",
          "src": "REF-CAP2024",
          "page": 5
        },
        {
          "k": "发病率",
          "v": "我国 5 岁以下儿童肺炎城市发病率为 65.8/千人年。",
          "quote": "我国儿童肺炎城市发病率5岁以下为65.8/千人年",
          "src": "REF-CAP2024",
          "page": 2
        }
      ],
      "resources": [
        {
          "type": "video",
          "title": "CAP 诊疗与护理路径",
          "note": "客户提供后挂载 · 转码 H.264/AAC"
        },
        {
          "type": "ppt",
          "title": "CAP 课堂讲义",
          "note": "客户提供后挂载 · 预留资源位"
        }
      ]
    },
    {
      "id": "P_SP",
      "type": "Pathogen",
      "name": "肺炎链球菌",
      "aliases": [
        "Streptococcus pneumoniae",
        "SP",
        "肺炎球菌"
      ],
      "summary": "儿童 CAP 最重要的细菌病原之一；4 个月至 5 岁尤其重症者须优先考虑，经验治疗首选大剂量阿莫西林或阿莫西林/克拉维酸。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        },
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "最重要细菌病原",
          "v": "肺炎链球菌是新生儿期以后各年龄段儿童肺炎最重要的细菌病原。",
          "quote": "是新生儿期以后各个年龄段儿童肺炎最重要的细菌病原。",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "经验治疗优先考虑",
          "v": "4 个月~5 岁尤其重症者，须考虑肺炎链球菌 CAP，首选大剂量阿莫西林或阿莫西林/克拉维酸。",
          "quote": "4个月~5岁尤其重症者，必须考虑肺炎链球菌CAP，应该首选大剂量阿莫西林或阿莫西林/克拉维酸",
          "src": "REF-CAP2007B"
        },
        {
          "k": "临床提示",
          "v": "病初不一定有咳嗽；起病多有发热，可有畏寒、呼吸增快，甚者呼吸困难、胸壁吸气性凹陷和严重中毒症状。",
          "quote": "病初不一定有咳嗽，一旦有细胞溶解、组织碎屑排入气道，则可出现咳嗽。起病多有发热、可有畏寒、呼吸增快，甚者呼吸困难、胸壁吸气性凹陷和严重中毒症状等",
          "src": "REF-CAP2007A"
        }
      ]
    },
    {
      "id": "P_MP",
      "type": "Pathogen",
      "name": "肺炎支原体",
      "aliases": [
        "Mycoplasma pneumoniae",
        "MP"
      ],
      "summary": "学龄期 CAP 的重要非典型病原，5 岁以上儿童比例较高；大环内酯类为首选，约 30% 可出现喘鸣，需与哮喘鉴别。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "主要病原",
          "v": "肺炎支原体是我国主要的肺炎病原之一，检出率 8%~60%。",
          "quote": "MP是我国主要的肺炎病原之一，检出率8%~60%",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "耐药风险",
          "v": "肺炎支原体对大环内酯类抗菌药物耐药率高。",
          "quote": "对大环内酯类抗菌药物耐药率高",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "年龄提示",
          "v": "5 岁以上者肺炎支原体肺炎比率较高，可首选大环内酯类。",
          "quote": "5岁以上者肺炎支原体(MP)肺炎、肺炎衣原体(CP)肺炎比率较高，故均可首选大环内酯类",
          "src": "REF-CAP2007B"
        },
        {
          "k": "喘鸣提示",
          "v": "约 30% 支原体肺炎可出现喘鸣，多见于年长儿，无影像证据时需与哮喘鉴别。",
          "quote": "约30%支原体肺炎可出现喘鸣症状，且多见于年长儿，因此无胸部影像(包括胸CT片)证据支持的支原体肺炎可能与哮喘病相混淆",
          "src": "REF-CAP2007A"
        }
      ]
    },
    {
      "id": "P_CT",
      "type": "Pathogen",
      "name": "沙眼衣原体",
      "aliases": [
        "Chlamydia trachomatis",
        "CT"
      ],
      "summary": "3 个月以下婴儿 CAP 需考虑的病原之一。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "年龄提示",
          "v": "3 个月以下小儿有沙眼衣原体肺炎可能。",
          "quote": "3个月以下小儿有沙眼衣原体(CT)肺炎可能",
          "src": "REF-CAP2007B"
        },
        {
          "k": "临床特征",
          "v": "沙眼衣原体肺炎多见于 3 个月以下婴儿，大多无发热，类似百日咳样咳嗽，细湿啰音多见。",
          "quote": "大多无发热，类似百日咳样咳嗽，细湿啰音多见",
          "src": "REF-CAP2024",
          "page": 4
        }
      ]
    },
    {
      "id": "S_FEVER",
      "type": "SymptomSign",
      "name": "发热",
      "aliases": [
        "发烧",
        "fever"
      ],
      "summary": "发热是儿童 CAP 的重要症状；高热伴胸壁吸气性凹陷和呼吸增快提示病情严重。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "重要症状",
          "v": "发热是小儿 CAP 的重要症状。",
          "quote": "发热是小儿CAP的重要症状",
          "src": "REF-CAP2007A"
        },
        {
          "k": "严重度提示",
          "v": "高热（腋温≥38.5℃）伴胸壁吸气性凹陷和呼吸增快，应视为病情严重。",
          "quote": "高热(腋温≥38.5℃)伴胸壁吸气性凹陷和呼吸增快(除外因哭吵、发热等所致者)应视为病情严重",
          "src": "REF-CAP2007A"
        },
        {
          "k": "RSV 可无发热",
          "v": "RSV 肺炎可表现为喘息为主、无发热或低热。",
          "quote": "喘息为主，无发热或低热",
          "src": "REF-CAP2024",
          "page": 3
        }
      ]
    },
    {
      "id": "S_COUGH",
      "type": "SymptomSign",
      "name": "咳嗽",
      "aliases": [
        "cough"
      ],
      "summary": "CAP 常见症状之一，可与发热、喘憋、呼吸增快、呼吸困难等同时出现。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "症状组合",
          "v": "CAP 患儿可有发热、咳嗽、喘憋、呼吸增快、呼吸困难、胸壁吸气性凹陷等。",
          "quote": "CAP患儿可有发热、咳嗽、喘憋、呼吸增快、呼吸困难、胸壁吸气性凹陷、屏气、胸痛、头痛或腹痛等症状",
          "src": "REF-CAP2007A"
        },
        {
          "k": "主要症状",
          "v": "发热和咳嗽是肺炎的主要症状。",
          "quote": "发热和咳嗽是肺炎的主要症状",
          "src": "REF-CAP2024",
          "page": 2
        }
      ]
    },
    {
      "id": "S_TACHYPNEA",
      "type": "SymptomSign",
      "name": "呼吸增快",
      "aliases": [
        "tachypnoea",
        "呼吸急促"
      ],
      "summary": "CAP 最重要的临床征象之一：对放射学已诊断肺炎的患儿敏感性最高；不同年龄有明确的呼吸频率界值。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "重症阈值",
          "v": "重症肺炎的呼吸增快阈值为婴儿 ≥70 次/min、大龄儿童 ≥50 次/min。",
          "quote": "婴儿≥70次/min，大龄儿童≥50次/min",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "年龄判定标准",
          "v": "WHO 标准：<2 个月 RR>60 次/min；2~12 个月 RR>50 次/min；>12 个月 RR>40 次/min。",
          "quote": "WHO对<5岁的儿童呼吸增快(tachypnoea)的判定标准：<2个月RR>60次/min；2~12个月RR>50次/min；>12个月RR>40次/min",
          "src": "REF-CAP2007A"
        },
        {
          "k": "诊断价值",
          "v": "在所有临床征象中，呼吸增快对放射学已诊断肺炎的患儿敏感性最高（74%），特异性 67%。",
          "quote": "在所有临床征象中，呼吸增快对放射学已诊断肺炎的患儿有最高的敏感性(74%)与特异性(67%)",
          "src": "REF-CAP2007A"
        },
        {
          "k": "呼吸频率判定",
          "v": "平静时呼吸频率：<2 月龄≥60、2 月龄至 1 岁≥50、>1~5 岁≥40、>5 岁≥30 次/min。",
          "quote": "呼吸频率<2月龄，≥60次/min；2月龄至1岁，≥50次/min；>1~5岁，≥40次/min；>5岁，≥30次/min",
          "src": "REF-CAP2024",
          "page": 2
        }
      ]
    },
    {
      "id": "S_RETRACTION",
      "type": "SymptomSign",
      "name": "胸壁吸气性凹陷",
      "aliases": [
        "三凹征",
        "retractions"
      ],
      "summary": "重症 CAP 的重要体征；与高热、呼吸增快并存时提示病情严重。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "WHO 重症征象",
          "v": "2 月龄至 5 岁儿童出现胸壁吸气性凹陷、鼻翼扇动、呻吟之一，提示低氧血症，为重症肺炎。",
          "quote": "世界卫生组织推荐2月龄至5岁儿童出现胸壁吸气性凹陷、鼻翼扇动、呻吟之一，提示有低氧血症，为重症肺炎",
          "src": "REF-CAP2024",
          "page": 5
        },
        {
          "k": "严重度提示",
          "v": "高热伴胸壁吸气性凹陷和呼吸增快应视为病情严重。",
          "quote": "高热(腋温≥38.5℃)伴胸壁吸气性凹陷和呼吸增快(除外因哭吵、发热等所致者)应视为病情严重",
          "src": "REF-CAP2007A"
        }
      ]
    },
    {
      "id": "S_CRACKLES",
      "type": "SymptomSign",
      "name": "肺部湿啰音",
      "aliases": [
        "湿啰音",
        "crackles",
        "管状呼吸音"
      ],
      "summary": "3 岁以上儿童肺炎的重要听诊体征，与管状呼吸音并存时敏感性与特异性较高。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "听诊价值",
          "v": "3 岁以上小儿，肺部湿啰音和管状呼吸音敏感性 75%、特异性 57%。",
          "quote": "对于3岁以上的小儿，呼吸增快及胸部吸气性凹陷提示肺炎并不敏感，而肺部湿啰音和管状呼吸音却有较高敏感性(75%)和特异性(57%)",
          "src": "REF-CAP2007A"
        },
        {
          "k": "听诊表现",
          "v": "肺部听诊可有湿性啰音、管状呼吸音或呼吸音减低。",
          "quote": "肺部听诊可有湿性啰音、管状呼吸音或呼吸音减低",
          "src": "REF-CAP2024",
          "page": 2
        }
      ]
    },
    {
      "id": "S_RESTLESS",
      "type": "SymptomSign",
      "name": "烦躁不安",
      "aliases": [
        "烦躁",
        "restlessness"
      ],
      "summary": "患儿缺氧的重要症状；护理上应避免不必要操作以减少氧耗。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "缺氧信号",
          "v": "烦躁不安提示缺氧，应避免不必要操作以减少氧耗。",
          "quote": "烦躁不安是患儿缺氧的重要症状。应避免不必要操作以减少氧耗",
          "src": "REF-CAP2007B"
        },
        {
          "k": "极重症信号",
          "v": "出现意识障碍（嗜睡、昏迷、惊厥）之一，提示极重症肺炎。",
          "quote": "意识障碍（嗜睡、昏迷、惊厥）之一为极重症肺炎",
          "src": "REF-CAP2024",
          "page": 5
        }
      ]
    },
    {
      "id": "E_LAB",
      "type": "Exam",
      "name": "血常规与 CRP",
      "aliases": [
        "血常规",
        "C反应蛋白",
        "CRP"
      ],
      "summary": "CAP 常用实验室检查；但区分细菌与非细菌病原的敏感性和特异性均低，需结合临床判断。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "常规项目",
          "v": "可常规检测白细胞计数、中性粒细胞计数和相对百分数以及 CRP。",
          "quote": "CAP患儿可常规检测外周血白细胞计数、中性粒细胞计数和相对百分数以及C反应蛋白(CRP)，也可检测红细胞沉降率(ESR)、前降钙素(PCT)等",
          "src": "REF-CAP2007A"
        },
        {
          "k": "判读边界",
          "v": "这些指标区分细菌与非细菌病原的敏感性和特异性均低。",
          "quote": "但使用这些指标明确区分细菌与非细菌病原的敏感性和特异性均低",
          "src": "REF-CAP2007A"
        },
        {
          "k": "炎症标志物",
          "v": "推荐常规检测白细胞计数及分类、C 反应蛋白和降钙素原，但特异性不足。",
          "quote": "推荐常规检测外周血白细胞计数及分类、C反应蛋白和降钙素原（B），但这些指标的特异性不足。",
          "src": "REF-CAP2024",
          "page": 4
        }
      ]
    },
    {
      "id": "E_PATH",
      "type": "Exam",
      "name": "病原学检测",
      "aliases": [
        "病原检测",
        "培养",
        "PCR"
      ],
      "summary": "包括病原培养分离、免疫学特异性抗原和抗体检测、PCR 三类方法。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "三类方法",
          "v": "病原培养分离、免疫学特异性抗原和抗体检测、PCR 检测。",
          "quote": "儿童CAP病原特异性诊断方法大致分为3种：(1)病原培养分离；(2)免疫学特异性抗原和抗体检测；(3)应用聚合酶链反应(PCR)技术对病原特异性基因片段进行检测",
          "src": "REF-CAP2007B"
        },
        {
          "k": "检查时机",
          "v": "住院或重症患儿应及早进行病原学检查。",
          "quote": "住院或重症患儿及早进行病原学检查",
          "src": "REF-CAP2024",
          "page": 7
        }
      ]
    },
    {
      "id": "E_CXR",
      "type": "Exam",
      "name": "胸部X线",
      "aliases": [
        "胸片",
        "chest X-ray"
      ],
      "summary": "CAP 诊断与随访的重要影像学依据；轻度无合并症的急性下呼吸道感染不必常规拍片。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "随访指征",
          "v": "初始治疗 48~72 小时临床无改善或加重，应重新评估并考虑影像随访。",
          "quote": "开始治疗后48~72h临床无改善或加重",
          "src": "REF-CAP2024",
          "page": 4
        },
        {
          "k": "拍片指征",
          "v": "轻度无合并症的急性下呼吸道感染患儿不必常规拍摄胸片。",
          "quote": "对轻度无合并症的急性下呼吸道感染患儿不必常规拍摄胸片",
          "src": "REF-CAP2007A"
        },
        {
          "k": "肺不张随访",
          "v": "所有肺叶不张的 CAP 患儿应接受胸 X 线检查的全程随访和观察。",
          "quote": "所有肺叶不张的CAP患儿应接受胸X线检查的全程随访和观察",
          "src": "REF-CAP2007A"
        },
        {
          "k": "CT 分型",
          "v": "胸部 CT 主要分为大叶性肺炎、支气管肺炎、间质性肺炎三型。",
          "quote": "胸部CT主要分为大叶性肺炎、支气管肺炎、间质性肺炎3种类型",
          "src": "REF-CAP2024",
          "page": 4
        }
      ]
    },
    {
      "id": "E_SPO2",
      "type": "Exam",
      "name": "脉搏血氧饱和度",
      "aliases": [
        "血氧",
        "SpO2",
        "SaO2"
      ],
      "summary": "无创监测动脉氧合的手段；国外学者推荐对每一位住院 CAP 患儿均必须检测。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "吸氧指征",
          "v": "海平面呼吸空气下 SaO2≤0.92 或动脉血氧分压≤80 mmHg 为吸氧指征。",
          "quote": "吸氧指征：在海平面、呼吸空气条件下，SaO2≤0.92或动脉血氧分压≤80mmHg",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "住院必测",
          "v": "国外学者推荐对每一位住院 CAP 患儿均必须检测脉搏血氧饱和度。",
          "quote": "脉搏血氧饱和度的测定提供了非侵入性检测动脉氧合的手段，因此国外学者推荐对每一位住院CAP患儿均必须检测脉搏血氧饱和度",
          "src": "REF-CAP2007A"
        }
      ]
    },
    {
      "id": "NA_RESP",
      "type": "NursingAssessment",
      "name": "呼吸与氧合评估",
      "aliases": [
        "呼吸评估",
        "氧合评估"
      ],
      "summary": "护理呼吸评估聚焦呼吸频率、血氧饱和度与呼吸困难体征，是发现低氧血症的第一道关口。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "呼吸频率",
          "v": "按年龄判定呼吸增快：<2 个月 >60 次/min，2~12 个月 >50 次/min，>12 个月 >40 次/min。",
          "quote": "WHO对<5岁的儿童呼吸增快(tachypnoea)的判定标准：<2个月RR>60次/min；2~12个月RR>50次/min；>12个月RR>40次/min",
          "src": "REF-CAP2007A"
        },
        {
          "k": "血氧监测",
          "v": "住院患儿应检测脉搏血氧饱和度。",
          "quote": "国外学者推荐对每一位住院CAP患儿均必须检测脉搏血氧饱和度",
          "src": "REF-CAP2007A"
        }
      ]
    },
    {
      "id": "NA_TEMP",
      "type": "NursingAssessment",
      "name": "体温评估",
      "aliases": [
        "体温",
        "发热评估"
      ],
      "summary": "体温评估关注发热程度与热程；腋温≥38.5℃伴呼吸增快或吸气性凹陷提示病情严重。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "高热界值",
          "v": "腋温≥38.5℃伴胸壁吸气性凹陷和呼吸增快应视为病情严重。",
          "quote": "高热(腋温≥38.5℃)伴胸壁吸气性凹陷和呼吸增快(除外因哭吵、发热等所致者)应视为病情严重",
          "src": "REF-CAP2007A"
        },
        {
          "k": "监测频次",
          "v": "住院肺炎患儿至少每 4 小时监测 1 次体温、脉搏、呼吸和氧饱和度。",
          "quote": "对氧疗患儿应至少每4小时监测1次体温、脉搏、呼吸和氧饱和度",
          "src": "REF-CAP2024",
          "page": 6
        }
      ]
    },
    {
      "id": "NA_FAMILY",
      "type": "NursingAssessment",
      "name": "家庭照护能力评估",
      "aliases": [
        "家庭评估",
        "照护能力"
      ],
      "summary": "家庭治疗的前提是家长具备 CAP 护理与病情观察知识，护理评估应包含家庭照护能力。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "家庭治疗条件",
          "v": "家长须有 CAP 护理、病情观察的知识。",
          "quote": "家庭治疗的基本条件是家长须有CAP护理、病情观察的知识",
          "src": "REF-CAP2007B"
        },
        {
          "k": "住院指征",
          "v": "家庭不能提供恰当充分的观察和监护，是肺炎住院指征之一。",
          "quote": "家庭不能提供恰当充分的观察和监护",
          "src": "REF-CAP2024",
          "page": 5
        }
      ]
    },
    {
      "id": "NM_O2",
      "type": "NursingMeasure",
      "name": "氧疗",
      "aliases": [
        "oxygen therapy",
        "吸氧",
        "吸氧护理",
        "氧疗"
      ],
      "summary": "按指征给氧，按缺氧程度选择鼻导管、面罩或头罩，目标 SaO2 维持 0.92 以上；氧疗期间监测生命体征与血氧。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "监测频次",
          "v": "氧疗患儿应每 4 小时监测体温、脉率、RR 和 SaO2。",
          "quote": "氧疗患儿应每4小时监测体温、脉率、RR和SaO2",
          "src": "REF-CAP2007B"
        },
        {
          "k": "目标血氧",
          "v": "使 SaO2 维持在 0.92 以上。",
          "quote": "使SaO2维持在0.92以上",
          "src": "REF-CAP2007B"
        },
        {
          "k": "启动指征",
          "v": "呼吸空气条件下 SaO2≤0.92 或 PaO2≤60 mmHg 应予吸氧。",
          "quote": "呼吸空气条件下，SaO2≤0.92或PaO2≤60mmHg(1mmHg=0.133kPa)患儿，应予鼻导管/面罩/头罩吸氧",
          "src": "REF-CAP2007B"
        },
        {
          "k": "给氧方法",
          "v": "根据缺氧程度选择鼻导管、面罩或头罩给氧。",
          "quote": "给氧方法根据缺氧程度选择鼻导管、面罩、头罩等",
          "src": "REF-CAP2024",
          "page": 6
        }
      ]
    },
    {
      "id": "NM_FEVER",
      "type": "NursingMeasure",
      "name": "发热护理",
      "aliases": [
        "退热护理",
        "降温"
      ],
      "summary": "发热护理以舒适为目标，首选对乙酰氨基酚或布洛芬，不推荐儿童使用阿司匹林退热。",
      "evidence": [
        {
          "type": "共识",
          "title": "儿童呼吸安全用药专家共识：感冒和退热用药",
          "journal": "中国实用儿科杂志",
          "year": 2009
        }
      ],
      "details": [
        {
          "k": "首选药物",
          "v": "最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬。",
          "quote": "目前认为最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬",
          "src": "REF-ANTIPY"
        },
        {
          "k": "阿司匹林禁忌",
          "v": "急性呼吸道感染引起发热的儿童不应使用阿司匹林。",
          "quote": "世界卫生组织主张，急性呼吸道感染引起发热的儿童不应使用阿司匹林",
          "src": "REF-ANTIPY"
        },
        {
          "k": "交替给药",
          "v": "避免同时服用多种解热镇痛药，可采用交替给药方式退热。",
          "quote": "应避免同时服用多种解热镇痛药，可采用交替给药的方式退热，增加退热疗效",
          "src": "REF-ANTIPY"
        }
      ]
    },
    {
      "id": "NM_FLUID",
      "type": "NursingMeasure",
      "name": "补液护理",
      "aliases": [
        "静脉补液",
        "液体管理"
      ],
      "summary": "必须静脉补液时，总液量按基础代谢正常需要量的 80% 计算，并监测血清电解质。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "液量计算",
          "v": "总液量按基础代谢正常需要量的 80% 计算，监测血清电解质。",
          "quote": "如必须静脉补液，总液量按基础代谢正常需要量的80%计算，应监测血清电解质",
          "src": "REF-CAP2007B"
        },
        {
          "k": "电解质监测",
          "v": "补液时注意监测并纠正电解质紊乱。",
          "quote": "注意监测并纠正电解质紊乱",
          "src": "REF-CAP2024",
          "page": 6
        }
      ]
    },
    {
      "id": "NM_CHESTPT",
      "type": "NursingMeasure",
      "name": "胸部物理治疗",
      "aliases": [
        "拍背排痰",
        "胸部理疗"
      ],
      "summary": "指南明确：胸部物理治疗无确切益处，不必常规采用——这是容易被护理常规误用的一条证据。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "不常规采用",
          "v": "胸部物理治疗无确切益处，不必常规采用。",
          "quote": "胸部物理治疗无确切益处，不必常规采用",
          "src": "REF-CAP2007B"
        }
      ]
    },
    {
      "id": "T_ABX",
      "type": "Treatment",
      "name": "抗菌治疗",
      "aliases": [
        "抗生素治疗",
        "抗感染"
      ],
      "summary": "CAP 初始治疗为经验性抗菌治疗；口服抗生素安全有效，重症或口服困难时才考虑胃肠道外给药。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "抗菌指征",
          "v": "抗菌药物只用于细菌、肺炎支原体和衣原体肺炎等，单纯病毒性肺炎无使用指征。",
          "quote": "抗菌药物治疗应限于细菌、MP和衣原体肺炎等，单纯病毒性肺炎无使用抗菌药物指征。",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "经验治疗",
          "v": "初始治疗是经验性的，不能因等待病原学检测而延误治疗。",
          "quote": "初始治疗均是经验性的，不能因等待病原学检测而延误治疗。",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "轻症口服",
          "v": "轻症肺炎可口服抗菌药物，不强调联合用药。",
          "quote": "轻症肺炎可口服抗菌药物，不强调抗菌药物联合使用。",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "口服优先",
          "v": "CAP 患儿口服抗生素是安全有效的；仅重症或呕吐等口服难以吸收时考虑胃肠道外抗生素。",
          "quote": "CAP患儿口服抗生素是安全有效的。仅在重症肺炎或因呕吐等致口服难以吸收时才考虑胃肠道外抗生素疗法",
          "src": "REF-CAP2007B"
        },
        {
          "k": "疗程",
          "v": "初始治疗 48h 后评估；疗程一般用至热退且平稳、全身症状明显改善、呼吸道症状部分改善后 3~5d。",
          "quote": "初始治疗48h后应作病情和疗效评估，CAP抗生素疗程一般用至热退且平稳、全身症状明显改善、呼吸道症状部分改善后3~5d",
          "src": "REF-CAP2007B"
        },
        {
          "k": "喹诺酮禁用",
          "v": "喹诺酮类抗菌药避免用于 18 岁以下未成年人。",
          "quote": "喹诺酮类抗菌药避免用于18岁以下的未成年人",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "四环素慎用",
          "v": "四环素类抗菌药物慎用于 8 岁以下患儿。",
          "quote": "四环素类抗菌药物慎用于8岁以下患儿",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "SA 肺炎备选",
          "v": "怀疑金黄色葡萄球菌肺炎，首选苯唑西林或氯唑西林，备选万古霉素、利奈唑胺。",
          "quote": "怀疑SA肺炎，首选苯唑西林或氯唑西林，备选万古霉素、利奈唑胺",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "静脉给药",
          "v": "重症肺炎多选择静脉途径给药。",
          "quote": "重症肺炎多选择静脉途径给药",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "头孢曲松",
          "v": "重症经验方案可选头孢呋辛、头孢曲松或头孢噻肟。",
          "quote": "头孢呋辛或头孢曲松或头孢噻肟",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "SP 疗程",
          "v": "肺炎链球菌肺炎疗程一般 7~10 天。",
          "quote": "一般SP肺炎疗程7~10d",
          "src": "REF-CAP2024",
          "page": 7
        },
        {
          "k": "MP/CP 疗程",
          "v": "肺炎支原体/衣原体肺炎疗程一般 10~14 天。",
          "quote": "MP、CP肺炎疗程10~14d",
          "src": "REF-CAP2024",
          "page": 7
        }
      ]
    },
    {
      "id": "T_ANTIPY",
      "type": "Treatment",
      "name": "退热镇痛",
      "aliases": [
        "退热",
        "解热镇痛"
      ],
      "summary": "用于保持患儿舒适、有利咳嗽；儿童首选对乙酰氨基酚或布洛芬。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "使用目的",
          "v": "可以使用退热镇痛药，保持患儿舒适、有利咳嗽。",
          "quote": "可以使用退热镇痛药，保持患儿舒适、有利咳嗽",
          "src": "REF-CAP2007B"
        },
        {
          "k": "选药",
          "v": "最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬。",
          "quote": "目前认为最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬",
          "src": "REF-ANTIPY"
        }
      ]
    },
    {
      "id": "M_AMOX",
      "type": "Drug",
      "name": "阿莫西林",
      "aliases": [
        "amoxicillin",
        "阿莫西林/克拉维酸"
      ],
      "summary": "肺炎链球菌 CAP 的首选药物；4 个月~5 岁尤其重症者应使用大剂量。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "首选地位",
          "v": "4 个月~5 岁尤其重症者首选大剂量阿莫西林或阿莫西林/克拉维酸。",
          "quote": "4个月~5岁尤其重症者，必须考虑肺炎链球菌CAP，应该首选大剂量阿莫西林或阿莫西林/克拉维酸",
          "src": "REF-CAP2007B"
        },
        {
          "k": "首选人群",
          "v": "4 月龄至 5 岁轻症肺炎首选阿莫西林。",
          "quote": "4月龄至≤5岁首选阿莫西林",
          "src": "REF-CAP2024",
          "page": 6
        }
      ]
    },
    {
      "id": "M_AZITHRO",
      "type": "Drug",
      "name": "阿奇霉素",
      "aliases": [
        "azithromycin",
        "大环内酯类"
      ],
      "summary": "大环内酯类之一，用于肺炎支原体/衣原体肺炎；在青霉素类方案中作为替代选择。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "年龄分层",
          "v": "5 岁以上首选大环内酯类口服，8 岁以上也可选多西环素或米诺环素。",
          "quote": "5岁以上首选大环内酯类口服，8岁以上也可口服多西环素或米诺环素。",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "序贯疗程",
          "v": "阿奇霉素序贯治疗疗程一般不超过 10 天。",
          "quote": "阿奇霉素序贯治疗疗程一般不超过10d（A）。",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "替代选择",
          "v": "克拉霉素、阿奇霉素作为替代选择。",
          "quote": "克拉霉素、阿奇霉素作为替代选择",
          "src": "REF-CAP2007B"
        },
        {
          "k": "支原体首选",
          "v": "5 岁以上 CAP 可首选大环内酯类。",
          "quote": "5岁以上者肺炎支原体(MP)肺炎、肺炎衣原体(CP)肺炎比率较高，故均可首选大环内酯类",
          "src": "REF-CAP2007B"
        },
        {
          "k": "联合治疗",
          "v": "考虑合并肺炎支原体或衣原体肺炎时，可联合大环内酯类与头孢曲松或头孢噻肟。",
          "quote": "考虑合并有MP或CP肺炎，可联合使用大环内酯类+头孢曲松或头孢噻肟",
          "src": "REF-CAP2024",
          "page": 6
        }
      ]
    },
    {
      "id": "M_PARA",
      "type": "Drug",
      "name": "对乙酰氨基酚",
      "aliases": [
        "扑热息痛",
        "paracetamol",
        "acetaminophen"
      ],
      "summary": "儿童常用退热药；常规口服剂量 10~15 mg/kg，每 4~6 小时 1 次，疗程不超过 5 天。",
      "evidence": [
        {
          "type": "共识",
          "title": "儿童呼吸安全用药专家共识：感冒和退热用药",
          "journal": "中国实用儿科杂志",
          "year": 2009
        }
      ],
      "details": [
        {
          "k": "剂量",
          "v": "口服每次 10~15 mg/kg，或每日 1.5 g/m²，每 4~6 h 1 次；3~12 岁每 24 h 不超过 5 次，疗程不超过 5 d。",
          "quote": "儿童常规剂量：口服给药，每次10～15 mg/kg，或每日1.5 g/m²，每4～6 h 1次。3～12岁小儿每24 h不超过5次，疗程不超过5 d",
          "src": "REF-ANTIPY"
        },
        {
          "k": "避免叠加",
          "v": "应避免同时服用多种解热镇痛药。",
          "quote": "应避免同时服用多种解热镇痛药",
          "src": "REF-ANTIPY",
          "page": 5
        }
      ]
    },
    {
      "id": "M_IBU",
      "type": "Drug",
      "name": "布洛芬",
      "aliases": [
        "ibuprofen"
      ],
      "summary": "儿童常用退热药；推荐剂量 5~10 mg/kg，每 6~8 小时 1 次。",
      "evidence": [
        {
          "type": "共识",
          "title": "儿童呼吸安全用药专家共识：感冒和退热用药",
          "journal": "中国实用儿科杂志",
          "year": 2009
        }
      ],
      "details": [
        {
          "k": "剂量",
          "v": "5~10 mg/kg，每 6~8 h 1 次；美国允许 6 个月以上儿童使用。",
          "quote": "布洛芬的推荐剂量为5～10 mg/kg，6～8 h 1次。美国允许6个月以上儿童使用",
          "src": "REF-ANTIPY"
        },
        {
          "k": "交替给药",
          "v": "必要时可采用交替给药的方式退热。",
          "quote": "可采用交替给药的方式退热",
          "src": "REF-ANTIPY",
          "page": 5
        }
      ]
    },
    {
      "id": "C_EFFUSION",
      "type": "Complication",
      "name": "肺炎旁积液与脓胸",
      "aliases": [
        "胸腔积液",
        "脓胸",
        "parapneumonic effusion",
        "empyema"
      ],
      "summary": "CAP 的重要并发症。影像学提示中大量积液时首选胸腔超声评估；小量无并发症可先观察，大量或复杂性积液应早期引流。",
      "evidence": [
        {
          "type": "指南",
          "title": "IDSA/PIDS 2026: Chest Ultrasound in Children With Parapneumonic Effusion",
          "journal": "IDSA/PIDS",
          "year": 2026
        },
        {
          "type": "指南",
          "title": "IDSA/PIDS 2026: Pleural Fluid Drainage Versus Observation",
          "journal": "IDSA/PIDS",
          "year": 2026
        }
      ],
      "details": [
        {
          "k": "呼吸系统并发症谱",
          "v": "包括胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞及急性呼吸衰竭等。",
          "quote": "呼吸系统并发症：胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞以及急性呼吸衰竭等",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "超声评估",
          "v": "影像学提示中大量肺炎旁积液时，建议胸腔超声而非 CT/MRI 评估大小与复杂性。",
          "quote": "In children with radiographic evidence of a moderate to large parapneumonic effusion, the panel suggests obtaining a chest ultrasound over CT or MRI to characterize the size and complexity of the effusion",
          "src": "REF-IDSA-US"
        },
        {
          "k": "小量观察",
          "v": "小量无并发症的肺炎旁积液建议观察而非引流；大量/复杂性积液或血流动力学不稳定应早期引流。",
          "quote": "In children with small, uncomplicated parapneumonic effusions, the IDSA panel suggests observation over pleural drainage",
          "src": "REF-IDSA-DRAIN"
        },
        {
          "k": "纤溶选择",
          "v": "肺炎相关脓胸建议单用 tPA 而非 tPA+DNase。",
          "quote": "the panel suggests administering tPA alone over tPA and DNase",
          "src": "REF-IDSA-FIBRIN"
        },
        {
          "k": "胸管口径",
          "v": "需要引流时建议小口径（12Fr）胸管而非大口径（14Fr）。",
          "quote": "the panel members suggest the use of small-bore (12Fr) chest tubes over large-bore (14FR) tubes",
          "src": "REF-IDSA-TUBE"
        },
        {
          "k": "一线治疗",
          "v": "多数病例建议胸管引流+胸腔内纤溶作为一线，而非外科清创。",
          "quote": "the panel suggests using chest tube drainage and intrapleural fibrinolytics rather than surgical debridement as first-line therapy in most cases",
          "src": "REF-IDSA-DEBRID"
        }
      ]
    },
    {
      "id": "C_ATELECTASIS",
      "type": "Complication",
      "name": "肺不张",
      "aliases": [
        "atelectasis",
        "肺叶不张"
      ],
      "summary": "CAP 随访中的影像学问题；肺叶不张患儿需胸 X 线全程随访观察。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "随访要求",
          "v": "所有肺叶不张的 CAP 患儿应接受胸 X 线检查的全程随访和观察。",
          "quote": "所有肺叶不张的CAP患儿应接受胸X线检查的全程随访和观察",
          "src": "REF-CAP2007A"
        },
        {
          "k": "随访指征",
          "v": "首次胸 X 线片有肺不张或圆形病灶，属于影像随访指征。",
          "quote": "首次胸X线片有肺不张或圆形病灶",
          "src": "REF-CAP2024",
          "page": 4
        }
      ]
    },
    {
      "id": "PR_VACCINE",
      "type": "Prevention",
      "name": "疫苗接种",
      "aliases": [
        "肺炎链球菌疫苗",
        "流感疫苗",
        "预防接种"
      ],
      "summary": "现有百日咳、流感、肺炎链球菌、b 型流感嗜血杆菌疫苗；预防接种对减少 CAP 患病率效果肯定。",
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ],
      "details": [
        {
          "k": "疫苗清单",
          "v": "特异性预防包括 SP、b 型流感嗜血杆菌、流感、新冠和 RSV 疫苗等。",
          "quote": "疫苗：包括免疫规划类和非免疫规划类（SP疫苗、B型流感嗜血杆菌结合疫苗、流感病毒疫苗、新型冠状病毒疫苗、RSV疫苗等）。",
          "src": "REF-CAP2024",
          "page": 7
        },
        {
          "k": "疫苗种类",
          "v": "已有百日咳疫苗、流感病毒疫苗、肺炎链球菌疫苗、b 型流感嗜血杆菌疫苗等；预防接种对减少 CAP 患病率效果肯定。",
          "quote": "已有百日咳疫苗、流感病毒疫苗、肺炎链球菌疫苗、b型流感嗜血杆菌疫苗等，疫苗的预防接种对减少CAP患病率效果肯定",
          "src": "REF-CAP2007B"
        }
      ]
    },
    {
      "id": "NA_SEVERITY",
      "type": "NursingAssessment",
      "name": "严重度与住院指征评估",
      "summary": "评估重症肺炎危险因素与住院指征：年龄、基础疾病、病程、家庭观察条件，决定门诊还是住院。",
      "details": [
        {
          "k": "重症危险因素",
          "v": "年龄<2 月龄、有基础疾病、病程>1 周经积极治疗无好转是重症肺炎的危险因素。",
          "quote": "发生重症肺炎的危险因素（B）：（1）年龄<2月龄；（2）有基础疾病包括早产儿、先天性心脏病、支气管肺发育不良",
          "src": "REF-CAP2024",
          "page": 5
        },
        {
          "k": "住院指征",
          "v": "重症肺炎、存在重症危险因素的轻症肺炎、家庭不能提供恰当观察监护，满足任一项应住院。",
          "quote": "住院指征（≥1项）：（1）重症肺炎；（2）存在重症肺炎危险因素的轻症肺炎；（3）家庭不能提供恰当充分的观察和监护。",
          "src": "REF-CAP2024",
          "page": 5
        },
        {
          "k": "评估字段",
          "v": "病情评估包括一般反应、拒食或脱水征、意识障碍、呼吸频率、发绀、呼吸困难、氧饱和度、肺浸润范围、胸腔积液、肺外并发症。",
          "quote": "评估项目 一般反应 拒食或脱水征 意识障碍 呼吸频率 发绀 呼吸困难 氧饱和度 肺浸润范围 胸腔积液 肺外并发症",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "ICU 指征",
          "v": "吸入氧浓度≥0.60 且 SaO2≤0.92，或休克/意识障碍等，满足任一项应考虑重症监护。",
          "quote": "入住重症监护病房的指征（≥1项）：（1）吸入氧浓度≥0.60，SaO2≤0.92（海平面）或0.90（高原）；（2）休克和（或）意识障碍",
          "src": "REF-CAP2024",
          "page": 5
        }
      ]
    },
    {
      "id": "NM_SYMPTOM",
      "type": "NursingMeasure",
      "name": "对症护理与雾化配合",
      "summary": "发热、咳嗽咯痰可酌情退热祛痰；喘息时配合雾化吸入支气管舒张剂。",
      "details": [
        {
          "k": "对症处理",
          "v": "发热、咳嗽咯痰可酌情退热、祛痰；喘息时雾化沙丁胺醇或特布他林联合异丙托溴铵。",
          "quote": "对于发热、咳嗽咯痰患儿，可酌情给予退热、祛痰治疗；喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵（B）。",
          "src": "REF-CAP2024",
          "page": 6
        },
        {
          "k": "雾化前禁食",
          "v": "雾化前半小时尽量不进食，避免气雾刺激引起呕吐。",
          "quote": "雾化前半小时尽量不进食，避免雾化吸入过程中气雾刺激引起呕吐",
          "src": "REF-NEB2012",
          "page": 4
        }
      ]
    },
    {
      "id": "NM_NUTRITION",
      "type": "NursingMeasure",
      "name": "营养与作息支持",
      "summary": "均衡膳食、规律作息、充足睡眠和适量运动，支持恢复并减少复发。",
      "details": [
        {
          "k": "膳食与作息",
          "v": "均衡膳食、规律作息、充足睡眠、适量运动。",
          "quote": "均衡膳食、作息规律、充足睡眠、适量运动",
          "src": "REF-CAP2024",
          "page": 7
        }
      ]
    },
    {
      "id": "CAP_C_COINFECTION",
      "type": "Cause",
      "name": "混合感染",
      "summary": "儿童肺炎共感染并不少见，年龄越小越易发生；病毒-病毒、病毒-支原体、病毒-细菌、细菌-支原体组合各有年龄特点。",
      "details": [
        {
          "k": "共感染率",
          "v": "儿童肺炎共感染不少见，发生率为 20%~30%，年龄越小越易发生。",
          "quote": "儿童肺炎共感染不少见，发生率为20%~30%",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "年龄分布",
          "v": "病毒-病毒共感染多见于婴幼儿，病毒-支原体共感染多见于 5 岁以下儿童。",
          "quote": "病毒‑病毒共感染常见于婴幼儿，病毒‑MP共感染多见于5岁以下儿童",
          "src": "REF-CAP2024",
          "page": 2
        },
        {
          "k": "病毒+细菌",
          "v": "病毒-细菌共感染可见于任何年龄段儿童，重症肺炎中更应警惕。",
          "quote": "病毒‑细菌共感染可见于任何年龄段的儿童",
          "src": "REF-CAP2024",
          "page": 2
        }
      ]
    },
    {
      "id": "CAP_PR_GENERAL",
      "type": "Prevention",
      "name": "一般预防",
      "summary": "保持社交距离、正确佩戴口罩、手卫生与居室通风，减少儿童呼吸道感染暴露。",
      "details": [
        {
          "k": "呼吸道防护",
          "v": "保持社交距离、正确佩戴口罩，避免儿童在无有效防护下接触呼吸道感染者。",
          "quote": "保持社交距离，正确佩戴口罩，避免儿童在无有效防护的情况下与呼吸道感染者接触",
          "src": "REF-CAP2024",
          "page": 7
        },
        {
          "k": "手卫生",
          "v": "推荐儿童使用肥皂和流动水洗手。",
          "quote": "正确执行手卫生，推荐儿童使用肥皂和流动水洗手",
          "src": "REF-CAP2024",
          "page": 7
        },
        {
          "k": "居室通风",
          "v": "居室适当通风。",
          "quote": "居室适当通风",
          "src": "REF-CAP2024",
          "page": 7
        }
      ]
    },
    {
      "id": "P_RSV",
      "type": "Pathogen",
      "name": "呼吸道合胞病毒",
      "summary": "CAP 常见病毒病原，≤3 岁尤其≤6 月龄多见；以喘息为主，可无发热或低热。",
      "details": [
        {
          "k": "好发年龄",
          "v": "≤3 岁，尤其≤6 月龄。",
          "quote": "≤3岁，尤其≤6月龄",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "临床特征",
          "v": "喘息为主，无发热或低热，可有呼吸困难。",
          "quote": "喘息为主，无发热或低热，可有呼吸困难",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "并发症",
          "v": "少见，重症可出现呼吸衰竭、中毒性脑病等。",
          "quote": "少见，重症可出现呼吸衰竭、中毒性脑病等",
          "src": "REF-CAP2024",
          "page": 3
        }
      ]
    },
    {
      "id": "P_ADV",
      "type": "Pathogen",
      "name": "腺病毒",
      "summary": "6 月龄至 5 岁多见；起病急，持续高热、咳嗽、喘息，肺部细湿啰音或喘鸣音。",
      "details": [
        {
          "k": "好发年龄",
          "v": "6 月龄至 5 岁。",
          "quote": "6月龄至5岁",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "临床特征",
          "v": "起病急，持续高热、咳嗽、喘息；肺部细湿啰音和（或）喘鸣音，重者呼吸困难。",
          "quote": "起病急，持续高热、咳嗽、喘息，肺部有细湿啰音和（或）喘鸣音，重者出现呼吸困难",
          "src": "REF-CAP2024",
          "page": 3
        }
      ]
    },
    {
      "id": "P_IFV",
      "type": "Pathogen",
      "name": "流感病毒",
      "summary": "≤5 岁多见；中高热、咳嗽，部分有喘息，重者呼吸困难。",
      "details": [
        {
          "k": "好发年龄",
          "v": "≤5 岁。",
          "quote": "≤5岁",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "临床特征",
          "v": "中高热、咳嗽，部分有喘息，重者出现呼吸困难。",
          "quote": "中高热、咳嗽，部分有喘息，重者出现呼吸困难",
          "src": "REF-CAP2024",
          "page": 3
        }
      ]
    },
    {
      "id": "P_RHINO",
      "type": "Pathogen",
      "name": "鼻病毒等其他病毒",
      "summary": "除 RSV、流感、腺病毒外，鼻病毒、博卡病毒、偏肺病毒和冠状病毒也常见。",
      "details": [
        {
          "k": "常见性",
          "v": "鼻病毒、博卡病毒、偏肺病毒和冠状病毒亦常见。",
          "quote": "鼻病毒、博卡病毒、偏肺病毒和冠状病毒亦常见",
          "src": "REF-CAP2024",
          "page": 2
        }
      ]
    },
    {
      "id": "P_SA",
      "type": "Pathogen",
      "name": "金黄色葡萄球菌",
      "summary": "≤3 岁多见；高热、咳嗽、呼吸困难明显，易出现皮疹，体征出现早。",
      "details": [
        {
          "k": "好发年龄",
          "v": "≤3 岁。",
          "quote": "≤3岁",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "临床特征",
          "v": "高热、咳嗽、呼吸困难明显；易出现皮疹；呼吸音减低，散在湿啰音。",
          "quote": "高热、咳嗽、呼吸困难明显；易出现皮疹；体征出现较早，呼吸音减低，散在湿啰音",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "并发症",
          "v": "可并发肺脓肿、脓胸、脓气胸、肺大疱、坏死性肺炎等。",
          "quote": "肺脓肿、脓胸、脓气胸、肺大疱、坏死性肺炎等",
          "src": "REF-CAP2024",
          "page": 3
        }
      ]
    },
    {
      "id": "P_HI",
      "type": "Pathogen",
      "name": "流感嗜血杆菌",
      "summary": "≤3 岁多见；发热、咳嗽、气促，可有痉挛性咳嗽和喘息。",
      "details": [
        {
          "k": "好发年龄",
          "v": "≤3 岁。",
          "quote": "≤3岁",
          "src": "REF-CAP2024",
          "page": 3
        },
        {
          "k": "临床特征",
          "v": "发热、咳嗽、气促，可有痉挛性咳嗽，有时伴喘息。",
          "quote": "发热、咳嗽、气促，可有痉挛性咳嗽，有时可伴有喘息",
          "src": "REF-CAP2024",
          "page": 3
        }
      ]
    },
    {
      "id": "P_CP",
      "type": "Pathogen",
      "name": "肺炎衣原体",
      "summary": "5 岁以上多见；临床表现与 MP 肺炎相似，类似百日咳样咳嗽。",
      "details": [
        {
          "k": "好发年龄",
          "v": ">5 岁。",
          "quote": ">5岁",
          "src": "REF-CAP2024",
          "page": 4
        },
        {
          "k": "临床特征",
          "v": "与 MP 肺炎相似，类似百日咳样咳嗽。",
          "quote": "与MP肺炎相似，类似百日咳样咳嗽",
          "src": "REF-CAP2024",
          "page": 4
        }
      ]
    },
    {
      "id": "P_BP",
      "type": "Pathogen",
      "name": "百日咳鲍特菌",
      "summary": "国内婴儿百日咳报告增多，致病株对大环内酯类药物耐药常见。",
      "details": [
        {
          "k": "流行与耐药",
          "v": "国内婴儿百日咳报告病例数明显上升，致病株对大环内酯类药物耐药常见。",
          "quote": "国内婴儿百日咳报告病例数明显上升，且致病株对大环内酯类药物耐药常见",
          "src": "REF-CAP2024",
          "page": 2
        }
      ]
    },
    {
      "id": "CAP_C_HIGH_RISK",
      "type": "Cause",
      "name": "高危儿童",
      "summary": "年龄<2 月龄、早产/低出生体重、先天性心脏病、营养不良、免疫缺陷、哮喘等基础病患儿，重症风险更高。",
      "details": [
        {
          "k": "年龄与基础病",
          "v": "年龄<2 月龄、早产、先天性心脏病、支气管肺发育不良等是重症肺炎危险因素。",
          "quote": "发生重症肺炎的危险因素（B）：（1）年龄<2月龄；（2）有基础疾病包括早产儿、先天性心脏病、支气管肺发育不良",
          "src": "REF-CAP2024",
          "page": 5
        },
        {
          "k": "其他基础病",
          "v": "呼吸道畸形、严重过敏或哮喘、遗传代谢病、神经肌肉病、免疫缺陷、贫血、中重度营养不良、慢性肝肾病也增加重症风险。",
          "quote": "呼吸道畸形、严重过敏或哮喘、遗传代谢性疾病、神经和肌肉疾病、免疫缺陷病、贫血、Ⅱ度及以上营养不良、慢性肝肾疾病等",
          "src": "REF-CAP2024",
          "page": 5
        },
        {
          "k": "病程因素",
          "v": "病程>1 周、经积极治疗病情无好转，也是重症危险因素。",
          "quote": "病程>1周，经积极治疗，病情无好转",
          "src": "REF-CAP2024",
          "page": 5
        }
      ]
    },
    {
      "id": "CAP_M_MUCOLYTIC",
      "type": "Drug",
      "name": "止咳化痰药",
      "summary": "咳嗽咯痰可酌情祛痰；儿童不常规使用镇咳药，痰多时更应避免盲目镇咳。",
      "details": [
        {
          "k": "祛痰治疗",
          "v": "发热、咳嗽咯痰患儿可酌情给予退热、祛痰治疗。",
          "quote": "对于发热、咳嗽咯痰患儿，可酌情给予退热、祛痰治疗",
          "src": "REF-CAP2024",
          "page": 6
        }
      ]
    },
    {
      "id": "CAP_M_BRONCHODILATOR",
      "type": "Drug",
      "name": "止咳平喘药",
      "summary": "喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵。",
      "details": [
        {
          "k": "喘息雾化",
          "v": "喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵（B）。",
          "quote": "喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵（B）",
          "src": "REF-CAP2024",
          "page": 6
        }
      ]
    },
    {
      "id": "CAP_M_STEROID",
      "type": "Drug",
      "name": "糖皮质激素",
      "summary": "不推荐常规使用；喘憋明显、中毒症状明显的重症肺炎、大量胸腔渗出等可酌情短疗程使用。",
      "details": [
        {
          "k": "不推荐常规",
          "v": "不推荐常规使用糖皮质激素。",
          "quote": "不推荐常规使用糖皮质激素",
          "src": "REF-CAP2024",
          "page": 7
        },
        {
          "k": "短疗程指征",
          "v": "喘憋明显伴分泌物增多、中毒症状明显的重症肺炎、胸腔短期大量渗出、高热持续不退伴过强炎性反应可酌情短疗程（3~5 d）使用。",
          "quote": "下列情况可酌情短疗程（3~5 d）使用：喘憋明显伴呼吸道分泌物增多者；中毒症状明显的重症肺炎，如合并中毒性脑病、休克、脓毒症者、急性呼吸窘迫综合征者；胸腔短期有大量渗出者；肺炎高热持续不退伴过强炎性反应者",
          "src": "REF-CAP2024",
          "page": 7
        }
      ]
    },
    {
      "id": "CAP_M_ANTIHISTAMINE",
      "type": "Drug",
      "name": "抗组胺药",
      "summary": "不作为肺炎常规用药；合并过敏性鼻炎/哮喘时按相应疾病处理，急性咳嗽不推荐用抗组胺药缓解。",
      "attrs": [
        {
          "k": "使用边界",
          "v": "CAP 2024 未推荐常规使用；仅在合并过敏性疾病时按相应指南处理。"
        }
      ],
      "details": [
        {
          "k": "急性咳嗽不推荐",
          "v": "抗组胺药、减充血剂和含可待因的镇咳药对咳嗽症状无帮助。",
          "quote": "antihistamines, decongestants and codeine-containing cough medicines do not help cough symptoms",
          "src": "REF-NICE-NG120",
          "page": 9
        }
      ]
    },
    {
      "id": "CAT_CAP_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "结合临床表现、实验室检查、病原学与影像学综合判断；轻症初诊不常规拍胸片，重症或住院患儿尽早病原学检查。",
      "attrs": [
        {
          "k": "临床",
          "v": "发热、咳嗽、呼吸增快、胸壁吸气性凹陷、湿啰音等。"
        },
        {
          "k": "实验室",
          "v": "血常规、C 反应蛋白、病原学检查。"
        },
        {
          "k": "影像",
          "v": "胸部 X 线；按指征选择胸部 CT。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_CAP_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "社区获得性肺炎（CAP）指原本健康的儿童在医院外获得的感染性肺炎，累及肺实质和/或肺间质。",
      "attrs": [
        {
          "k": "定义要点",
          "v": "医院外获得；肺实质和/或肺间质受累；需与院内肺炎、吸入性肺炎等区分。"
        },
        {
          "k": "典型表现",
          "v": "发热、咳嗽、呼吸增快、呼吸困难、胸壁吸气性凹陷、湿啰音及胸部 X 线异常。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_CAP_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "病毒、细菌、非典型病原均可引起；年幼儿以病毒为主，年长儿肺炎支原体和细菌比例升高，需关注混合感染。",
      "attrs": [
        {
          "k": "病毒",
          "v": "呼吸道合胞病毒、流感病毒、腺病毒、鼻病毒等。"
        },
        {
          "k": "细菌",
          "v": "肺炎链球菌、金黄色葡萄球菌、流感嗜血杆菌等。"
        },
        {
          "k": "非典型",
          "v": "肺炎支原体、肺炎衣原体、百日咳鲍特菌等。"
        },
        {
          "k": "混合感染",
          "v": "儿童肺炎共感染并不少见，年龄越小越易发生。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_CAP_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "儿童呼吸道在解剖和生理上与成人不同，感染后更容易出现气道阻塞、肺不张和呼吸衰竭。",
      "attrs": [
        {
          "k": "上呼吸道",
          "v": "鼻咽管短、平、直；鼻腔短且无鼻毛，黏液腺分泌不足，气道易干燥、易充血。"
        },
        {
          "k": "下呼吸道",
          "v": "纤毛运动差、清除能力弱；气管支气管相对狭窄；肺泡数量少、弹力组织发育差。"
        },
        {
          "k": "临床意义",
          "v": "分泌物易潴留，炎症时易发生气道阻塞、肺不张；代偿能力弱，病情变化快。"
        },
        {
          "k": "来源",
          "v": "客户提供的结构参考；待《儿科护理学》/诸福棠原文核对，未伪造引文。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_CAP_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "轻症可口服；4 月龄~5 岁无基础病患儿首选阿莫西林；怀疑支原体/衣原体首选大环内酯类；按年龄和病情选择剂型与给药途径。",
      "attrs": [
        {
          "k": "一线",
          "v": "阿莫西林（4 月龄~5 岁无基础病患儿）。"
        },
        {
          "k": "非典型",
          "v": "阿奇霉素等大环内酯类。"
        },
        {
          "k": "对症",
          "v": "对乙酰氨基酚或布洛芬退热。"
        },
        {
          "k": "扩展",
          "v": "止咳化痰、平喘、糖皮质激素、抗组胺药按指征使用。"
        },
        {
          "k": "注意",
          "v": "喹诺酮类 <18 岁避免；四环素类 <8 岁慎用；重症静脉给药。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_CAP_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "围绕气道廓清、雾化、氧疗、发热、补液与家庭照护；氧疗期间监测血氧，雾化前后注意禁食与用氧安全。",
      "attrs": [
        {
          "k": "气道廓清",
          "v": "胸部物理治疗、体位引流、有效咳嗽。"
        },
        {
          "k": "雾化",
          "v": "雾化吸入支气管舒张剂或祛痰药，注意雾化前后禁食。"
        },
        {
          "k": "氧疗",
          "v": "按指征给氧，监测血氧与用氧安全。"
        },
        {
          "k": "基础护理",
          "v": "退热、补液、营养与家庭照护。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_CAP_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估重症危险因素、住院指征与 ICU 指征；关注呼吸频率、胸壁凹陷、发绀、意识状态、拒食/脱水和血氧。",
      "attrs": [
        {
          "k": "重症危险因素",
          "v": "年龄 <2 月龄、有基础疾病、病程 >1 周经积极治疗无好转。"
        },
        {
          "k": "住院指征",
          "v": "重症肺炎、存在危险因素的轻症肺炎、家庭不能提供观察监护。"
        },
        {
          "k": "评估字段",
          "v": "意识反应/意识障碍、发热时间、进食/脱水、呼吸频率、发绀、呼吸困难、血氧饱和度、肺部浸润范围、胸腔积液、并发症。"
        },
        {
          "k": "监测",
          "v": "呼吸频率、胸壁凹陷、发绀、意识、拒食/脱水、血氧饱和度。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_CAP_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "胸腔积液/脓胸、脓气胸、肺脓肿、坏死性肺炎、肺不张、呼吸衰竭等；中大量积液首选超声评估。",
      "attrs": [
        {
          "k": "胸腔积液/脓胸",
          "v": "中大量积液超声定位，必要时引流。"
        },
        {
          "k": "肺不张",
          "v": "气道分泌物阻塞或炎症后改变。"
        },
        {
          "k": "其他",
          "v": "脓气胸、肺脓肿、坏死性肺炎、呼吸衰竭。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_CAP_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "一般预防（口罩、社交距离、手卫生、通风）与特异性预防（按现行免疫规划接种疫苗）并重。",
      "attrs": [
        {
          "k": "一般预防",
          "v": "正确佩戴口罩、保持社交距离、手卫生、居室通风。"
        },
        {
          "k": "疫苗",
          "v": "按现行免疫规划接种肺炎链球菌、Hib、流感、新冠等疫苗。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAP_DEFINITION",
      "type": "Definition",
      "name": "CAP 定义与疾病负担",
      "summary": "原本健康的儿童在医院外获得的感染性肺炎；肺炎也是儿童期常见的感染性疾病。",
      "details": [
        {
          "k": "疾病定义",
          "v": "原本健康的儿童在医院外获得的感染性肺炎，包括入院后潜伏期内发病的肺炎。",
          "quote": "社区获得性肺炎（简称肺炎）是指原本健康的儿童在医院外获得的感染性肺炎，包括感染了具有明确潜伏期的病原体而在入院后潜伏期内发病的肺炎，是儿童期常见的感染性疾病",
          "src": "REF-CAP2024",
          "page": 1
        },
        {
          "k": "疾病负担",
          "v": "肺炎是儿童常见呼吸系统疾病，也是全球 5 岁以下儿童感染性疾病发病和死亡的主要原因。",
          "quote": "肺炎是儿童常见呼吸系统疾病，也是全球5岁以下儿童感染性疾病发病和死亡的主要原因",
          "src": "REF-CAP2024",
          "page": 2
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "REF-CAP2007A",
      "type": "Reference",
      "name": "儿童社区获得性肺炎管理指南（试行）（上）",
      "aliases": [
        "CAP 2007 上",
        "CAP2007 上篇"
      ],
      "summary": "中华医学会儿科学分会呼吸学组与《中华儿科杂志》编辑委员会 2006 年 10 月制定，2007 年发表于《中华儿科杂志》第 45 卷第 2 期。涵盖定义、证据水平、病原学、临床特征、放射学与实验室检查、严重度评估。",
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 2007;45(2)"
        },
        {
          "k": "性质",
          "v": "历史指南（非现行）"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（上）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ]
    },
    {
      "id": "REF-CAP2007B",
      "type": "Reference",
      "name": "儿童社区获得性肺炎管理指南（试行）（下）",
      "aliases": [
        "CAP 2007 下",
        "CAP2007 下篇"
      ],
      "summary": "同上指南的下篇（2007 年第 45 卷第 3 期），内容包括小结与循证水平、治疗（一般治疗与抗病原微生物治疗）、疫苗预防及实验室检查附件。",
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 2007;45(3)"
        },
        {
          "k": "性质",
          "v": "历史指南（非现行）"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（试行）（下）",
          "journal": "中华儿科杂志",
          "year": 2007
        }
      ]
    },
    {
      "id": "REF-IDSA-US",
      "type": "Reference",
      "name": "IDSA/PIDS 2026：胸腔超声评估肺炎旁积液与脓胸",
      "aliases": [
        "IDSA chest ultrasound"
      ],
      "summary": "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，给出胸腔超声用于评估积液大小与复杂性的推荐。",
      "attrs": [
        {
          "k": "发布",
          "v": "IDSA/PIDS 2026"
        },
        {
          "k": "证据",
          "v": "条件推荐 · 极低确定性"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "IDSA/PIDS 2026: Chest Ultrasound in Children With Parapneumonic Effusion",
          "journal": "IDSA/PIDS",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-IDSA-DRAIN",
      "type": "Reference",
      "name": "IDSA/PIDS 2026：胸腔积液引流与观察",
      "aliases": [
        "IDSA drainage vs observation"
      ],
      "summary": "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较小量无并发症积液的观察策略与胸腔引流。",
      "attrs": [
        {
          "k": "发布",
          "v": "IDSA/PIDS 2026"
        },
        {
          "k": "证据",
          "v": "条件推荐 · 极低确定性"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "IDSA/PIDS 2026: Pleural Fluid Drainage Versus Observation",
          "journal": "IDSA/PIDS",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-IDSA-FIBRIN",
      "type": "Reference",
      "name": "IDSA/PIDS 2026：tPA 单药与 tPA+DNase 纤溶",
      "aliases": [
        "IDSA tPA DNase"
      ],
      "summary": "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较胸腔内 tPA 单药与 tPA 联合 DNase 的纤溶方案。",
      "attrs": [
        {
          "k": "发布",
          "v": "IDSA/PIDS 2026"
        },
        {
          "k": "证据",
          "v": "条件推荐 · 低确定性"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "IDSA/PIDS 2026: tPA and DNase or tPA Alone for Fibrinolysis",
          "journal": "IDSA/PIDS",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-IDSA-TUBE",
      "type": "Reference",
      "name": "IDSA/PIDS 2026：胸管口径选择",
      "aliases": [
        "IDSA chest tube size"
      ],
      "summary": "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较小口径与大口径胸管。",
      "attrs": [
        {
          "k": "发布",
          "v": "IDSA/PIDS 2026"
        },
        {
          "k": "证据",
          "v": "条件推荐 · 极低确定性"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "IDSA/PIDS 2026: The Choice of Chest Tube Size",
          "journal": "IDSA/PIDS",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-IDSA-DEBRID",
      "type": "Reference",
      "name": "IDSA/PIDS 2026：引流与外科清创",
      "aliases": [
        "IDSA drainage vs debridement"
      ],
      "summary": "PIDS/IDSA 儿童肺炎旁积液与脓胸指南中的一篇，比较胸管引流联合纤溶与外科清创。",
      "attrs": [
        {
          "k": "发布",
          "v": "IDSA/PIDS 2026"
        },
        {
          "k": "证据",
          "v": "条件推荐 · 极低确定性"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "IDSA/PIDS 2026: Pleural Fluid Drainage Compared to Surgical Debridement",
          "journal": "IDSA/PIDS",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-ANTIPY",
      "type": "Reference",
      "name": "儿童呼吸安全用药专家共识：感冒和退热用药",
      "aliases": [
        "退热用药共识 2009"
      ],
      "summary": "发表于《中国实用儿科杂志》2009 年第 24 卷第 6 期，覆盖儿童感冒与退热用药，包括对乙酰氨基酚、布洛芬的剂量与阿司匹林禁忌。",
      "attrs": [
        {
          "k": "发布",
          "v": "中国实用儿科杂志 2009;24(6)"
        },
        {
          "k": "性质",
          "v": "专家共识"
        }
      ],
      "evidence": [
        {
          "type": "共识",
          "title": "儿童呼吸安全用药专家共识：感冒和退热用药",
          "journal": "中国实用儿科杂志",
          "year": 2009
        }
      ]
    },
    {
      "id": "REF-ASTHMA2025",
      "type": "Reference",
      "name": "儿童支气管哮喘诊断与防治指南（2025）",
      "summary": "中华医学会儿科学分会呼吸学组等 2025 年发布的儿童哮喘诊断与防治指南，覆盖定义、诊断、控制评估、分级治疗、急性发作与长期管理。",
      "aliases": [
        "哮喘 2025",
        "儿童哮喘 2025",
        "哮喘指南2025"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2025"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童支气管哮喘诊断与防治指南（2025）",
          "journal": "中华儿科杂志",
          "year": 2025
        }
      ]
    },
    {
      "id": "REF-CAP2024",
      "type": "Reference",
      "name": "儿童社区获得性肺炎管理指南（2024修订）",
      "summary": "中华医学会儿科学分会呼吸学组等 2024 年发布的儿童社区获得性肺炎管理指南，覆盖病原、临床特征、影像、严重度评估、治疗与预防。",
      "aliases": [
        "CAP 2024",
        "儿童CAP 2024",
        "社区获得性肺炎2024"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2024"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童社区获得性肺炎管理指南（2024修订）",
          "journal": "中华儿科杂志",
          "year": 2024
        }
      ]
    },
    {
      "id": "REF-GINA2026",
      "type": "Reference",
      "name": "全球哮喘防治创议（GINA）2026",
      "summary": "Global Initiative for Asthma 2026 年更新版，覆盖成人、青少年与 6–11 岁儿童哮喘的定义、诊断、分级治疗、急性发作与长期管理。",
      "aliases": [
        "GINA 2026",
        "GINA2026"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Global Initiative for Asthma · 2026"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "全球哮喘防治创议（GINA）2026",
          "journal": "Global Initiative for Asthma",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-BTS-SDB2023",
      "type": "Reference",
      "name": "BTS 儿童睡眠呼吸障碍指南 2023",
      "summary": "British Thoracic Society 2023 年儿童睡眠呼吸障碍诊断与监测指南，涵盖问卷、脉氧、CRSS、PSG、家庭监测与术前评估。",
      "aliases": [
        "BTS SDB 2023",
        "BTS 2023"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Thorax · 2023"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "BTS 儿童睡眠呼吸障碍指南 2023",
          "journal": "Thorax",
          "year": 2023
        }
      ]
    },
    {
      "id": "REF-NICE-QS122",
      "type": "Reference",
      "name": "NICE QS122 儿童毛细支气管炎质量标准 2016",
      "summary": "NICE 毛细支气管炎质量标准，含抗生素使用、自限性说明、家庭安全信息与重症识别要点。",
      "aliases": [
        "NICE QS122",
        "NICE 2016"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "NICE · 2016"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "质量标准",
          "title": "NICE QS122 儿童毛细支气管炎质量标准 2016",
          "journal": "NICE",
          "year": 2016
        }
      ]
    },
    {
      "id": "REF-ASTHMA2004",
      "type": "Reference",
      "name": "儿童支气管哮喘防治常规（试行）2004",
      "summary": "中华医学会儿科学分会呼吸学组 2003 年修订、2004 年发表的儿童哮喘防治常规，含定义、诊断、分期与治疗。",
      "aliases": [
        "哮喘常规 2004",
        "儿童哮喘 2004"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2004"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童支气管哮喘防治常规（试行）2004",
          "journal": "中华儿科杂志",
          "year": 2004
        }
      ]
    },
    {
      "id": "REF-ASTHMA-SEVERE2004",
      "type": "Reference",
      "name": "哮喘危重状态的诊断和治疗 2004",
      "summary": "儿童哮喘危重状态的识别与处理文献，含危重评估、氧疗、支气管舒张剂与全身激素使用。",
      "aliases": [
        "哮喘危重 2004"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2004"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "哮喘危重状态的诊断和治疗 2004",
          "journal": "中华儿科杂志",
          "year": 2004
        }
      ]
    },
    {
      "id": "REF-ASTHMA-INTL2012",
      "type": "Reference",
      "name": "儿童哮喘国际共识 2012",
      "summary": "iCAALL 2012 年儿童哮喘国际共识中译本，强调疾病控制、患者教育、诱因回避、定期评估与药物治疗。",
      "aliases": [
        "儿童哮喘国际共识"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2012"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童哮喘国际共识 2012",
          "journal": "中华儿科杂志",
          "year": 2012
        }
      ]
    },
    {
      "id": "REF-CC2008",
      "type": "Reference",
      "name": "儿童慢性咳嗽诊断与治疗指南（试行）2008",
      "summary": "中华医学会儿科学分会呼吸学组 2008 年发表的儿童慢性咳嗽诊治指南，含定义、年龄相关病因、诊断程序与治疗原则。",
      "aliases": [
        "慢性咳嗽 2008",
        "慢性咳嗽指南"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2008"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童慢性咳嗽诊断与治疗指南（试行）2008",
          "journal": "中华儿科杂志",
          "year": 2008
        }
      ]
    },
    {
      "id": "REF-NICE-NG120",
      "type": "Reference",
      "name": "NICE NG120 急性咳嗽抗菌药物处方 2019",
      "summary": "NICE 急性咳嗽抗菌药物处方指南，覆盖儿童与成人急性咳嗽（上呼吸道感染或急性支气管炎）的评估、自我照护、抗生素与复诊建议。",
      "aliases": [
        "NICE NG120",
        "急性咳嗽抗菌药物"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "NICE · 2019"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "NICE NG120 急性咳嗽抗菌药物处方 2019",
          "journal": "NICE",
          "year": 2019
        }
      ]
    },
    {
      "id": "REF-URI2013",
      "type": "Reference",
      "name": "中国儿童普通感冒规范诊治专家共识（2013年）",
      "summary": "中国儿童普通感冒规范诊治专家共识（2013年），涵盖定义、病原与危险因素、临床表现、诊断鉴别、治疗与预防。",
      "aliases": [
        "普通感冒共识 2013",
        "儿童感冒共识"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中国实用儿科杂志 · 2013"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "共识",
          "title": "中国儿童普通感冒规范诊治专家共识（2013年）",
          "journal": "中国实用儿科杂志",
          "year": 2013
        }
      ]
    },
    {
      "id": "REF-RRTI2008",
      "type": "Reference",
      "name": "反复呼吸道感染的临床概念和处理原则 2008",
      "summary": "中华医学会儿科学分会呼吸学组 2008 年发表的反复呼吸道感染概念与处理原则，含上/下呼吸道感染分类、判断条件与处理。",
      "aliases": [
        "反复呼吸道感染 2008",
        "反复感染 2008"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2008"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "反复呼吸道感染的临床概念和处理原则 2008",
          "journal": "中华儿科杂志",
          "year": 2008
        }
      ]
    },
    {
      "id": "REF-BO2012",
      "type": "Reference",
      "name": "儿童闭塞性细支气管炎的诊断与治疗建议 2012",
      "summary": "中华医学会儿科学分会呼吸学组 2012 年发表的儿童闭塞性细支气管炎诊断与治疗建议，含病因、临床诊断、影像、肺功能与治疗。",
      "aliases": [
        "BO 2012",
        "闭塞性细支气管炎 2012"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中华儿科杂志 · 2012"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童闭塞性细支气管炎的诊断与治疗建议 2012",
          "journal": "中华儿科杂志",
          "year": 2012
        }
      ]
    },
    {
      "id": "REF-PFT2014",
      "type": "Reference",
      "name": "儿童肺功能检测及评估专家共识 2014",
      "summary": "儿童肺功能检测及评估专家共识，含肺通气功能、支气管舒张试验与临床判读。",
      "aliases": [
        "肺功能 2014",
        "儿童肺功能共识"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "临床儿科杂志 · 2014"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "共识",
          "title": "儿童肺功能检测及评估专家共识 2014",
          "journal": "临床儿科杂志",
          "year": 2014
        }
      ]
    },
    {
      "id": "REF-NEB2012",
      "type": "Reference",
      "name": "儿童常见呼吸道疾病雾化吸入治疗专家共识 2012",
      "summary": "儿童常见呼吸道疾病雾化吸入治疗专家共识，含雾化装置、常用药物、哮喘/毛细支气管炎/急性支气管炎等方案与护理要点。",
      "aliases": [
        "雾化共识 2012",
        "儿童雾化 2012"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "中国实用儿科杂志 · 2012"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "共识",
          "title": "儿童常见呼吸道疾病雾化吸入治疗专家共识 2012",
          "journal": "中国实用儿科杂志",
          "year": 2012
        }
      ]
    },
    {
      "id": "REF-NEB-STEROID2014",
      "type": "Reference",
      "name": "糖皮质激素雾化吸入疗法在儿科应用的专家共识（2014 修订）",
      "summary": "糖皮质激素雾化吸入疗法在儿科应用的专家共识（2014 年修订版），含适应证、药物选择、剂量与注意事项。",
      "aliases": [
        "激素雾化 2014",
        "雾化激素 2014"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "临床儿科杂志 · 2014"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "共识",
          "title": "糖皮质激素雾化吸入疗法在儿科应用的专家共识（2014 修订）",
          "journal": "临床儿科杂志",
          "year": 2014
        }
      ]
    },
    {
      "id": "REF-LARYNGO2020",
      "type": "Reference",
      "name": "儿童喉软化症诊断与治疗临床实践指南（2020）",
      "summary": "中国妇幼保健学会微创分会儿童耳鼻咽喉学组 2020 年发布的儿童喉软化症诊断与治疗临床实践指南，含定义、分度、喉镜诊断、保守治疗与声门上成形术。",
      "aliases": [
        "喉软化 2020",
        "喉软化指南"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "临床耳鼻咽喉头颈外科杂志 · 2020"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "儿童喉软化症诊断与治疗临床实践指南（2020）",
          "journal": "临床耳鼻咽喉头颈外科杂志",
          "year": 2020
        }
      ]
    },
    {
      "id": "REF-FUNGAL2023",
      "type": "Reference",
      "name": "Management of pulmonary aspergillosis in children: a systematic review",
      "summary": "2023 年意大利儿科学杂志发表的儿童肺曲霉病系统综述，覆盖高危宿主、影像与真菌标志物、伏立康唑/两性霉素 B 及预防。",
      "aliases": [
        "儿童肺曲霉病 2023",
        "fungal pneumonia 2023"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Italian Journal of Pediatrics · 2023"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "系统综述",
          "title": "Management of pulmonary aspergillosis in children: a systematic review",
          "journal": "Italian Journal of Pediatrics",
          "year": 2023
        }
      ]
    },
    {
      "id": "REF-TB-WHO2026",
      "type": "Reference",
      "name": "WHO 结核病实况报道（2026）",
      "summary": "世界卫生组织 2026 年结核病实况报道，含传播、儿童风险、症状、快速诊断、4–6 个月治疗方案、BCG 与结核预防治疗。",
      "aliases": [
        "WHO TB 2026",
        "结核病实况报道"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "World Health Organization · 2026"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "实况报道",
          "title": "WHO 结核病实况报道（2026）",
          "journal": "World Health Organization",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-TB-REVIEW2023",
      "type": "Reference",
      "name": "What's new in childhood tuberculosis",
      "summary": "2023 年 Current Opinion in Pediatrics 儿童结核综述，重点介绍 WHO 2022 更新：Xpert Ultra、粪便标本、短程方案与细菌学确认。",
      "aliases": [
        "儿童结核 2023",
        "childhood TB 2023"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Current Opinion in Pediatrics · 2023"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "What's new in childhood tuberculosis",
          "journal": "Current Opinion in Pediatrics",
          "year": 2023
        }
      ]
    },
    {
      "id": "REF-LUNG-ABSCESS2026",
      "type": "Reference",
      "name": "Pediatric lung abscesses: a 13-year journey from diagnosis to treatment",
      "summary": "2026 年 BMC Infectious Diseases 的 13 年儿童肺脓肿队列，报告发热/咳嗽/呼吸困难表现、CT 与超声、4–6 周抗生素及经皮引流。",
      "aliases": [
        "儿童肺脓肿 2026",
        "pediatric lung abscess"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "BMC Infectious Diseases · 2026"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "队列研究",
          "title": "Pediatric lung abscesses: a 13-year journey from diagnosis to treatment",
          "journal": "BMC Infectious Diseases",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-LUNG-ABSCESS2024",
      "type": "Reference",
      "name": "Diagnostic and Therapeutic Approach in Pediatric Pulmonary Abscess: Two Cases and Literature Review",
      "summary": "2024 年 Journal of Clinical Medicine 儿童肺脓肿病例与文献综述，含原发/继发分类、CT 诊断、抗生素与手术边界。",
      "aliases": [
        "儿童肺脓肿 2024",
        "pulmonary abscess review"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Journal of Clinical Medicine · 2024"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "Diagnostic and Therapeutic Approach in Pediatric Pulmonary Abscess: Two Cases and Literature Review",
          "journal": "Journal of Clinical Medicine",
          "year": 2024
        }
      ]
    },
    {
      "id": "REF-PNEUMOTHORAX2012",
      "type": "Reference",
      "name": "Pediatric spontaneous pneumothorax",
      "summary": "2012 年 Pediatric Emergency Care 儿童自发性气胸综述，讨论儿童气胸的流行病学、病理生理、诊断与急诊处理争议。",
      "aliases": [
        "儿童气胸 2012",
        "pediatric spontaneous pneumothorax"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Pediatric Emergency Care · 2012"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "Pediatric spontaneous pneumothorax",
          "journal": "Pediatric Emergency Care",
          "year": 2012
        }
      ]
    },
    {
      "id": "REF-PNEUMOTHORAX2023",
      "type": "Reference",
      "name": "APSA 儿童原发性自发性气胸系统综述（2023）",
      "summary": "美国小儿外科协会 2023 年系统综述，回答青春期原发性自发性气胸的初始处理、影像、手术时机、VATS 与复发处理。",
      "aliases": [
        "儿童气胸 2023",
        "APSA pneumothorax"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Journal of Pediatric Surgery · 2023"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "系统综述",
          "title": "APSA 儿童原发性自发性气胸系统综述（2023）",
          "journal": "Journal of Pediatric Surgery",
          "year": 2023
        }
      ]
    },
    {
      "id": "REF-PNEUMOTHORAX2020",
      "type": "Reference",
      "name": "Management of Spontaneous Pneumothorax in Children: A Systematic Review and Meta-Analysis",
      "summary": "2020 年欧洲小儿外科杂志系统综述与荟萃分析，比较儿童原发性自发性气胸保守、抽吸/引流与手术的住院时间和复发率。",
      "aliases": [
        "儿童气胸 2020",
        "pneumothorax meta-analysis"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "European Journal of Pediatric Surgery · 2020"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "系统综述",
          "title": "Management of Spontaneous Pneumothorax in Children: A Systematic Review and Meta-Analysis",
          "journal": "European Journal of Pediatric Surgery",
          "year": 2020
        }
      ]
    },
    {
      "id": "REF-BRONCHIECTASIS-LANCET2018",
      "type": "Reference",
      "name": "Bronchiectasis in children: diagnosis and treatment",
      "summary": "2018 年 Lancet 儿童支气管扩张诊断与治疗综述，讨论不可逆扩张定义、早期可逆性、诊断与治疗争议。",
      "aliases": [
        "儿童支气管扩张 2018",
        "Lancet bronchiectasis"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "The Lancet · 2018"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "Bronchiectasis in children: diagnosis and treatment",
          "journal": "The Lancet",
          "year": 2018
        }
      ]
    },
    {
      "id": "REF-BRONCHIECTASIS2021",
      "type": "Reference",
      "name": "ERS guidelines for the management of children and adolescents with bronchiectasis",
      "summary": "欧洲呼吸学会 2021 年儿童与青少年支气管扩张管理指南，覆盖定义、诊断、急性加重抗菌治疗、病原清除、长期抗生素、气道廓清与监测。",
      "aliases": [
        "儿童支气管扩张 ERS 2021",
        "ERS bronchiectasis"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "European Respiratory Journal · 2021"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "ERS guidelines for the management of children and adolescents with bronchiectasis",
          "journal": "European Respiratory Journal",
          "year": 2021
        }
      ]
    },
    {
      "id": "REF-BRONCHIECTASIS2024",
      "type": "Reference",
      "name": "Therapeutic Management of Bronchiectasis in Children and Adolescents: A Concise Narrative Review",
      "summary": "2024 年 Journal of Clinical Medicine 儿童支气管扩张治疗综述，整理 ERS/TSANZ 指南中的气道廓清、祛痰药、抗生素、疫苗与手术边界。",
      "aliases": [
        "儿童支气管扩张 2024",
        "bronchiectasis review"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Journal of Clinical Medicine · 2024"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "Therapeutic Management of Bronchiectasis in Children and Adolescents: A Concise Narrative Review",
          "journal": "Journal of Clinical Medicine",
          "year": 2024
        }
      ]
    },
    {
      "id": "REF-PBB2017",
      "type": "Reference",
      "name": "CHEST Guideline: Management of Children With Chronic Wet Cough and Protracted Bacterial Bronchitis",
      "summary": "CHEST 2017 年儿童慢性湿咳与迁延性细菌性支气管炎指南，回答抗生素疗程、进一步检查与转诊指征。",
      "aliases": [
        "儿童 PBB 2017",
        "CHEST PBB"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Chest · 2017"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "指南",
          "title": "CHEST Guideline: Management of Children With Chronic Wet Cough and Protracted Bacterial Bronchitis",
          "journal": "Chest",
          "year": 2017
        }
      ]
    },
    {
      "id": "REF-PBB2020",
      "type": "Reference",
      "name": "When the Cough Does Not Improve: A Review on Protracted Bacterial Bronchitis in Children",
      "summary": "2020 年 Frontiers in Pediatrics 儿童迁延性细菌性支气管炎综述，覆盖临床诊断、常见病原、阿莫西林克拉维酸与支气管扩张风险。",
      "aliases": [
        "儿童 PBB 2020",
        "PBB review"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Frontiers in Pediatrics · 2020"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "When the Cough Does Not Improve: A Review on Protracted Bacterial Bronchitis in Children",
          "journal": "Frontiers in Pediatrics",
          "year": 2020
        }
      ]
    },
    {
      "id": "REF-FOREIGN-BODY2023",
      "type": "Reference",
      "name": "Foreign Body Aspiration and Ingestion in Children",
      "summary": "2023 年 Acta Clinica Croatica 儿童异物吸入与吞入综述，含高危年龄、症状、影像、支气管镜、麻醉管理与预防。",
      "aliases": [
        "儿童气道异物 2023",
        "foreign body aspiration"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Acta Clinica Croatica · 2023"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "Foreign Body Aspiration and Ingestion in Children",
          "journal": "Acta Clinica Croatica",
          "year": 2023
        }
      ]
    },
    {
      "id": "REF-CROUP2018",
      "type": "Reference",
      "name": "Croup: Diagnosis and Management（2018）",
      "summary": "2018 年 American Family Physician 儿童喉炎诊断与处理综述，含典型表现、检查边界、地塞米松与雾化肾上腺素。",
      "aliases": [
        "喉炎 2018",
        "croup 2018"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "American Family Physician · 2018"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "Croup: Diagnosis and Management（2018）",
          "journal": "American Family Physician",
          "year": 2018
        }
      ]
    },
    {
      "id": "REF-CROUP2014",
      "type": "Reference",
      "name": "Croup（BMJ Clinical Evidence 2014）",
      "summary": "2014 年 BMJ Clinical Evidence 喉炎综述，含定义、病原、病程、鉴别与治疗证据。",
      "aliases": [
        "喉炎 2014",
        "croup clinical evidence"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "BMJ Clinical Evidence · 2014"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "系统综述",
          "title": "Croup（BMJ Clinical Evidence 2014）",
          "journal": "BMJ Clinical Evidence",
          "year": 2014
        }
      ]
    },
    {
      "id": "REF-CROUP2026",
      "type": "Reference",
      "name": "Croup: Rapid Evidence Review（2026）",
      "summary": "2026 年 American Family Physician 儿童喉炎快速循证综述，含典型表现、鉴别、地塞米松与雾化肾上腺素、复发评估。",
      "aliases": [
        "喉炎 2026",
        "croup 2026",
        "急性喉炎"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "American Family Physician · 2026"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "综述",
          "title": "Croup: Rapid Evidence Review（2026）",
          "journal": "American Family Physician",
          "year": 2026
        }
      ]
    },
    {
      "id": "REF-CROUP-COCHRANE2023",
      "type": "Reference",
      "name": "Glucocorticoids for croup in children（Cochrane 2023）",
      "summary": "2023 年 Cochrane 系统综述，评估儿童喉炎使用糖皮质激素对症状评分、住院和复诊的影响。",
      "aliases": [
        "喉炎激素 2023",
        "croup steroid"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "Cochrane Database of Systematic Reviews · 2023"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "系统综述",
          "title": "Glucocorticoids for croup in children（Cochrane 2023）",
          "journal": "Cochrane Database of Systematic Reviews",
          "year": 2023
        }
      ]
    },
    {
      "id": "REF-PERTUSSIS2024",
      "type": "Reference",
      "name": "Expert consensus for pertussis in children: new concepts in diagnosis and treatment",
      "summary": "2024 年 World Journal of Pediatrics 儿童百日咳专家共识，含三期病程、重症高危、qPCR/培养、TMP-SMX/大环内酯/哌拉西林与隔离。",
      "aliases": [
        "儿童百日咳 2024",
        "pertussis consensus"
      ],
      "attrs": [
        {
          "k": "发布",
          "v": "World Journal of Pediatrics · 2024"
        },
        {
          "k": "性质",
          "v": "指南 / 共识"
        }
      ],
      "evidence": [
        {
          "type": "共识",
          "title": "Expert consensus for pertussis in children: new concepts in diagnosis and treatment",
          "journal": "World Journal of Pediatrics",
          "year": 2024
        }
      ]
    },
    {
      "id": "D_URI",
      "type": "Disease",
      "name": "急性上呼吸道感染",
      "summary": "鼻、咽、喉的急性感染，儿童最常见，多为病毒性、自限性；护理重点在症状观察、退热、补液与交叉感染预防。",
      "aliases": [
        "上感",
        "普通感冒",
        "acute URI"
      ],
      "attrs": [
        {
          "k": "临床类型",
          "v": "普通感冒、急性咽炎、扁桃体炎、喉炎。"
        },
        {
          "k": "分层提示",
          "v": "按主要受累部位和体征区分；扁桃体炎需注意链球菌感染与并发症。"
        }
      ],
      "details": [
        {
          "k": "常见病原",
          "v": "以病毒为主，不应常规使用抗菌药物。",
          "quote": "由于大部分上呼吸道感染系病毒感染，故不应滥用抗菌药物",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "照护重点",
          "v": "护理恰当、营养与卫生习惯、预防交叉感染是反复上呼吸道感染处理原则的一部分。",
          "quote": "养成良好的卫生习惯、预防交叉感染",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "反复感染定义",
          "v": "反复呼吸道感染指 1 年内上、下呼吸道感染次数频繁，超出正常范围。",
          "quote": "反复呼吸道感染指1年以内发生上、下呼吸道感染的次数频繁，超出正常范围。",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "定义",
          "v": "普通感冒即急性鼻咽炎，是上呼吸道感染最常见类型。",
          "quote": "普通感冒即急性鼻咽炎，是上呼吸道感染",
          "src": "REF-URI2013",
          "page": 1
        },
        {
          "k": "诱因",
          "v": "营养不良、贫血、维生素 AD 缺乏、疲劳、着凉、拥挤和空气污染等是诱因。",
          "quote": "营养不良、贫血、维生素AD 缺乏、过度疲劳、着凉或缺乏锻炼、居住环境拥挤、大气污染等均是普通感冒的诱因。",
          "src": "REF-URI2013",
          "page": 1
        },
        {
          "k": "急性咳嗽病程",
          "v": "急性咳嗽通常自限，3–4 周内好转，多为病毒性上呼吸道感染。",
          "quote": "is usually self-limiting and gets better within 3 to 4 weeks without antibiotics",
          "src": "REF-NICE-NG120",
          "page": 5
        }
      ],
      "resources": [
        {
          "type": "ppt",
          "title": "急性上呼吸道感染教学课件",
          "note": "待客户提供"
        }
      ]
    },
    {
      "id": "URI_P_VIRUS",
      "type": "Pathogen",
      "name": "呼吸道病毒",
      "summary": "鼻病毒、呼吸道合胞病毒、流感/副流感病毒、腺病毒等是急性上呼吸道感染的常见病原。",
      "details": [
        {
          "k": "病原构成",
          "v": "大部分上呼吸道感染由病毒引起。",
          "quote": "由于大部分上呼吸道感染系病毒感染，故不应滥用抗菌药物",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "病毒谱",
          "v": "鼻病毒最常见（30%–50%），其次为冠状病毒、RSV、副流感病毒、腺病毒等。",
          "quote": "病毒的病原学地位突出，其中以鼻病毒最常见（30%～50%）",
          "src": "REF-URI2013",
          "page": 1
        }
      ]
    },
    {
      "id": "URI_S_FEVER",
      "type": "SymptomSign",
      "name": "发热",
      "summary": "上呼吸道感染常伴发热；退热以患儿舒适为目标，首选对乙酰氨基酚或布洛芬。",
      "details": [
        {
          "k": "退热选择",
          "v": "儿童最适退热药为对乙酰氨基酚和布洛芬。",
          "quote": "目前认为最适于儿童使用的解热镇痛药为对乙酰氨基酚和布洛芬",
          "src": "REF-ANTIPY",
          "page": 5
        },
        {
          "k": "阿司匹林禁忌",
          "v": "急性呼吸道感染发热儿童不应使用阿司匹林。",
          "quote": "世界卫生组织主张，急性呼吸道感染引起发热的儿童不应使用阿司匹林",
          "src": "REF-ANTIPY",
          "page": 3
        }
      ]
    },
    {
      "id": "URI_S_NASAL",
      "type": "SymptomSign",
      "name": "鼻塞流涕",
      "summary": "普通感冒常见鼻塞、流涕、打喷嚏；可用含伪麻黄碱制剂缓解，婴儿慎用局部减充血剂。",
      "details": [
        {
          "k": "对症处理",
          "v": "普通感冒鼻塞、流涕可用含伪麻黄碱制剂缓解，婴儿慎用局部减充血剂。",
          "quote": "普通感冒或存在鼻塞、流涕时，可用含伪麻黄碱制剂缓解鼻塞和保持呼吸道通畅。婴儿应慎用局部减充血剂。",
          "src": "REF-ANTIPY",
          "page": 3
        },
        {
          "k": "药物性鼻炎",
          "v": "长期鼻腔使用减充血剂可致药物性鼻炎和反跳性鼻充血。",
          "quote": "鼻腔长期使用鼻减充血剂可并发药物性鼻炎和鼻黏膜充血反弹",
          "src": "REF-ANTIPY",
          "page": 3
        },
        {
          "k": "年龄差异",
          "v": "普通感冒的临床症状常因年龄不同而各具特点。",
          "quote": "临床症状常因年龄不同而各具特点",
          "src": "REF-URI2013",
          "page": 2
        }
      ]
    },
    {
      "id": "URI_S_COUGH",
      "type": "SymptomSign",
      "name": "咳嗽",
      "summary": "上呼吸道感染可引起急性咳嗽；儿童应少用镇咳药，多痰或肺淤血时禁用。",
      "details": [
        {
          "k": "用药边界",
          "v": "儿童一般少用镇咳药；多痰或肺淤血患儿禁用。",
          "quote": "儿童一般应少用镇咳药，多痰或肺淤血患儿应禁用",
          "src": "REF-ANTIPY",
          "page": 3
        },
        {
          "k": "可待因禁用",
          "v": "儿童禁用可待因及含可待因的复方镇咳药。",
          "quote": "儿童必须禁用具有成瘾性的中枢镇咳药，如可待因及含可待因的复方制剂",
          "src": "REF-ANTIPY",
          "page": 3
        }
      ]
    },
    {
      "id": "URI_E_LAB",
      "type": "Exam",
      "name": "血常规",
      "summary": "病毒性上感白细胞总数多不高或偏低；细菌感染时白细胞和中性粒细胞可增高。",
      "details": [
        {
          "k": "病毒性血象",
          "v": "病毒感染者外周血白细胞总数不高或偏低，中性粒细胞减少，淋巴细胞比例相对增加。",
          "quote": "病毒感染者外周血白细胞总数不高或偏低，中性粒细胞减少，淋巴细胞比例相对增加",
          "src": "REF-URI2013",
          "page": 2
        },
        {
          "k": "细菌性血象",
          "v": "细菌感染者外周血白细胞可增高，中性粒细胞增高。",
          "quote": "细菌感染者外周血白细胞可增高，中性粒细胞增高",
          "src": "REF-URI2013",
          "page": 2
        }
      ]
    },
    {
      "id": "URI_C_COMPLICATIONS",
      "type": "Complication",
      "name": "鼻窦炎、中耳炎与肺炎",
      "summary": "普通感冒可波及邻近器官或向下蔓延，引起鼻窦炎、中耳炎、气管-支气管炎乃至肺炎。",
      "details": [
        {
          "k": "并发症谱",
          "v": "普通感冒可能并发鼻窦炎、中耳炎、气管-支气管炎乃至肺炎。",
          "quote": "可能并发鼻窦炎、中耳炎、气管-支气管炎乃至肺炎",
          "src": "REF-URI2013",
          "page": 1
        }
      ]
    },
    {
      "id": "URI_NA_SYMPTOM",
      "type": "NursingAssessment",
      "name": "症状与用药评估",
      "summary": "评估发热程度、精神状态、补水与既往用药，避免多种退热药叠加或掩盖病情。",
      "details": [
        {
          "k": "评估要点",
          "v": "解热镇痛药属对症治疗，诊断不明时慎用；应避免多种退热药叠加。",
          "quote": "解热镇痛药属对症治疗，有时可因用药掩盖了症状而影响诊断，故对诊断不明的小儿应慎重使用",
          "src": "REF-ANTIPY",
          "page": 5
        },
        {
          "k": "用药风险",
          "v": "小儿肝肾解毒排泄功能未完善，用药不当较易引起不良反应。",
          "quote": "小儿肝脏解毒和肾脏排泄等功能发育尚不完善，用药不当较易引起不良反应",
          "src": "REF-URI2013",
          "page": 1
        }
      ]
    },
    {
      "id": "URI_NA_COURSE",
      "type": "NursingAssessment",
      "name": "病情演变与鉴别观察",
      "summary": "普通感冒症状可与多种传染病前驱期相似，护理观察要结合流行病学史、接触史与体征，动态判断病情演变。",
      "details": [
        {
          "k": "鉴别观察",
          "v": "多种传染病的前驱期症状与普通感冒相似，应结合流行病学史、接触史、症状体征与实验室资料综合分析。",
          "quote": "必须注意小儿多种传染病的前驱期症状与普通感冒症状相似",
          "src": "REF-URI2013",
          "page": 2
        },
        {
          "k": "动态评估",
          "v": "诊断普通感冒时须排除其他疾病，并密切观察病情演变加以鉴别。",
          "quote": "并密切观察病情演变加以鉴别",
          "src": "REF-URI2013",
          "page": 2
        }
      ]
    },
    {
      "id": "URI_NM_GENERAL",
      "type": "NursingMeasure",
      "name": "一般护理与补液边界",
      "summary": "适当卧床休息、多饮水、清淡饮食，保持鼻咽口腔卫生；能口服者首选口服，避免盲目静脉补液。",
      "details": [
        {
          "k": "休息与卫生",
          "v": "适当卧床休息，多饮水、清淡饮食，保持鼻、咽及口腔卫生。",
          "quote": "适当卧床休息，多饮水、清淡饮食，保持鼻、咽及口腔卫生",
          "src": "REF-URI2013",
          "page": 2
        },
        {
          "k": "补液途径",
          "v": "药物治疗首选口服途径，避免盲目静脉补液。",
          "quote": "药物治疗首选口服途径，避免盲目静脉补液",
          "src": "REF-URI2013",
          "page": 2
        }
      ]
    },
    {
      "id": "URI_NM_HYGIENE",
      "type": "NursingMeasure",
      "name": "手卫生与呼吸道隔离",
      "summary": "养成卫生习惯、注意手卫生与咳嗽礼仪，减少家庭和托幼机构交叉感染。",
      "details": [
        {
          "k": "预防交叉感染",
          "v": "养成良好的卫生习惯可预防交叉感染。",
          "quote": "养成良好的卫生习惯、预防交叉感染",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "手卫生",
          "v": "勤洗手是减少普通感冒的有效方法。",
          "quote": "勤洗手是减少普通感冒的有效方法",
          "src": "REF-URI2013",
          "page": 6
        }
      ]
    },
    {
      "id": "URI_T_SYMPTOM",
      "type": "Treatment",
      "name": "对症治疗",
      "summary": "以退热、缓解鼻塞流涕、补液和休息为主；不常规使用抗菌药物。",
      "details": [
        {
          "k": "治疗定位",
          "v": "解热镇痛药属对症治疗，诊断不明时应慎用。",
          "quote": "解热镇痛药属对症治疗，有时可因用药掩盖了症状而影响诊断，故对诊断不明的小儿应慎重使用",
          "src": "REF-ANTIPY",
          "page": 5
        },
        {
          "k": "激素退热",
          "v": "不可滥用糖皮质激素退热。",
          "quote": "不可滥用糖皮质激素退热",
          "src": "REF-ANTIPY",
          "page": 4
        },
        {
          "k": "自限与对症",
          "v": "普通感冒自限，症状轻无需药物；症状明显影响生活则对症治疗。",
          "quote": "普通感冒具有一定自限性，症状较轻无需药物治疗，症状明显影响日常生活则需服药，以对症治疗为主",
          "src": "REF-URI2013",
          "page": 2
        }
      ]
    },
    {
      "id": "URI_NM_NUTRITION",
      "type": "NursingMeasure",
      "name": "营养与休息",
      "summary": "注意营养、饮食习惯与增强体质，保证休息与恢复。",
      "details": [
        {
          "k": "营养指导",
          "v": "注意营养、饮食习惯与增强体质。",
          "quote": "注意营养和饮食习惯以及增强体质方面的指导",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "一般治疗",
          "v": "适当卧床休息、多饮水、清淡饮食，保持鼻咽口腔卫生；首选口服，避免盲目静脉补液。",
          "quote": "适当卧床休息，多饮水、清淡饮食，保持鼻、咽及口腔卫生。药物治疗首选口服途径，避免盲目静脉补液。",
          "src": "REF-URI2013",
          "page": 2
        },
        {
          "k": "蜂蜜",
          "v": "1 岁以上儿童可尝试蜂蜜缓解咳嗽症状（证据有限）。",
          "quote": "honey (in people aged over 1 year)",
          "src": "REF-NICE-NG120",
          "page": 9
        }
      ]
    },
    {
      "id": "URI_NM_NASAL",
      "type": "NursingMeasure",
      "name": "鼻塞用药护理",
      "summary": "鼻塞流涕可用减充血剂缓解，但连续使用不宜超过 7 天；长期鼻腔用药需警惕药物性鼻炎和反跳性充血。",
      "details": [
        {
          "k": "使用时限",
          "v": "减充血剂连续使用不宜超过 7 天。",
          "quote": "减充血剂连续使用不宜超过7d",
          "src": "REF-URI2013",
          "page": 3
        },
        {
          "k": "长期风险",
          "v": "鼻腔长期使用减充血剂可能导致药物性鼻炎和鼻黏膜充血反弹。",
          "quote": "鼻腔长期使用减充血剂有可能导致药物性鼻炎和鼻黏膜充血反弹",
          "src": "REF-URI2013",
          "page": 3
        }
      ]
    },
    {
      "id": "URI_PR_HYGIENE",
      "type": "Prevention",
      "name": "卫生习惯与交叉感染预防",
      "summary": "手卫生、咳嗽礼仪、通风与避免接触呼吸道感染者。",
      "details": [
        {
          "k": "预防要点",
          "v": "养成良好的卫生习惯、预防交叉感染。",
          "quote": "养成良好的卫生习惯、预防交叉感染",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "营养与体质",
          "v": "注意营养、饮食习惯与增强体质。",
          "quote": "注意营养和饮食习惯以及增强体质方面的指导",
          "src": "REF-RRTI2008",
          "page": 1
        },
        {
          "k": "洗手",
          "v": "勤洗手是减少普通感冒的有效方法。",
          "quote": "勤洗手是减少普通感冒的有效方法",
          "src": "REF-URI2013",
          "page": 6
        },
        {
          "k": "疫苗边界",
          "v": "普通感冒尚无疫苗；流感疫苗对普通感冒无效。",
          "quote": "迄今尚未研发出普通感冒疫苗。流感病毒疫苗对普通感冒无效",
          "src": "REF-URI2013",
          "page": 6
        }
      ]
    },
    {
      "id": "URI_DEF",
      "type": "Definition",
      "name": "普通感冒的定义与病程",
      "summary": "普通感冒即急性鼻咽炎，是上呼吸道感染最常见的类型；症状多于 7～10 天内减轻。",
      "details": [
        {
          "k": "定义",
          "v": "普通感冒即急性鼻咽炎，是上呼吸道感染最常见的类型。",
          "quote": "普通感冒即急性鼻咽炎，是上呼吸道感染",
          "src": "REF-URI2013"
        },
        {
          "k": "自然病程",
          "v": "症状始于感染后 10～12 小时，2～3 天达高峰，之后逐渐减轻，持续时间 7～10 天。",
          "quote": "始于感染后的10～12 h，2～3 d 达到高峰，之后逐渐减轻，持续时间7～10 d",
          "src": "REF-URI2013"
        },
        {
          "k": "自限性与对症",
          "v": "普通感冒具有一定自限性，症状较轻无需药物治疗，症状明显影响日常生活则需服药，以对症治疗为主。",
          "quote": "普通感冒具有一定自限性，症状较轻无需药物治疗，症状明显影响日常生活则需服药，以对症治疗为主",
          "src": "REF-URI2013"
        }
      ]
    },
    {
      "id": "D_BRON",
      "type": "Disease",
      "name": "急性支气管炎",
      "summary": "支气管黏膜的急性炎症，多在呼吸道感染后出现咳嗽、咳痰，部分伴喘息；以对症为主，不常规使用抗生素。",
      "details": [
        {
          "k": "常见诱因",
          "v": "多由反复上呼吸道感染治疗不当、病情向下蔓延所致，多与致病微生物有关。",
          "quote": "多由于反复上呼吸道感染治疗不当，使病情向下蔓延所致。大多也是致病微生物引起",
          "src": "REF-RRTI2008",
          "page": 2
        },
        {
          "k": "临床线索",
          "v": "伴喘息或咳痰的急性支气管炎是雾化治疗讨论的常见情形。",
          "quote": "伴喘息的急性支气管炎/肺炎",
          "src": "REF-NEB2012",
          "page": 3
        },
        {
          "k": "鉴别诊断",
          "v": "反复气管支气管炎需与哮喘、喘息性支气管炎、复发性痉挛性喉炎等鉴别。",
          "quote": "注意与支气管哮喘、喘息性支气管炎、复发性痉挛性喉炎等鉴别",
          "src": "REF-RRTI2008",
          "page": 2
        },
        {
          "k": "定义与病原",
          "v": "急性支气管炎是下呼吸道感染，通常为病毒性，也可为细菌性。",
          "quote": "can also be caused by acute bronchitis, a lower respiratory tract infection, which is usually a viral infection but can be bacterial",
          "src": "REF-NICE-NG120",
          "page": 5
        },
        {
          "k": "抗生素边界",
          "v": "对无全身严重表现或高危因素者，不常规使用抗生素。",
          "quote": "Do not routinely offer an antibiotic to treat an acute cough associated with acute bronchitis",
          "src": "REF-NICE-NG120",
          "page": 7
        }
      ],
      "resources": [
        {
          "type": "ppt",
          "title": "急性支气管炎教学课件",
          "note": "待客户提供"
        }
      ]
    },
    {
      "id": "BRON_P_MICROBE",
      "type": "Pathogen",
      "name": "呼吸道病原微生物",
      "summary": "病毒、细菌、支原体等均可参与，需结合临床与病原学判断。",
      "details": [
        {
          "k": "病原特点",
          "v": "反复气管支气管炎大多由致病微生物引起。",
          "quote": "大多也是致病微生物引起",
          "src": "REF-RRTI2008",
          "page": 2
        },
        {
          "k": "少数病因",
          "v": "少数与原发性免疫功能缺陷及气道畸形有关。",
          "quote": "少数与原发性免疫功能缺陷及气道畸形有关",
          "src": "REF-RRTI2008",
          "page": 2
        },
        {
          "k": "病毒为主",
          "v": "急性支气管炎通常为病毒感染，但也可为细菌感染。",
          "quote": "which is usually a viral infection but can be bacterial",
          "src": "REF-NICE-NG120",
          "page": 5
        }
      ]
    },
    {
      "id": "BRON_S_COUGH",
      "type": "SymptomSign",
      "name": "咳嗽",
      "summary": "主要表现，可为干咳或伴痰；儿童镇咳药应少用。",
      "details": [
        {
          "k": "镇咳边界",
          "v": "儿童一般少用镇咳药，多痰时禁用。",
          "quote": "儿童一般应少用镇咳药，多痰或肺淤血患儿应禁用",
          "src": "REF-ANTIPY",
          "page": 3
        },
        {
          "k": "复诊指征",
          "v": "儿童使用镇咳药 3–7 天效果不明显，应进一步检查。",
          "quote": "儿童使用镇咳药3～7 d若效果不明显，应作进一步检查",
          "src": "REF-ANTIPY",
          "page": 3
        },
        {
          "k": "咳嗽病程",
          "v": "急性咳嗽可持续 3–4 周。",
          "quote": "the usual course of acute cough (lasts up to 3 or 4 weeks)",
          "src": "REF-NICE-NG120",
          "page": 6
        }
      ]
    },
    {
      "id": "BRON_S_SPUTUM",
      "type": "SymptomSign",
      "name": "咳痰",
      "summary": "痰液黏稠不易咳出时，祛痰药与雾化吸入有助于排痰。",
      "details": [
        {
          "k": "排痰处理",
          "v": "雾化吸入袪痰药物有利于痰液排出。",
          "quote": "雾化吸入袪痰药物有利于痰液排出",
          "src": "REF-NEB2012",
          "page": 2
        }
      ]
    },
    {
      "id": "BRON_S_WHEEZE",
      "type": "SymptomSign",
      "name": "喘息",
      "summary": "部分急性支气管炎患儿伴喘息，雾化方案需与哮喘/毛细支气管炎鉴别。",
      "details": [
        {
          "k": "伴喘息",
          "v": "伴喘息的急性支气管炎/肺炎是雾化治疗讨论的情形之一。",
          "quote": "伴喘息的急性支气管炎/肺炎",
          "src": "REF-NEB2012",
          "page": 3
        },
        {
          "k": "SABA 试验",
          "v": "有反复喘息症状的患儿，可考虑 SABA 吸入治疗。",
          "quote": "有反复喘息症状的患儿，可以考虑使用SABA 吸入治疗",
          "src": "REF-NEB2012",
          "page": 2
        }
      ]
    },
    {
      "id": "BRON_NA_SPUTUM",
      "type": "NursingAssessment",
      "name": "痰液性状与排痰能力",
      "summary": "黏稠分泌物和黏液脓栓可阻塞气道，护理评估要关注痰液性状、咳出能力与气道阻塞风险。",
      "details": [
        {
          "k": "气道阻塞风险",
          "v": "黏液脓栓或黏稠分泌物是气道阻塞的常见原因。",
          "quote": "黏液脓栓或黏稠分泌物是气道阻塞的常见原因",
          "src": "REF-NEB2012",
          "page": 2
        },
        {
          "k": "雾化祛痰",
          "v": "痰液黏稠时可配合雾化吸入祛痰药物。",
          "quote": "雾化吸入袪痰药物有利于痰液排出",
          "src": "REF-NEB2012",
          "page": 2
        }
      ]
    },
    {
      "id": "BRON_NA_COURSE",
      "type": "NursingAssessment",
      "name": "病程与就医信号",
      "summary": "急性咳嗽通常持续 3–4 周；护理评估要交代自然病程，并识别症状迅速加重、迁延不愈或全身状况恶化等就医信号。",
      "details": [
        {
          "k": "自然病程",
          "v": "急性咳嗽通常持续 3–4 周。",
          "quote": "the usual course of acute cough (lasts up to 3 or 4 weeks)",
          "src": "REF-NICE-NG120",
          "page": 6
        },
        {
          "k": "就医信号",
          "v": "症状迅速或明显加重、3–4 周不改善或出现全身状况恶化时，应就医评估。",
          "quote": "when to seek medical help, for example if symptoms worsen rapidly or significantly, do not improve after 3 to 4 weeks, or the person becomes systemically very unwell",
          "src": "REF-NICE-NG120",
          "page": 6
        }
      ]
    },
    {
      "id": "BRON_NM_NEB",
      "type": "NursingMeasure",
      "name": "雾化吸入",
      "summary": "雾化前评估、体位与装置选择，雾化后拍背排痰并观察反应。",
      "details": [
        {
          "k": "雾化目的",
          "v": "雾化吸入袪痰药物有利于痰液排出。",
          "quote": "雾化吸入袪痰药物有利于痰液排出",
          "src": "REF-NEB2012",
          "page": 2
        },
        {
          "k": "雾化液量",
          "v": "射流雾化药池液量一般 3–4 ml，5–10 分钟输出全部药液。",
          "quote": "药池的液量要充足，一般用量为3 ~ 4 ml，可在5 ~ 10 min 内输出全部药液",
          "src": "REF-NEB-STEROID2014",
          "page": 2
        },
        {
          "k": "装置消毒",
          "v": "定期消毒雾化器，避免污染和交叉感染。",
          "quote": "定期消毒雾化器，避免污染和交叉感染。",
          "src": "REF-NEB2012",
          "page": 3
        },
        {
          "k": "定期更换",
          "v": "定期更换雾化器，保证有效输出量。",
          "quote": "定期更换雾化器，保证有效输出量。",
          "src": "REF-NEB2012",
          "page": 3
        },
        {
          "k": "用氧安全",
          "v": "氧气驱动雾化时注意用氧安全，禁止在有氧附近吸烟或燃明火。",
          "quote": "使用氧气驱动雾化时，应注意用氧安全，禁止在有氧附近吸烟或燃明火",
          "src": "REF-NEB2012",
          "page": 3
        },
        {
          "k": "雾化前禁食",
          "v": "雾化前半小时尽量不进食，避免气雾刺激引起呕吐。",
          "quote": "雾化前半小时尽量不进食，避免雾化吸入过程中气雾刺激引起呕吐",
          "src": "REF-NEB2012",
          "page": 4
        }
      ]
    },
    {
      "id": "BRON_NM_SELFCARE",
      "type": "NursingMeasure",
      "name": "家庭自我照护指导",
      "summary": "向家长说明急性咳嗽的自然病程与就医信号；可尝试蜂蜜等证据有限的自我照护措施，1 岁以上才可食用蜂蜜。",
      "details": [
        {
          "k": "可尝试的自我照护",
          "v": "部分人可尝试有有限证据支持的自我照护措施缓解咳嗽。",
          "quote": "some people may wish to try the following self-care treatments, which have limited evidence of some benefit for the relief of cough symptoms",
          "src": "REF-NICE-NG120",
          "page": 9
        },
        {
          "k": "蜂蜜年龄边界",
          "v": "蜂蜜仅适用于 1 岁以上儿童。",
          "quote": "honey (in people aged over 1 year)",
          "src": "REF-NICE-NG120",
          "page": 9
        },
        {
          "k": "不推荐药物",
          "v": "抗组胺药、减充血剂和含可待因的镇咳药对咳嗽症状无帮助。",
          "quote": "antihistamines, decongestants and codeine-containing cough medicines do not help cough symptoms",
          "src": "REF-NICE-NG120",
          "page": 9
        }
      ]
    },
    {
      "id": "BRON_PR_HYGIENE",
      "type": "Prevention",
      "name": "呼吸道感染预防",
      "summary": "减少反复上呼吸道感染、及时处理鼻咽部病灶，避免病情向下蔓延。",
      "details": [
        {
          "k": "预防链条",
          "v": "反复上呼吸道感染治疗不当可使病情向下蔓延。",
          "quote": "多由于反复上呼吸道感染治疗不当，使病情向下蔓延所致",
          "src": "REF-RRTI2008",
          "page": 2
        },
        {
          "k": "卫生习惯",
          "v": "养成良好的卫生习惯、预防交叉感染。",
          "quote": "养成良好的卫生习惯、预防交叉感染",
          "src": "REF-RRTI2008",
          "page": 1
        }
      ]
    },
    {
      "id": "BRON_DEF",
      "type": "Definition",
      "name": "急性支气管炎的定义",
      "summary": "下呼吸道感染，气道暂时性炎症导致咳嗽、咳痰，病程最长约 3 周。",
      "details": [
        {
          "k": "定义",
          "v": "急性支气管炎是下呼吸道感染，气道（气管和主支气管）出现暂时性炎症，引起咳嗽和咳痰，最长可持续 3 周。",
          "quote": "Acute bronchitis is a lower respiratory tract infection with temporary inflammation of the airways (the trachea and major bronchi) that causes cough and mucus production lasting for up to 3 weeks.",
          "src": "REF-NICE-NG120"
        }
      ]
    },
    {
      "id": "BRON_E",
      "type": "Exam",
      "name": "诊断与再评估",
      "summary": "以临床诊断为主；症状迅速加重或出现严重征象时须重新评估，并考虑肺炎等替代诊断。",
      "details": [
        {
          "k": "再评估指征",
          "v": "症状迅速或明显加重时须重新评估，并考虑肺炎等替代诊断。",
          "quote": "Reassess people with an acute cough if their symptoms worsen rapidly or significantly, taking account of: alternative diagnoses, such as pneumonia",
          "src": "REF-NICE-NG120"
        },
        {
          "k": "严重征象",
          "v": "出现提示更严重疾病的症状或体征，例如心肺衰竭或脓毒症。",
          "quote": "any symptoms or signs suggesting a more serious illness or condition, such as cardiorespiratory failure or sepsis",
          "src": "REF-NICE-NG120"
        },
        {
          "k": "高危人群",
          "v": "有基础疾病、免疫抑制、囊性纤维化或早产等人群，发生并发症的风险更高。",
          "quote": "pre-existing comorbidity (significant heart, lung, renal, liver or neuromuscular disease, immunosuppression, cystic fibrosis, and young children who were born prematurely)",
          "src": "REF-NICE-NG120"
        }
      ]
    },
    {
      "id": "BRON_TX",
      "type": "Treatment",
      "name": "抗菌药物与对症用药边界",
      "summary": "不常规使用抗菌药物；不推荐黏液溶解剂，也不常规使用支气管舒张剂或糖皮质激素。",
      "details": [
        {
          "k": "抗菌药物",
          "v": "对非全身状况差、无并发症高风险的急性咳嗽合并急性支气管炎者，不常规提供抗菌药物。",
          "quote": "Do not routinely offer an antibiotic to treat an acute cough associated with acute bronchitis in people who are not systemically very unwell or at higher risk of complications",
          "src": "REF-NICE-NG120"
        },
        {
          "k": "抗菌药物疗效",
          "v": "抗菌药物不能改善急性支气管炎患者的整体临床状况。",
          "quote": "antibiotics do not improve the overall clinical condition of people with acute bronchitis",
          "src": "REF-NICE-NG120"
        },
        {
          "k": "黏液溶解剂",
          "v": "对上呼吸道感染或急性支气管炎所致急性咳嗽，不提供黏液溶解剂（如乙酰半胱氨酸或羧甲司坦）。",
          "quote": "Do not offer a mucolytic (for example acetylcysteine or carbocisteine)",
          "src": "REF-NICE-NG120"
        },
        {
          "k": "支气管舒张剂与激素",
          "v": "除非存在哮喘等基础气道疾病，不提供支气管舒张剂或吸入/口服糖皮质激素。",
          "quote": "Do not offer the following treatments to people for an acute cough associated with an upper respiratory tract infection or acute bronchitis unless the person has an underlying airways disease, such as asthma",
          "src": "REF-NICE-NG120"
        }
      ]
    },
    {
      "id": "BRON_C",
      "type": "Complication",
      "name": "重症转归与高危人群",
      "summary": "需警惕心肺衰竭与脓毒症等严重转归；基础病、免疫抑制与早产儿风险更高。",
      "details": [
        {
          "k": "严重转归",
          "v": "出现提示更严重疾病的症状或体征，例如心肺衰竭或脓毒症。",
          "quote": "any symptoms or signs suggesting a more serious illness or condition, such as cardiorespiratory failure or sepsis",
          "src": "REF-NICE-NG120"
        },
        {
          "k": "并发症高危",
          "v": "有基础疾病（严重心、肺、肾、肝或神经肌肉疾病、免疫抑制、囊性纤维化）以及早产幼儿，发生并发症的风险更高。",
          "quote": "pre-existing comorbidity (significant heart, lung, renal, liver or neuromuscular disease, immunosuppression, cystic fibrosis, and young children who were born prematurely)",
          "src": "REF-NICE-NG120"
        }
      ]
    },
    {
      "id": "D_BCH",
      "type": "Disease",
      "name": "毛细支气管炎",
      "summary": "婴幼儿常见的病毒性下呼吸道感染，以喘息、咳嗽和呼吸费力为主；多为自限性，治疗以支持与家庭观察/就医信号为核心。",
      "aliases": [
        "毛细支气管炎",
        "bronchiolitis",
        "RSV 下呼吸道感染"
      ],
      "details": [
        {
          "k": "病原与抗生素边界",
          "v": "毛细支气管炎由病毒感染引起，不应使用抗生素治疗。",
          "quote": "Bronchiolitis is caused by a viral infection so antibiotics should not be used as treatment.",
          "src": "REF-NICE-QS122",
          "page": 4
        },
        {
          "k": "自然病程",
          "v": "多数患儿 5 天内呼吸与喂养好转，咳嗽可能持续约 3 周或更久。",
          "quote": "In most children, bronchiolitis is mild and their breathing and feeding will get better within 5 days, though their cough may take longer to go (usually around 3 weeks, but sometimes it can be longer).",
          "src": "REF-NICE-QS122",
          "page": 11
        },
        {
          "k": "季节与负担",
          "v": "毛细支气管炎多见于冬季；约 1/3 儿童在 1 岁内发生，2%–3% 需住院。",
          "quote": "Bronchiolitis is most common in the winter months. Approximately 1 in 3 children will develop bronchiolitis in the first year of life and 2% to 3% of them will require hospitalisation.",
          "src": "REF-NICE-QS122",
          "page": 13
        }
      ],
      "resources": [
        {
          "type": "ppt",
          "title": "毛细支气管炎教学课件",
          "note": "待客户提供"
        }
      ]
    },
    {
      "id": "BCH_P_RSV",
      "type": "Pathogen",
      "name": "呼吸道合胞病毒",
      "summary": "毛细支气管炎最常见病原，80% 以上由 RSV 引起。",
      "details": [
        {
          "k": "病原占比",
          "v": "毛细支气管炎 80% 以上由呼吸道合胞病毒感染所致。",
          "quote": "毛细支气管炎80%以上由呼吸道合胞病毒感染所致",
          "src": "REF-NEB2012",
          "page": 2
        },
        {
          "k": "RSV 与下呼吸道",
          "v": "RSV 感染可导致婴幼儿下呼吸道疾病，包括毛细支气管炎。",
          "quote": "Respiratory syncytial virus (RSV) infection causes lower respiratory tract disease in infants, including bronchiolitis",
          "src": "REF-GINA2026",
          "page": 194
        }
      ]
    },
    {
      "id": "BCH_S_WHEEZE",
      "type": "SymptomSign",
      "name": "喘息",
      "summary": "婴幼儿首次喘息发作常为毛细支气管炎，而非哮喘。",
      "details": [
        {
          "k": "与哮喘鉴别",
          "v": "12 月龄前首次喘息通常由毛细支气管炎引起，不是哮喘。",
          "quote": "A first episode of wheezing before age 12 months is usually due to bronchiolitis, not asthma.",
          "src": "REF-GINA2026",
          "page": 199
        },
        {
          "k": "伴随体征",
          "v": "12 月龄以下毛细支气管炎可表现为喘息，但常伴不支持哮喘的体征（如湿啰音）。",
          "quote": "In infants younger than 12 months, bronchiolitis may present with wheeze, but is usually accompanied by other signs that do not suggest asthma, such as crackles on chest auscultation.",
          "src": "REF-GINA2026",
          "page": 194
        }
      ]
    },
    {
      "id": "BCH_S_COUGH",
      "type": "SymptomSign",
      "name": "咳嗽",
      "summary": "咳嗽可能持续约 3 周或更久，是家长最常问的残留症状。",
      "details": [
        {
          "k": "咳嗽病程",
          "v": "咳嗽通常约 3 周，有时更久。",
          "quote": "though their cough may take longer to go (usually around 3 weeks, but sometimes it can be longer)",
          "src": "REF-NICE-QS122",
          "page": 11
        }
      ]
    },
    {
      "id": "BCH_S_FEEDING",
      "type": "SymptomSign",
      "name": "喂养困难与脱水",
      "summary": "吃奶量降到正常的一半到四分之三，或 12 小时无湿尿布，提示可能脱水。",
      "details": [
        {
          "k": "脱水信号",
          "v": "吃奶明显减少或 12 小时无湿尿布提示脱水。",
          "quote": "not taking in enough feeds (half to three quarters of normal, or no wet nappy for 12 hours) – these are signs they might be dehydrated",
          "src": "REF-NICE-QS122",
          "page": 11
        }
      ]
    },
    {
      "id": "BCH_S_APNEA",
      "type": "SymptomSign",
      "name": "呼吸暂停",
      "summary": "呼吸暂停超过 10 秒是需要立即就医的危险信号。",
      "details": [
        {
          "k": "危险信号",
          "v": "呼吸暂停超过 10 秒需立即就医。",
          "quote": "pauses in their breathing for more than 10 seconds (apnoea)",
          "src": "REF-NICE-QS122",
          "page": 11
        },
        {
          "k": "立即就医",
          "v": "出现呼吸暂停等危险信号，必须立即寻求专业帮助。",
          "quote": "If you notice any of these signs, you must get help from a healthcare professional immediately",
          "src": "REF-NICE-QS122",
          "page": 12
        }
      ]
    },
    {
      "id": "BCH_S_CYANOSIS",
      "type": "SymptomSign",
      "name": "发绀",
      "summary": "口唇内侧或舌下发蓝提示缺氧，需立即就医。",
      "details": [
        {
          "k": "缺氧信号",
          "v": "口唇内侧或舌下发蓝是缺氧信号。",
          "quote": "skin inside the lips or under the tongue turning blue (cyanosis)",
          "src": "REF-NICE-QS122",
          "page": 11
        },
        {
          "k": "立即就医",
          "v": "出现发绀等危险信号，必须立即寻求专业帮助。",
          "quote": "If you notice any of these signs, you must get help from a healthcare professional immediately",
          "src": "REF-NICE-QS122",
          "page": 12
        }
      ]
    },
    {
      "id": "BCH_NA_RESP",
      "type": "NursingAssessment",
      "name": "呼吸费力评估",
      "summary": "观察呼吸做功：呻吟、鼻翼扇动、肋间凹陷、用腹部呼吸。",
      "details": [
        {
          "k": "呼吸做功",
          "v": "呼吸变费力可表现为呻吟、鼻翼扇动、肋间凹陷或腹式呼吸。",
          "quote": "breathing becoming harder work – this may mean they are making an 'effort noise' every time they breathe out (often called grunting), flaring their nostrils, their chest might 'suck in' between the ribs, or they may use their stomach to breathe",
          "src": "REF-NICE-QS122",
          "page": 11
        },
        {
          "k": "呼吸暂停",
          "v": "呼吸暂停超过 10 秒是需要立即评估的危险信号。",
          "quote": "pauses in their breathing for more than 10 seconds (apnoea)",
          "src": "REF-NICE-QS122",
          "page": 11
        }
      ]
    },
    {
      "id": "BCH_NA_FEEDING",
      "type": "NursingAssessment",
      "name": "喂养与脱水评估",
      "summary": "记录吃奶量、尿布次数与精神状态，识别脱水与疲劳。",
      "details": [
        {
          "k": "评估要点",
          "v": "吃奶量、湿尿布与精神反应是家庭观察重点。",
          "quote": "not taking in enough feeds (half to three quarters of normal, or no wet nappy for 12 hours) – these are signs they might be dehydrated",
          "src": "REF-NICE-QS122",
          "page": 11
        }
      ]
    },
    {
      "id": "BCH_NA_TREND",
      "type": "NursingAssessment",
      "name": "病情变化与就医信号",
      "summary": "毛细支气管炎病情可能快速恶化，护理观察要能识别需要立即就医的信号。",
      "details": [
        {
          "k": "快速恶化",
          "v": "毛细支气管炎患儿病情可能快速恶化。",
          "quote": "Children may deteriorate rapidly",
          "src": "REF-NICE-QS122",
          "page": 9
        },
        {
          "k": "识别就医信号",
          "v": "家长和照护者必须能识别需要寻求专业帮助的症状和体征。",
          "quote": "it is vital that parents and carers can identify the signs and symptoms that mean they need to seek appropriate help",
          "src": "REF-NICE-QS122",
          "page": 9
        },
        {
          "k": "立即求助",
          "v": "出现这些危险信号时，必须立即寻求专业帮助。",
          "quote": "If you notice any of these signs, you must get help from a healthcare professional immediately",
          "src": "REF-NICE-QS122",
          "page": 12
        }
      ]
    },
    {
      "id": "BCH_NM_EDUCATION",
      "type": "NursingMeasure",
      "name": "家长解释与信心支持",
      "summary": "向家长解释毛细支气管炎多为自限性、呼吸和喂养通常在 5 天内改善，可提高家庭照护信心。",
      "details": [
        {
          "k": "解释自限性",
          "v": "帮助家长理解疾病的自限性，可提高其在家照护的信心。",
          "quote": "Helping parents and carers to understand this can increase their confidence in caring for their child at home",
          "src": "REF-NICE-QS122",
          "page": 6
        },
        {
          "k": "交代观察重点",
          "v": "让家长知道哪些重要体征提示病情加重、需要尽快求助。",
          "quote": "you need to know these important signs and if they may be getting worse so you can get help as quickly as you can",
          "src": "REF-NICE-QS122",
          "page": 11
        }
      ]
    },
    {
      "id": "BCH_NM_FEEDING",
      "type": "NursingMeasure",
      "name": "喂养支持",
      "summary": "少量多次喂养，保持鼻腔通畅；喂养困难加重时及时就医。",
      "details": [
        {
          "k": "喂养预期",
          "v": "多数患儿 5 天内呼吸与喂养好转，可据此安抚家长并安排复诊。",
          "quote": "In most children, bronchiolitis is mild and their breathing and feeding will get better within 5 days",
          "src": "REF-NICE-QS122",
          "page": 11
        }
      ]
    },
    {
      "id": "BCH_NM_SAFETY",
      "type": "NursingMeasure",
      "name": "家庭观察与就医信号",
      "summary": "向家长说明居家观察呼吸、喂养和精神反应；出现呼吸费力、呼吸暂停、发绀或拒食等危险信号时立即就医。",
      "details": [
        {
          "k": "安全信息",
          "v": "家长需知道预期病程与需要立即求助的信号。",
          "quote": "Parents and carers of children with bronchiolitis are given key safety information about what to expect and when to be concerned if caring for the child at home.",
          "src": "REF-NICE-QS122",
          "page": 9
        },
        {
          "k": "快速恶化",
          "v": "毛细支气管炎病情可能快速恶化，家庭观察要能及时识别。",
          "quote": "Children may deteriorate rapidly",
          "src": "REF-NICE-QS122",
          "page": 9
        }
      ]
    },
    {
      "id": "BCH_T_SUPPORTIVE",
      "type": "Treatment",
      "name": "支持治疗",
      "summary": "无特效药；以喂养、补液、鼻腔清理和退热等支持治疗为主。",
      "details": [
        {
          "k": "治疗原则",
          "v": "多数无需药物，因疾病通常自限；感冒样症状可用对乙酰氨基酚或布洛芬缓解。",
          "quote": "In most cases, medication is not needed to manage bronchiolitis because it is usually self-limiting",
          "src": "REF-NICE-QS122",
          "page": 6
        },
        {
          "k": "对症药物",
          "v": "没有治愈毛细支气管炎的药物，普通感冒药可缓解症状。",
          "quote": "There are no medicines that can cure bronchiolitis, but the normal medicines you would give for a cold (like paracetamol or ibuprofen) can help make the symptoms better.",
          "src": "REF-NICE-QS122",
          "page": 11
        },
        {
          "k": "不常规用支气管舒张剂",
          "v": "AAP 推荐毛细支气管炎患儿无需常规吸入支气管舒张剂。",
          "quote": "推荐毛细支气管炎患儿无需常规吸入支气管舒张剂",
          "src": "REF-NEB2012",
          "page": 2
        }
      ]
    },
    {
      "id": "BCH_T_HTS",
      "type": "Treatment",
      "name": "3% 高渗盐水雾化",
      "summary": "可缩短住院时间、降低症状评分；轻症每日 3–4 次，重症按方案连续雾化后改为每日 3–4 次。",
      "details": [
        {
          "k": "证据与方案",
          "v": "3% 高渗盐水可缩短住院时间并降低症状评分严重度。",
          "quote": "3%高渗盐水能有效缩短急性毛细支气管炎患儿住院时间，有效降低毛细支气管炎患儿临床症状评分的严重度。",
          "src": "REF-NEB2012",
          "page": 2
        },
        {
          "k": "轻症方案",
          "v": "轻症患儿每日 3–4 次 3% 高渗盐水雾化，直至出院。",
          "quote": "轻症患儿每日使用3 ~ 4 次，直至出院",
          "src": "REF-NEB2012",
          "page": 2
        },
        {
          "k": "停用指征",
          "v": "使用 3% 高渗盐水 48–72 小时不缓解或出现刺激性呛咳应停用；哮喘患儿禁用。",
          "quote": "如果使用3%高渗盐水48 ~ 72 h患儿临床症状不缓解或有刺激性呛咳，应停用。支气管哮喘患儿禁用。",
          "src": "REF-NEB2012",
          "page": 2
        }
      ]
    },
    {
      "id": "BCH_PR_SMOKE",
      "type": "Prevention",
      "name": "避免烟草烟雾暴露",
      "summary": "家中及车内不吸烟，避免二手烟/三手烟；烟雾会刺激气道、加重咳嗽和喘息。",
      "details": [
        {
          "k": "烟雾暴露",
          "v": "吸烟会加重毛细支气管炎症状，家中应禁烟。",
          "quote": "Smoking can make their bronchiolitis symptoms worse, so do not smoke in your house.",
          "src": "REF-NICE-QS122",
          "page": 12
        }
      ]
    },
    {
      "id": "BCH_C_RESP_FAILURE",
      "type": "Complication",
      "name": "呼吸衰竭与呼吸暂停",
      "summary": "呼吸暂停、发绀、极度疲惫提示病情危重，需紧急处理。",
      "details": [
        {
          "k": "危重信号",
          "v": "呼吸暂停超过 10 秒是需要立即就医的危险信号。",
          "quote": "pauses in their breathing for more than 10 seconds (apnoea)",
          "src": "REF-NICE-QS122",
          "page": 11
        },
        {
          "k": "极度疲惫",
          "v": "反应差、嗜睡、难以唤醒提示病情危重。",
          "quote": "not responding as they usually would",
          "src": "REF-NICE-QS122",
          "page": 11
        },
        {
          "k": "发绀",
          "v": "口唇内侧或舌下皮肤发蓝是发绀，提示缺氧。",
          "quote": "skin inside the lips or under the tongue turning blue (cyanosis)",
          "src": "REF-NICE-QS122",
          "page": 11
        }
      ]
    },
    {
      "id": "BCH_DEF",
      "type": "Definition",
      "name": "定义与疾病负担",
      "summary": "婴幼儿病毒性下呼吸道感染；毛细支气管炎 80% 以上由呼吸道合胞病毒引起。",
      "details": [
        {
          "k": "病原基础",
          "v": "毛细支气管炎 80% 以上由呼吸道合胞病毒感染所致。",
          "quote": "毛细支气管炎80%以上由呼吸道合胞病毒感染所致",
          "src": "REF-NEB2012"
        },
        {
          "k": "RSV 与下呼吸道",
          "v": "呼吸道合胞病毒感染可导致婴幼儿下呼吸道疾病，包括毛细支气管炎。",
          "quote": "Respiratory syncytial virus (RSV) infection causes lower respiratory tract disease in infants, including bronchiolitis",
          "src": "REF-GINA2026"
        },
        {
          "k": "抗生素边界",
          "v": "毛细支气管炎由病毒感染引起，因此不应使用抗菌药物治疗。",
          "quote": "Bronchiolitis is caused by a viral infection so antibiotics should not be used as treatment.",
          "src": "REF-NICE-QS122"
        }
      ]
    },
    {
      "id": "BCH_E",
      "type": "Exam",
      "name": "诊断与病原判断",
      "summary": "以临床评估与病毒感染判断为主；合并细菌感染极少，抗菌药物不常规使用。",
      "details": [
        {
          "k": "细菌感染少见",
          "v": "毛细支气管炎患儿随后发生细菌感染的比例极低。",
          "quote": "The number of children who have bronchiolitis and who then develop a bacterial infection is extremely low.",
          "src": "REF-NICE-QS122"
        },
        {
          "k": "病原判断",
          "v": "毛细支气管炎由病毒感染引起，因此抗菌药物不作为治疗手段。",
          "quote": "Bronchiolitis is caused by a viral infection so antibiotics should not be used as treatment.",
          "src": "REF-NICE-QS122"
        }
      ]
    },
    {
      "id": "D_ASTHMA",
      "type": "Disease",
      "name": "支气管哮喘",
      "summary": "以慢性气道炎症、气道高反应性和可变气流受限为特征的儿童常见慢性呼吸道疾病；管理核心是长期控制、急性发作识别与患者教育。",
      "aliases": [
        "哮喘",
        "asthma"
      ],
      "details": [
        {
          "k": "2025 定义",
          "v": "哮喘是以慢性气道炎症和气道高反应性为特征的异质性疾病，以反复发作的喘息、咳嗽、气促、胸闷为主要表现，常在夜间或凌晨发作或加剧。",
          "quote": "哮喘是以慢性气道炎症和气道高反应性（airway hyperresponsiveness，AHR）为特征的异质性疾病，以反复发作的喘息、咳嗽、气促、胸闷为主要临床表现，常在夜间和（或）凌晨发作或加剧。",
          "src": "REF-ASTHMA2025",
          "page": 2
        },
        {
          "k": "控制现状",
          "v": "我国儿童哮喘总体控制水平尚不理想，20% 以上患儿未达到良好控制。",
          "quote": "我国儿童哮喘的总体控制水平尚不理想，20%以上的哮喘患儿未达到良好控制",
          "src": "REF-ASTHMA2025",
          "page": 1
        },
        {
          "k": "定义（中文常规）",
          "v": "哮喘是多种细胞和细胞组分参与的气道慢性炎症性疾患。",
          "quote": "支气管哮喘是由多种细胞(如嗜酸性粒细胞、肥大细胞、T淋巴细胞、中性粒细胞及气道上皮细胞等)和细胞组分共同参与的气道慢性炎症性疾患。",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "定义（GINA）",
          "v": "哮喘是一种异质性疾病，通常以慢性气道炎症为特征。",
          "quote": "Asthma is a heterogeneous disease, usually characterized by chronic airway inflammation.",
          "src": "REF-GINA2026",
          "page": 26
        },
        {
          "k": "流行病学",
          "v": "哮喘是儿童期最常见的慢性呼吸道疾病之一。",
          "quote": "支气管哮喘是儿童时期最常见的呼吸道慢性疾病之一。",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "特应质识别",
          "v": "特应质可通过皮肤点刺或特异性 IgE 识别，但不是所有哮喘都有。",
          "quote": "Atopic status can be identified by skin prick testing or by measuring the level of specific immunoglobulin E (sIgE) in serum.",
          "src": "REF-GINA2026",
          "page": 35
        }
      ],
      "resources": [
        {
          "type": "ppt",
          "title": "支气管哮喘教学课件",
          "note": "待客户提供"
        }
      ]
    },
    {
      "id": "ASTH_C_TRIGGER",
      "type": "Cause",
      "name": "诱因与过敏原",
      "summary": "变应原、冷空气、理化刺激、病毒性呼吸道感染和运动均可诱发哮喘症状。",
      "details": [
        {
          "k": "常见诱因",
          "v": "哮喘发作多与变应原、冷空气、理化刺激、病毒性上下呼吸道感染和运动有关。",
          "quote": "多与接触变应原、冷空气、物理或化学性刺激、病毒性上、下呼吸道感染、运动等有关",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "烟雾暴露",
          "v": "家庭或工作环境中的烟草烟雾是持续刺激，应主动询问。",
          "quote": "Ongoing exposure to sensitizing or irritant agents in the home or work environment, including tobacco smoke.",
          "src": "REF-GINA2026",
          "page": 52
        }
      ]
    },
    {
      "id": "ASTH_S_WHEEZE",
      "type": "SymptomSign",
      "name": "喘息",
      "summary": "反复发作的喘息，常在夜间和（或）清晨发作或加剧。",
      "details": [
        {
          "k": "时间节律",
          "v": "典型症状常在夜间及凌晨发作或加重。",
          "quote": "常在夜间及凌晨发作或加重",
          "src": "REF-ASTHMA2025",
          "page": 2
        },
        {
          "k": "可逆性",
          "v": "平喘药通常能缓解症状，缓解期可无明显症状、肺功能也可正常。",
          "quote": "平喘药通常能够缓解症状，可有明显的缓解期",
          "src": "REF-ASTHMA2025",
          "page": 2
        },
        {
          "k": "典型表现",
          "v": "反复发作的喘息、气促、胸闷、咳嗽，夜间或清晨加重。",
          "quote": "出现反复发作的喘息、气促、胸闷、咳嗽等症状,常在夜间和(或)清晨发作或加剧",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "可变性",
          "v": "哮喘症状随时间与强度变化，是诊断线索之一。",
          "quote": "that vary over time and vary in intensity",
          "src": "REF-GINA2026",
          "page": 26
        }
      ]
    },
    {
      "id": "ASTH_S_COUGH",
      "type": "SymptomSign",
      "name": "咳嗽",
      "summary": "可为典型哮喘表现，也可为咳嗽变异性哮喘的唯一表现。",
      "details": [
        {
          "k": "咳嗽变异型",
          "v": "持续咳嗽超过 1 个月，常在夜间或清晨发作，运动、冷空气或特殊气味后加重。",
          "quote": "持续咳嗽>1月,常在夜间和(或)清晨发作,运动、遇冷空气或嗅到特殊气味后加重,痰少",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "夜间憋醒",
          "v": "夜间因哮喘憋醒是控制评估的四项问题之一。",
          "quote": "Any night waking due to asthma?",
          "src": "REF-GINA2026",
          "page": 42
        }
      ]
    },
    {
      "id": "ASTH_S_DYSPNEA",
      "type": "SymptomSign",
      "name": "气促",
      "summary": "发作时气促，可伴呼气相延长和哮鸣音。",
      "details": [
        {
          "k": "发作特征",
          "v": "哮喘发作时出现气促，双肺可闻及呼气相为主的哮鸣音。",
          "quote": "发作时双肺可闻及散在或弥漫性以呼气相为主的哮鸣音,呼气相延长",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "活动受限",
          "v": "活动受限是哮喘控制评估的四项问题之一。",
          "quote": "Any activity limitation due to asthma?",
          "src": "REF-GINA2026",
          "page": 42
        }
      ]
    },
    {
      "id": "ASTH_E_SPIRO",
      "type": "Exam",
      "name": "肺功能",
      "summary": "所有哮喘患者（除学龄前或危及生命发作外）均强烈建议做肺功能检查。",
      "details": [
        {
          "k": "检查覆盖",
          "v": "所有可配合的可疑哮喘患儿，均强调尽可能做肺通气功能检查。",
          "quote": "对于所有可配合完成肺通气功能检测的可疑哮喘患儿，均强调尽可能进行肺通气功能检查",
          "src": "REF-ASTHMA2025",
          "page": 2
        },
        {
          "k": "诊断价值",
          "v": "肺功能（无 spirometry 时用峰流）强烈推荐用于所有患者，并在出院前复查。",
          "quote": "Lung function measurement using spirometry (peak flow if spirometry is not available) is strongly recommended for all patients (except preschool children, or life-threatening presentations), and again before discharge.",
          "src": "REF-GINA2026",
          "page": 22
        },
        {
          "k": "评估作用",
          "v": "肺功能检测能确定并量化呼吸系统功能的缺陷和异常。",
          "quote": "肺功能检测是临床胸、肺疾病及呼吸生理评估的重要内容，能够确定并量化呼吸系统功能的缺陷和异常",
          "src": "REF-PFT2014",
          "page": 1
        },
        {
          "k": "阻塞判定",
          "v": "儿童 FEV1/FVC 通常 >0.90；降低提示气流受限。",
          "quote": "FEV1/FVC is typically >0.75–0.80 in healthy adults, and >0.90 in healthy children.",
          "src": "REF-GINA2026",
          "page": 32
        },
        {
          "k": "舒张试验",
          "v": "支气管舒张试验阳性（FEV1 增加 ≥12%）支持哮喘诊断。",
          "quote": "increase from baseline in FEV1 of ≥12% predicted (or in PEF† of ≥15%)",
          "src": "REF-GINA2026",
          "page": 29
        }
      ],
      "aliases": [
        "spirometry",
        "肺功能检查"
      ]
    },
    {
      "id": "ASTH_E_PEF",
      "type": "Exam",
      "name": "峰流速与支气管舒张试验",
      "summary": "5 岁以上可测 PEF/FEV1，支气管舒张后上升 ≥15% 支持诊断。",
      "details": [
        {
          "k": "舒张试验",
          "v": "治疗前后测 PEF 或 FEV1，上升 ≥15% 为阳性。",
          "quote": "5岁以上患儿若有条件可在治疗前后测呼气峰流速(PEF)或第1秒用力呼气容积(FEV1),治疗后上升≥15%者为阳性。",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "儿童 PEF 变异",
          "v": "儿童两次/日 PEF 平均日间变异 >13% 提示可变气流受限。",
          "quote": "Children: average daily diurnal PEF variability >13%",
          "src": "REF-GINA2026",
          "page": 29
        }
      ]
    },
    {
      "id": "ASTH_E_ALLERGY",
      "type": "Exam",
      "name": "过敏原检测",
      "summary": "过敏原检测阳性可作为咳嗽变异性哮喘的辅助诊断依据。",
      "details": [
        {
          "k": "检测指征",
          "v": "所有反复喘息、怀疑哮喘的患儿均推荐做变应原检测。",
          "quote": "对于所有反复喘息怀疑哮喘的患儿，均推荐进行变应原检测",
          "src": "REF-ASTHMA2025",
          "page": 3
        },
        {
          "k": "阴性不能排除",
          "v": "过敏状态检测阴性不能作为排除哮喘诊断的依据。",
          "quote": "过敏状态检测阴性不能作为排除哮喘诊断的依据",
          "src": "REF-ASTHMA2025",
          "page": 3
        },
        {
          "k": "辅助诊断",
          "v": "个人或家族过敏史、过敏原检测阳性可辅助诊断咳嗽变异性哮喘。",
          "quote": "有个人或家族过敏史、家族哮喘病史,过敏原(变应原)检测阳性可作辅助诊断",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "皮肤点刺",
          "v": "常见环境过敏原皮肤点刺简单、快速、敏感性高。",
          "quote": "Skin prick testing with common environmental allergens is simple and rapid to perform",
          "src": "REF-GINA2026",
          "page": 35
        }
      ]
    },
    {
      "id": "ASTH_NA_CONTROL",
      "type": "NursingAssessment",
      "name": "分期与控制评估",
      "summary": "按临床表现和肺功能分为急性发作期、慢性持续期和临床缓解期，据此调整护理与用药。",
      "details": [
        {
          "k": "管理循环",
          "v": "治疗过程遵循「评估-调整-监测」的管理循环，避免治疗不足和治疗过度。",
          "quote": "治疗过程中遵循“评估‑调整‑监测”的管理循环",
          "src": "REF-ASTHMA2025",
          "page": 6
        },
        {
          "k": "分期",
          "v": "哮喘全过程分为急性发作期、慢性持续期和临床缓解期。",
          "quote": "根据患儿临床表现和肺功能,将哮喘全过程划分为急性发作期(exacerbation)、慢性持续期(persistent)及临床缓解期(remission)。",
          "src": "REF-ASTHMA2004",
          "page": 1
        },
        {
          "k": "控制评估",
          "v": "从日间/夜间症状、夜间憋醒、活动受限和缓解药使用频率评估控制。",
          "quote": "Assess symptom control from the frequency of daytime and night-time asthma symptoms, night waking and activity limitation",
          "src": "REF-GINA2026",
          "page": 40
        },
        {
          "k": "风险因素",
          "v": "既往加重、SABA 单药、SABA 过度使用、依从性差、吸入技术错误等增加风险。",
          "quote": "Risk factors for exacerbations that are independent of symptom control include a history of ≥1 exacerbation in the previous year, SABA-only treatment (without any ICS), over-use of SABA",
          "src": "REF-GINA2026",
          "page": 40
        }
      ]
    },
    {
      "id": "ASTH_NA_INHALER",
      "type": "NursingAssessment",
      "name": "吸入技术与依从性评估",
      "summary": "每次随访检查吸入技术、依从性和诱因暴露。",
      "details": [
        {
          "k": "评估频率",
          "v": "应频繁检查吸入技术与依从性，并及时纠正。",
          "quote": "Check inhaler technique and adherence frequently; correct as needed.",
          "src": "REF-GINA2026",
          "page": 62
        },
        {
          "k": "技术常错误",
          "v": "吸入技术常不正确，是药物无效的常见原因。",
          "quote": "technique is often incorrect",
          "src": "REF-GINA2026",
          "page": 75
        }
      ]
    },
    {
      "id": "ASTH_NA_TRIGGER",
      "type": "NursingAssessment",
      "name": "触发因素暴露评估",
      "summary": "评估变应原、病毒感染、污染物、烟草烟雾和药物等触发因素，结合过敏检测与家长观察寻找个体诱因。",
      "details": [
        {
          "k": "常见触发因素",
          "v": "变应原、病毒感染、污染物、烟草烟雾及药物等均可触发哮喘急性加重。",
          "quote": "包括变应原、病毒感染、污染物、烟草烟雾及药物等",
          "src": "REF-ASTHMA2025",
          "page": 11
        },
        {
          "k": "寻找个体诱因",
          "v": "通过临床变应原测定及家长日常生活观察寻找变应原。",
          "quote": "通过临床变应原测定及家长的日常生活观察寻找变应原",
          "src": "REF-ASTHMA2025",
          "page": 11
        }
      ]
    },
    {
      "id": "ASTH_NM_INHALER",
      "type": "NursingMeasure",
      "name": "吸入技术训练",
      "summary": "吸入技术决定药物是否真正到达气道，需反复示教与回示。",
      "details": [
        {
          "k": "训练要点",
          "v": "提供吸入技术训练至关重要，因为技术常不正确。",
          "quote": "Provide inhaler skills training: this is essential for medications to be effective, but technique is often incorrect.",
          "src": "REF-GINA2026",
          "page": 75
        },
        {
          "k": "pMDI+储雾罐",
          "v": "首选单次缓慢吸入并屏气；急性发作时可潮式呼吸 5–6 次。",
          "quote": "For using a pMDI with spacer, the preferred technique is with a single slow inhalation and breath-hold, but if the patient is breathless during an exacerbation, tidal breathing may be more feasible, with 5–6 breaths after each actuation.",
          "src": "REF-GINA2026",
          "page": 120
        },
        {
          "k": "升级前核查",
          "v": "升级治疗前应检查吸入技术、依从性和暴露情况。",
          "quote": "在升级前应检查吸入技术、依从性和暴露情况",
          "src": "REF-ASTHMA2025",
          "page": 9
        }
      ]
    },
    {
      "id": "ASTH_NM_ACTION",
      "type": "NursingMeasure",
      "name": "书面哮喘行动计划",
      "summary": "让患儿/家长知道症状加重时如何识别、加药和求助。",
      "details": [
        {
          "k": "行动计划",
          "v": "提供书面哮喘行动计划，帮助患者/照护者识别并应对症状加重。",
          "quote": "Provide a written asthma action plan (Box 9-2, p.174) so the patient/caregiver knows how to recognize and respond if symptoms worsen.",
          "src": "REF-GINA2026",
          "page": 37
        },
        {
          "k": "匹配健康素养",
          "v": "行动计划应与患者健康素养相匹配。",
          "quote": "Ensure patient has a written action plan appropriate for their health literacy.",
          "src": "REF-GINA2026",
          "page": 62
        },
        {
          "k": "交通信号灯模式",
          "v": "中国儿童哮喘行动计划采用绿、黄、红交通信号灯模式。",
          "quote": "CCAAP采用国际上通用的交通信号灯模式",
          "src": "REF-ASTHMA2025",
          "page": 11
        }
      ]
    },
    {
      "id": "ASTH_NM_TRIGGER",
      "type": "NursingMeasure",
      "name": "诱因回避与教育",
      "summary": "识别并回避变应原，减少症状触发。",
      "details": [
        {
          "k": "回避诱因",
          "v": "确定并回避变应原十分重要。",
          "quote": "确定并回避变应原也是十分重要的。",
          "src": "REF-ASTHMA-INTL2012",
          "page": 1
        },
        {
          "k": "烟雾暴露",
          "v": "家庭/工作环境中的烟草烟雾是持续刺激。",
          "quote": "Ongoing exposure to sensitizing or irritant agents in the home or work environment, including tobacco smoke.",
          "src": "REF-GINA2026",
          "page": 52
        },
        {
          "k": "减少暴露的收益",
          "v": "减少触发因素接触可改善哮喘控制并减少治疗药物需求量。",
          "quote": "减少患儿对危险因素的接触，可改善哮喘控制并减少治疗药物需求量",
          "src": "REF-ASTHMA2025",
          "page": 11
        }
      ]
    },
    {
      "id": "ASTH_T_ICS",
      "type": "Treatment",
      "name": "吸入糖皮质激素",
      "summary": "含 ICS 的药物是所有哮喘严重度患者的治疗基石。",
      "details": [
        {
          "k": "身高影响",
          "v": "ICS 对身高影响呈剂量依赖；应尽可能用低剂量达到良好控制，并定期监测生长发育。",
          "quote": "尽可能使用低剂量ICS达到哮喘良好控制，并定期监测患儿的生长发育状况",
          "src": "REF-ASTHMA2025",
          "page": 7
        },
        {
          "k": "治疗基石",
          "v": "含 ICS 的药物是所有哮喘患者（不论严重度）的治疗基石。",
          "quote": "Patients in many regions lack access to inhaled corticosteroid (ICS)-containing medications, which are the cornerstone of care for all patients with asthma, regardless of its severity.",
          "src": "REF-GINA2026",
          "page": 16
        },
        {
          "k": "低剂量 ICS-formoterol",
          "v": "低剂量 ICS-formoterol 是减少加重与症状的简单高效策略。",
          "quote": "Globally, the simplest and most efficient way to reduce the burden of asthma is by implementing the GINA Track 1 approach with low-dose ICS-formoterol",
          "src": "REF-GINA2026",
          "page": 24
        }
      ],
      "aliases": [
        "ICS",
        "吸入激素"
      ]
    },
    {
      "id": "ASTH_T_SABA",
      "type": "Treatment",
      "name": "速效 β2 受体激动剂",
      "summary": "哮喘/喘息急性发作的首选药物，常用沙丁胺醇、特布他林。",
      "details": [
        {
          "k": "首选地位",
          "v": "速效 β2 受体激动剂是哮喘/喘息急性发作的首选药物。",
          "quote": "是哮喘/喘息急性发作的首选药物，也可用于预防运动性哮喘",
          "src": "REF-NEB2012",
          "page": 1
        },
        {
          "k": "过度使用风险",
          "v": "高频 SABA 使用与加重和死亡风险增加相关。",
          "quote": "High SABA use (≥3 x 200-dose canisters/year associated with increased risk of exacerbations, increased mortality particularly if ≥1 canister per month)",
          "src": "REF-GINA2026",
          "page": 42
        }
      ],
      "aliases": [
        "SABA",
        "沙丁胺醇类"
      ]
    },
    {
      "id": "ASTH_T_OCS",
      "type": "Treatment",
      "name": "全身糖皮质激素",
      "summary": "儿童危重哮喘的一线药物，应尽早使用；好转后改口服并逐渐减量。",
      "details": [
        {
          "k": "重度发作剂量",
          "v": "泼尼松或泼尼松龙 1~2 mg/(kg·d)，疗程 3~5 天。",
          "quote": "泼尼松或泼尼松龙1~2mg/（kg·d），疗程3~5d",
          "src": "REF-ASTHMA2025",
          "page": 7
        },
        {
          "k": "一线地位",
          "v": "全身糖皮质激素是儿童危重哮喘治疗的一线药物，应尽早使用。",
          "quote": "全身应用糖皮质激素作为儿童危重哮喘治疗的一线药物,应尽早使用。",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 2
        },
        {
          "k": "短疗程",
          "v": "重症加重可短疗程全身激素。",
          "quote": "including short course of OCS if severe",
          "src": "REF-GINA2026",
          "page": 82
        }
      ]
    },
    {
      "id": "ASTH_T_O2",
      "type": "Treatment",
      "name": "氧疗",
      "summary": "危重哮喘均有低氧血症，需湿化高浓度氧，维持 SpO2 ≥0.95。",
      "details": [
        {
          "k": "氧疗目标",
          "v": "所有危重哮喘患儿均存在低氧血症，需湿化高浓度氧，维持氧饱和度 ≥0.95。",
          "quote": "所有危重哮喘患儿均存在低氧血症,需用密闭面罩或双鼻导管提供高浓度湿化氧气,以维持氧饱和度≥0.95",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 2
        },
        {
          "k": "氧疗目标",
          "v": "严重加重时控制性低流量氧，目标 93–95%。",
          "quote": "controlled low flow oxygen therapy using pulse oximetry to maintain saturation at 93–95%",
          "src": "REF-GINA2026",
          "page": 186
        }
      ]
    },
    {
      "id": "ASTH_T_LTRA",
      "type": "Treatment",
      "name": "白三烯受体拮抗剂",
      "summary": "用于过敏原/运动诱发哮喘；与 ICS 联合可减少激素用量。",
      "details": [
        {
          "k": "联合治疗",
          "v": "与 ICS 联合治疗中重度持续哮喘可减少糖皮质激素剂量。",
          "quote": "与吸入型糖皮质激素联合应用治疗中、重度持续哮喘患儿,可以减少糖皮质激素的剂量",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 1
        },
        {
          "k": "适用人群",
          "v": "无法应用或不愿使用 ICS，或伴过敏性鼻炎的患儿可选用 LTRA。",
          "quote": "无法应用或不愿使用ICS，或伴过敏性鼻炎的患儿可选用白三烯受体拮抗剂",
          "src": "REF-ASTHMA2025",
          "page": 7
        }
      ]
    },
    {
      "id": "ASTH_M_MONTELUKAST",
      "type": "Drug",
      "name": "孟鲁司特",
      "summary": "白三烯受体拮抗剂，可用于过敏原/运动诱发哮喘，与 ICS 联合可减少激素用量。",
      "details": [
        {
          "k": "适用人群",
          "v": "孟鲁司特可用于过敏原、运动或阿司匹林诱发的哮喘，与 ICS 联合可减少激素剂量。",
          "quote": "主要用于过敏原诱发的哮喘、运动诱发的哮喘以及阿司匹林诱发的哮喘。与吸入型糖皮质激素联合应用治疗中、重度持续哮喘患儿,可以减少糖皮质激素的剂量",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 1
        },
        {
          "k": "儿童剂量",
          "v": "6–12 岁 5 mg 每日 1 次；2–5 岁 4 mg 每日 1 次。",
          "quote": "6～12岁,5mg,每日1次;2～5岁,4mg,每日1次",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 1
        }
      ]
    },
    {
      "id": "ASTH_C_EXACERBATION",
      "type": "Complication",
      "name": "哮喘危重状态",
      "summary": "常规缓解药后仍有严重或进行性呼吸困难，称哮喘危重状态，可危及生命。",
      "details": [
        {
          "k": "沉默肺",
          "v": "严重气道阻塞时呼吸音可明显减弱、哮鸣音减弱甚至消失，提示危重。",
          "quote": "呼吸音可明显减弱，哮鸣音反而减弱甚至消失（沉默肺）",
          "src": "REF-ASTHMA2025",
          "page": 2
        },
        {
          "k": "定义",
          "v": "合理应用常规缓解药后仍有严重或进行性呼吸困难，称为哮喘危重状态。",
          "quote": "哮喘发作在合理应用常规缓解药物治疗后,仍有严重或进行性呼吸困难者,称为哮喘危重状态(哮喘持续状态,statusasthmaticus)。",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 1
        },
        {
          "k": "危重表现",
          "v": "端坐呼吸、语言不连贯、严重紫绀、意识障碍提示危重；呼吸音遥远提示气道严重阻塞。",
          "quote": "甚者表现出端坐呼吸、语言不连贯、严重紫绀、意识障碍及心肺功能不全的征象。如肺部听诊呼吸音遥远或听不到哮鸣音,则提示气道严重阻塞",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 1
        }
      ]
    },
    {
      "id": "ASTH_PR_FOLLOWUP",
      "type": "Prevention",
      "name": "定期评估与随访",
      "summary": "定期评估、监测并调整治疗，是哮喘长期管理的一部分。",
      "details": [
        {
          "k": "随访内容",
          "v": "每 1~3 个月随访，检查哮喘日记、吸药技术与肺功能。",
          "quote": "定期（1~3个月）随访。随访内容包括检查哮喘日记，检查吸药技术是否正确，监测肺功能。",
          "src": "REF-ASTHMA2025",
          "page": 11
        },
        {
          "k": "长期管理",
          "v": "应常规进行评估和监测，再评价和调整治疗。",
          "quote": "应该常规进行评估和监测来再评价和调整治疗。",
          "src": "REF-ASTHMA-INTL2012",
          "page": 1
        },
        {
          "k": "高风险随访",
          "v": "高风险患者应比低风险患者更频繁随访。",
          "quote": "Review patient more frequently than low-risk patients.",
          "src": "REF-GINA2026",
          "page": 62
        }
      ]
    },
    {
      "id": "ASTH_S_NIGHT",
      "type": "SymptomSign",
      "name": "夜间症状",
      "summary": "夜间憋醒或清晨症状加重是哮喘控制评估的重要维度。",
      "details": [
        {
          "k": "控制问题",
          "v": "夜间憋醒是哮喘控制四项问题之一。",
          "quote": "Any night waking due to asthma?",
          "src": "REF-GINA2026",
          "page": 42
        },
        {
          "k": "夜间加重",
          "v": "哮喘症状常在夜间和（或）清晨发作或加剧。",
          "quote": "常在夜间和(或)清晨发作或加剧",
          "src": "REF-ASTHMA2004",
          "page": 1
        }
      ]
    },
    {
      "id": "ASTH_NM_EDUCATION",
      "type": "NursingMeasure",
      "name": "哮喘教育与自我管理",
      "summary": "教育内容覆盖诱因回避、发作先兆、家庭自我处理和行动计划，帮助家长和患儿逐步实现自我管理。",
      "details": [
        {
          "k": "教育内容",
          "v": "教育应包含避免触发因素的方法。",
          "quote": "避免触发哮喘发作的各种因素的方法",
          "src": "REF-ASTHMA2025",
          "page": 11
        },
        {
          "k": "家庭自我处理",
          "v": "教育应包含哮喘加重先兆、发作规律及相应家庭自我处理方法。",
          "quote": "哮喘加重的先兆、发作规律及相应家庭自我处理方法",
          "src": "REF-ASTHMA2025",
          "page": 11
        }
      ]
    },
    {
      "id": "ASTH_NA_ADHERENCE",
      "type": "NursingAssessment",
      "name": "依从性评估",
      "summary": "评估用药依从性、吸入技术与副作用，是长期管理的一部分。",
      "details": [
        {
          "k": "评估内容",
          "v": "随访时应评估吸入技术、依从性与副作用。",
          "quote": "Watch inhaler technique (Box 5-2, p.119), assess adherence (Box 5-3, p.121) and side-effects.",
          "src": "REF-GINA2026",
          "page": 41
        },
        {
          "k": "依从性风险",
          "v": "未启动 ICS、剂量不足、吸入方法不正确、依从性差都是未来急性发作和肺功能损伤的重要危险因素。",
          "quote": "未启动ICS治疗或ICS使用不当（包括ICS剂量不足、吸入方法不正确、用药依从性差）",
          "src": "REF-ASTHMA2025",
          "page": 5
        }
      ]
    },
    {
      "id": "ASTH_NM_SMOKE",
      "type": "NursingMeasure",
      "name": "烟雾暴露回避",
      "summary": "家庭与工作环境中的烟草烟雾是持续刺激，应主动询问并帮助回避。",
      "details": [
        {
          "k": "暴露询问",
          "v": "家庭/工作环境中的致敏或刺激物（包括烟草烟雾）是持续暴露风险。",
          "quote": "Ongoing exposure to sensitizing or irritant agents in the home or work environment, including tobacco smoke.",
          "src": "REF-GINA2026",
          "page": 52
        },
        {
          "k": "触发因素",
          "v": "烟草烟雾是哮喘常见触发因素之一，应主动评估并帮助回避。",
          "quote": "包括变应原、病毒感染、污染物、烟草烟雾及药物等",
          "src": "REF-ASTHMA2025",
          "page": 11
        }
      ]
    },
    {
      "id": "ASTH_C_RESP_FAILURE",
      "type": "Complication",
      "name": "呼吸衰竭",
      "summary": "重症哮喘可合并呼吸性酸中毒、呼吸肌疲劳，甚至死亡。",
      "details": [
        {
          "k": "危重后果",
          "v": "严重者可合并呼吸性酸中毒、呼吸肌疲劳，甚至死亡。",
          "quote": "严重者可合并呼吸性酸中毒,呼吸肌疲劳,甚至死亡",
          "src": "REF-ASTHMA-SEVERE2004",
          "page": 1
        },
        {
          "k": "机械通气",
          "v": "出现呼吸衰竭征象时，应及时给予机械通气。",
          "quote": "出现呼吸衰竭征象时，或初始即判定为危重度急性发作，在以上重度发作治疗措施基础上，及时给予机械通气。",
          "src": "REF-ASTHMA2025",
          "page": 7
        }
      ]
    },
    {
      "id": "ASTH_PR_VACCINE",
      "type": "Prevention",
      "name": "流感疫苗接种",
      "summary": "每年接种流感疫苗可降低流感感染风险。",
      "details": [
        {
          "k": "疫苗作用",
          "v": "每年接种流感疫苗可降低流感感染风险。",
          "quote": "The risk of influenza infection itself can be reduced by annual vaccination.",
          "src": "REF-GINA2026",
          "page": 102
        }
      ]
    },
    {
      "id": "ASTHMA_DEF",
      "type": "Definition",
      "name": "定义与疾病负担",
      "summary": "以慢性气道炎症与气道高反应性为特征的异质性疾病，是儿童期最常见的慢性呼吸道疾病之一。",
      "details": [
        {
          "k": "定义（中文常规）",
          "v": "支气管哮喘是由多种细胞（如嗜酸性粒细胞、肥大细胞、T 淋巴细胞、中性粒细胞及气道上皮细胞等）和细胞组分共同参与的气道慢性炎症性疾患。",
          "quote": "支气管哮喘是由多种细胞(如嗜酸性粒细胞、肥大细胞、T淋巴细胞、中性粒细胞及气道上皮细胞等)和细胞组分共同参与的气道慢性炎症性疾患。",
          "src": "REF-ASTHMA2004"
        },
        {
          "k": "2025 定义",
          "v": "哮喘是以慢性气道炎症和气道高反应性为特征的异质性疾病，以反复发作的喘息、咳嗽、气促、胸闷为主要表现，常在夜间和（或）凌晨发作或加剧。",
          "quote": "哮喘是以慢性气道炎症和气道高反应性（airway hyperresponsiveness，AHR）为特征的异质性疾病，以反复发作的喘息、咳嗽、气促、胸闷为主要临床表现，常在夜间和（或）凌晨发作或加剧。",
          "src": "REF-ASTHMA2025"
        },
        {
          "k": "疾病负担",
          "v": "我国儿童哮喘总体控制水平尚不理想，20% 以上患儿未达到良好控制。",
          "quote": "我国儿童哮喘的总体控制水平尚不理想，20%以上的哮喘患儿未达到良好控制",
          "src": "REF-ASTHMA2025"
        }
      ]
    },
    {
      "id": "D_CC",
      "type": "Disease",
      "name": "慢性咳嗽",
      "summary": "咳嗽症状持续超过 4 周；需按年龄与伴随症状寻找病因，常见包括上气道咳嗽综合征、咳嗽变异性哮喘、感染后咳嗽和胃食管反流。",
      "aliases": [
        "慢性咳嗽",
        "chronic cough"
      ],
      "details": [
        {
          "k": "定义",
          "v": "咳嗽症状持续超过 4 周称为慢性咳嗽。",
          "quote": "咳嗽症状持续>4周称为慢性咳嗽。",
          "src": "REF-CC2008",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "诊断路径",
          "v": "先做系统评估、病史询问和体格检查，再按年龄考虑常见病因。",
          "quote": "需要仔细的系统评估、详尽的病史询问和体格检查",
          "src": "REF-CC2008",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "年龄差异",
          "v": "儿童慢性咳嗽的病因与成人不尽相同，不同年龄病因也有差别。",
          "quote": "儿童慢性咳嗽的病因与成人不尽相同，而不同年龄儿童慢性咳嗽的原因也有差别",
          "src": "REF-CC2008",
          "page": 1
        }
      ],
      "resources": [
        {
          "type": "ppt",
          "title": "慢性咳嗽教学课件",
          "note": "待客户提供"
        }
      ]
    },
    {
      "id": "CC_C_UACS",
      "type": "Cause",
      "name": "上气道咳嗽综合征",
      "summary": "鼻炎、鼻窦炎、慢性咽炎、扁桃体炎、鼻息肉、腺样体肥大等上气道疾病可引起慢性咳嗽。",
      "details": [
        {
          "k": "病因范围",
          "v": "多种上气道疾病可引起慢性咳嗽。",
          "quote": "各种鼻炎(过敏性及非过敏性)、鼻窦炎、慢性咽炎、慢性扁桃体炎、鼻息肉、腺样体肥大等上气道疾病可引起慢性咳嗽",
          "src": "REF-CC2008",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "临床特点",
          "v": "慢性咳嗽伴或不伴咳痰，清晨或体位改变时加重，常伴鼻塞、流涕、咽干异物感。",
          "quote": "慢性咳嗽伴或不伴咳痰，咳嗽以清晨或体位改变时为甚",
          "src": "REF-CC2008",
          "page": 2
        }
      ]
    },
    {
      "id": "CC_C_CVA",
      "type": "Cause",
      "name": "咳嗽变异性哮喘",
      "summary": "以持续咳嗽为主要表现，夜间/清晨或运动、冷空气后加重，支气管舒张剂诊断性治疗可缓解。",
      "details": [
        {
          "k": "诊断线索",
          "v": "持续咳嗽超过 4 周，夜间或清晨发作，运动、冷空气后加重。",
          "quote": "持续咳嗽>4周，常在夜间和(或)清晨发作，运动、遇冷空气后咳嗽加重",
          "src": "REF-CC2008",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "诊断性治疗",
          "v": "支气管扩张剂诊断性治疗可使咳嗽明显缓解。",
          "quote": "支气管扩张剂诊断性治疗可使咳嗽症状明显缓解",
          "src": "REF-CC2008",
          "page": 2
        },
        {
          "k": "GINA 定义",
          "v": "咳嗽变异性哮喘以持续咳嗽为唯一症状；咳嗽为主型哮喘则以咳嗽为最突出症状。",
          "quote": "In cough variant asthma, a persistent cough is the only reported symptom, or, in cough predominant asthma, the most prominent symptom.",
          "src": "REF-GINA2026",
          "page": 37
        },
        {
          "k": "治疗原则",
          "v": "咳嗽变异性哮喘按哮喘的常规推荐治疗。",
          "quote": "Treatment of cough variant asthma follows usual recommendations for asthma.",
          "src": "REF-GINA2026",
          "page": 38
        }
      ]
    },
    {
      "id": "CC_C_PIC",
      "type": "Cause",
      "name": "感染后咳嗽",
      "summary": "急性呼吸道感染后咳嗽持续超过 4 周，胸片和肺功能多正常，常自限。",
      "details": [
        {
          "k": "诊断线索",
          "v": "急性呼吸道感染后咳嗽持续超过 4 周可考虑感染后咳嗽。",
          "quote": "急性呼吸道感染，咳嗽症状持续超过4周可考虑感染后咳嗽。",
          "src": "REF-CC2008",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "自限性",
          "v": "感染后咳嗽通常具有自限性。",
          "quote": "咳嗽通常具有自限性",
          "src": "REF-CC2008",
          "page": 2
        }
      ]
    },
    {
      "id": "CC_C_GERC",
      "type": "Cause",
      "name": "胃食管反流性咳嗽",
      "summary": "阵发性咳嗽、夜间多发，可伴喂养困难、上腹不适或胸骨后烧灼感。",
      "details": [
        {
          "k": "临床线索",
          "v": "阵发性咳嗽、有时剧咳，多发生于夜间。",
          "quote": "阵发性咳嗽，有时剧咳，多发生于夜间",
          "src": "REF-CC2008",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "进食相关",
          "v": "胃食管反流性咳嗽的症状大多出现在饮食后，可伴喂养困难。",
          "quote": "症状大多出现在饮食后，喂养困难",
          "src": "REF-CC2008",
          "page": 2
        }
      ]
    },
    {
      "id": "CC_S_COUGH",
      "type": "SymptomSign",
      "name": "慢性咳嗽",
      "summary": "儿童呼吸系统最常见的症状之一，也是慢性咳嗽就诊的主诉。",
      "details": [
        {
          "k": "症状地位",
          "v": "咳嗽是儿童呼吸系统疾病最常见的症状之一。",
          "quote": "咳嗽是儿童呼吸系统疾病最常见的症状之一",
          "src": "REF-CC2008",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "定义",
          "v": "咳嗽症状持续超过 4 周称为慢性咳嗽。",
          "quote": "咳嗽症状持续>4周称为慢性咳嗽",
          "src": "REF-CC2008",
          "page": 1
        }
      ]
    },
    {
      "id": "CC_E_CXR",
      "type": "Exam",
      "name": "胸部 X 线",
      "summary": "慢性咳嗽患儿需做胸 X 线片，排除结构性/感染性病变。",
      "details": [
        {
          "k": "检查指征",
          "v": "慢性咳嗽患儿需要作胸 X 线片检查。",
          "quote": "对这类患儿需要作胸X线片检查",
          "src": "REF-CC2008",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "鼻窦影像",
          "v": "鼻窦 CT/MRI 是重要诊断手段，但不宜列为常规检查。",
          "quote": "鼻窦部CT、MRI检查是不可或缺的诊断手段之一，但不宜列为常规检查",
          "src": "REF-CC2008",
          "page": 3
        }
      ]
    },
    {
      "id": "CC_E_PFT",
      "type": "Exam",
      "name": "肺通气功能",
      "summary": "年龄适宜的慢性咳嗽患儿应做肺通气功能检查。",
      "details": [
        {
          "k": "检查指征",
          "v": "年龄适宜者应作肺通气功能检查。",
          "quote": "年龄适宜者应作肺通气功能检查",
          "src": "REF-CC2008",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "年龄分层",
          "v": "5 岁以上儿童应常规行肺通气功能检查。",
          "quote": "5岁以上儿童应常规行肺通气功能检查",
          "src": "REF-CC2008",
          "page": 3
        }
      ]
    },
    {
      "id": "CC_NA_HISTORY",
      "type": "NursingAssessment",
      "name": "病史与体格检查",
      "summary": "系统评估咳嗽性质、时间、诱因、伴随症状和既往治疗反应。",
      "details": [
        {
          "k": "评估内容",
          "v": "需要系统评估、详尽病史和体格检查。",
          "quote": "需要仔细的系统评估、详尽的病史询问和体格检查",
          "src": "REF-CC2008",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "病史要素",
          "v": "注意咳嗽性质、加重因素、伴随症状与生长发育。",
          "quote": "注意咳嗽的性质，如犬吠样、雁鸣样、断续性或阵发性等，注意咳嗽的加重因素及其伴随症状。",
          "src": "REF-CC2008",
          "page": 3
        }
      ]
    },
    {
      "id": "CC_NA_REASSESS",
      "type": "NursingAssessment",
      "name": "疗效与再评估",
      "summary": "治疗后症状未缓解时，护理随访要推动重新评估病因，而不是反复加用镇咳药。",
      "details": [
        {
          "k": "疗效复评",
          "v": "治疗后咳嗽症状没有缓解，应重新评估。",
          "quote": "如果治疗后咳嗽症状没有缓解，应重新评估",
          "src": "REF-CC2008",
          "page": 4
        },
        {
          "k": "8 周再评估",
          "v": "咳嗽时间超过 8 周，应考虑其他诊断。",
          "quote": "如果咳嗽时间超过8周，应考虑其他诊断",
          "src": "REF-CC2008",
          "page": 2
        }
      ]
    },
    {
      "id": "CC_NA_TRIGGER",
      "type": "NursingAssessment",
      "name": "诱因与加重因素评估",
      "summary": "慢性咳嗽护理评估要寻找诱发和加重因素，包括过敏原、受凉、烟雾及共病。",
      "details": [
        {
          "k": "去除诱因",
          "v": "注意去除或避免诱发、加重咳嗽的因素。",
          "quote": "注意去除或避免诱发、加重咳嗽的因素",
          "src": "REF-CC2008",
          "page": 4
        },
        {
          "k": "环境因素",
          "v": "避免接触过敏原、受凉和烟雾环境。",
          "quote": "避免接触过敏原、受凉、烟雾的环境",
          "src": "REF-CC2008",
          "page": 4
        }
      ]
    },
    {
      "id": "CC_NM_AIRWAY",
      "type": "NursingMeasure",
      "name": "鼻腔与体位饮食护理",
      "summary": "鼻窦炎可做鼻腔灌洗、选用减充血药；胃食管反流相关咳嗽可调整体位、食物性状和进餐方式。",
      "details": [
        {
          "k": "鼻腔护理",
          "v": "鼻窦炎可进行鼻腔灌洗、选用减充血药。",
          "quote": "对鼻窦炎可进行鼻腔灌洗、选用减充血药",
          "src": "REF-CC2008",
          "page": 4
        },
        {
          "k": "反流相关护理",
          "v": "体位变化、改变食物性状、少量多餐对胃食管反流性咳嗽有效。",
          "quote": "体位变化，改变食物性状，少量多餐等对GERC有效",
          "src": "REF-CC2008",
          "page": 4
        }
      ]
    },
    {
      "id": "CC_NM_PSYCH",
      "type": "NursingMeasure",
      "name": "心因性咳嗽心理支持",
      "summary": "对心因性咳嗽可在排除器质性疾病后给予心理疗法。",
      "details": [
        {
          "k": "心理疗法",
          "v": "心因性咳嗽可给予心理疗法。",
          "quote": "对心因性咳嗽则可给予心理疗法",
          "src": "REF-CC2008",
          "page": 4
        },
        {
          "k": "行为干预",
          "v": "心因性咳嗽需经行为干预或心理治疗后咳嗽改善才能诊断。",
          "quote": "经过行为干预或心理治疗后咳嗽得到改善才能诊断",
          "src": "REF-CC2008",
          "page": 2
        }
      ]
    },
    {
      "id": "CC_NM_VACCINE",
      "type": "NursingMeasure",
      "name": "疫苗接种与感染预防",
      "summary": "及时接种疫苗，预防呼吸道传染病和呼吸道感染，减少咳嗽复发诱因。",
      "details": [
        {
          "k": "疫苗接种",
          "v": "及时接种疫苗可预防呼吸道传染病和呼吸道感染。",
          "quote": "及时接种疫苗，预防呼吸道传染病和呼吸道感染",
          "src": "REF-CC2008",
          "page": 4
        }
      ]
    },
    {
      "id": "CC_T_CAUSE",
      "type": "Treatment",
      "name": "病因导向治疗",
      "summary": "上气道咳嗽综合征可用抗组胺药、白三烯受体拮抗剂、鼻用糖皮质激素等针对性治疗。",
      "details": [
        {
          "k": "针对性治疗",
          "v": "抗组胺药、白三烯受体拮抗剂、鼻用糖皮质激素等对 UACS 有效。",
          "quote": "针对性治疗如抗组胺药和白三烯受体拮抗剂，鼻用糖皮质激素等有效",
          "src": "REF-CC2008",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "治疗原则",
          "v": "儿童慢性咳嗽的处理原则是明确病因，针对病因治疗。",
          "quote": "儿童慢性咳嗽的处理原则是明确病因",
          "src": "REF-CC2008",
          "page": 3
        }
      ]
    },
    {
      "id": "CC_NM_ENV",
      "type": "NursingMeasure",
      "name": "环境与诱因管理",
      "summary": "避免接触过敏原、受凉和烟雾环境，减少咳嗽诱发与加重因素。",
      "details": [
        {
          "k": "环境管理",
          "v": "注意去除或避免诱发、加重咳嗽的因素，避免过敏原、受凉和烟雾环境。",
          "quote": "避免接触过敏原、受凉、烟雾的环境",
          "src": "REF-CC2008",
          "page": 4,
          "verified": "page"
        }
      ]
    },
    {
      "id": "CC_NM_ADHERENCE",
      "type": "NursingMeasure",
      "name": "随访与用药依从",
      "summary": "强调治疗后随访和再评估，帮助家长按计划复诊与用药。",
      "details": [
        {
          "k": "随访依从",
          "v": "强调治疗后随访和再评估的重要性。",
          "quote": "强调治疗后随访和再评估的重要性",
          "src": "REF-CC2008",
          "page": 4
        },
        {
          "k": "关注家长期望",
          "v": "慢性咳嗽诊治中应关注并重视患儿父母的期望。",
          "quote": "患儿父母的期望应该得到关注与重视",
          "src": "REF-CC2008",
          "page": 4
        }
      ]
    },
    {
      "id": "CC_PR_FOLLOWUP",
      "type": "Prevention",
      "name": "复诊与再评估",
      "summary": "咳嗽超过 8 周仍未缓解，应重新考虑其他诊断。",
      "details": [
        {
          "k": "再评估",
          "v": "咳嗽时间超过 8 周，应考虑其他诊断。",
          "quote": "如果咳嗽时间超过8周，应考虑其他诊断。",
          "src": "REF-CC2008",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "随访再评估",
          "v": "强调治疗后随访和再评估的重要性。",
          "quote": "强调治疗后随访和再评估的重要性",
          "src": "REF-CC2008",
          "page": 4
        }
      ]
    },
    {
      "id": "CC_DEF",
      "type": "Definition",
      "name": "定义与病因谱",
      "summary": "咳嗽症状持续超过 4 周称为慢性咳嗽；儿童病因与成人不同，不同年龄病因也有差别。",
      "details": [
        {
          "k": "定义",
          "v": "咳嗽症状持续 >4 周称为慢性咳嗽。",
          "quote": "咳嗽症状持续>4周称为慢性咳嗽。",
          "src": "REF-CC2008"
        },
        {
          "k": "年龄差异",
          "v": "儿童慢性咳嗽的病因与成人不尽相同，而不同年龄儿童慢性咳嗽的原因也有差别。",
          "quote": "儿童慢性咳嗽的病因与成人不尽相同，而不同年龄儿童慢性咳嗽的原因也有差别",
          "src": "REF-CC2008"
        },
        {
          "k": "常见病因",
          "v": "慢性咳嗽伴或不伴咳痰，咳嗽以清晨或体位改变时为甚；上气道疾病、哮喘、感染后咳嗽与胃食管反流是主要病因。",
          "quote": "各种鼻炎(过敏性及非过敏性)、鼻窦炎、慢性咽炎、慢性扁桃体炎、鼻息肉、腺样体肥大等上气道疾病可引起慢性咳嗽",
          "src": "REF-CC2008"
        }
      ]
    },
    {
      "id": "CC_C",
      "type": "Complication",
      "name": "需警惕的并发疾病",
      "summary": "咯血或脓痰提示严重肺部感染、支气管扩张等需警惕的并发疾病。",
      "details": [
        {
          "k": "脓痰提示",
          "v": "伴随有脓痰者提示肺部炎症、支气管扩张等。",
          "quote": "伴随有脓痰者提示肺部炎症、支气管扩张等",
          "src": "REF-CC2008"
        },
        {
          "k": "咯血提示",
          "v": "伴随咯血者提示严重肺部感染、肺部血管性疾病、肺含铁血黄素沉着症或支气管扩张等。",
          "quote": "伴随咯血者提示严重肺部感染、肺部血管性疾病、肺含铁血黄素沉着症或支气管扩张等",
          "src": "REF-CC2008"
        }
      ]
    },
    {
      "id": "D_BO",
      "type": "Disease",
      "name": "闭塞性细支气管炎",
      "summary": "细支气管炎性损伤后的慢性气流受限综合征，感染后 BO 最常见；表现为持续咳嗽、喘息、呼吸困难与运动不耐受。",
      "aliases": [
        "BO",
        "闭塞性细支气管炎",
        "bronchiolitis obliterans"
      ],
      "details": [
        {
          "k": "定义",
          "v": "BO 是细支气管炎性损伤所致的慢性气流受限综合征。",
          "quote": "闭塞性细支气管炎（bronchiolitis obliterans，BO）是一种细支气管炎性损伤所致的慢性气流受限综合征。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "临床画像",
          "v": "多数表现为持续咳嗽、喘息、呼吸急促、呼吸困难，运动耐受力差。",
          "quote": "多数表现为持续的咳嗽、喘息、呼吸急促、呼吸困难，运动耐受力差。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "病理概念",
          "v": "BO 是病理学概念：炎症和免疫反应损伤细支气管上皮及上皮下组织，导致纤维化和管腔闭塞。",
          "quote": "BO是一个病理学的概念，由于炎症和免疫反应损伤细支气管上皮以及上皮下组织",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "预后",
          "v": "BO 预后不确定，可能与病因和病情进展速度相关。",
          "quote": "BO的预后不确定，可能与BO的病因和病情发展的速度相关。",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        }
      ],
      "resources": [
        {
          "type": "ppt",
          "title": "闭塞性细支气管炎教学课件",
          "note": "待客户提供"
        }
      ]
    },
    {
      "id": "BO_P_ADENOVIRUS",
      "type": "Pathogen",
      "name": "腺病毒等感染",
      "summary": "感染是儿童 BO 首位发病因素，感染后 BO 最常见病原为腺病毒；麻疹、肺炎支原体等也较多见。",
      "details": [
        {
          "k": "首位病因",
          "v": "感染是儿童 BO 首位发病因素，PBO 最常见病原是腺病毒。",
          "quote": "感染是儿童BO的首位发病因素。PBO最常见的病原是腺病毒。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "其他病原",
          "v": "麻疹病毒、肺炎支原体感染导致 BO 也较多见。",
          "quote": "麻疹病毒、肺炎支原体感染导致BO也较多见。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_S_COUGH",
      "type": "SymptomSign",
      "name": "持续咳嗽",
      "summary": "持续或反复咳嗽、喘息，病程常达 6 周以上。",
      "details": [
        {
          "k": "病程",
          "v": "持续或反复喘息或咳嗽，持续存在达 6 周以上。",
          "quote": "持续或反复喘息或咳嗽、呼吸急促、呼吸困难，运动不耐受。双肺可闻及广泛哮鸣音、湿啰音，并持续存在，达6周以上，对支气管舒张反应差。",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "病程标准",
          "v": "BO 的病程持续 6 周以上。",
          "quote": "病程：持续6周以上。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_S_WHEEZE",
      "type": "SymptomSign",
      "name": "喘息与湿啰音",
      "summary": "双肺广泛哮鸣音和湿啰音是最常见体征。",
      "details": [
        {
          "k": "听诊",
          "v": "双肺可闻及广泛哮鸣音、湿啰音。",
          "quote": "双肺可闻及广泛哮鸣音、湿啰音，并持续存在",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "杵状指",
          "v": "杵状指（趾）不多见。",
          "quote": "杵状指趾不多见。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_S_EXERCISE",
      "type": "SymptomSign",
      "name": "运动不耐受",
      "summary": "运动耐受力差是 BO 的常见表现，反映慢性气流受限。",
      "details": [
        {
          "k": "活动受限",
          "v": "运动耐受力差。",
          "quote": "运动耐受力差",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_E_HRCT",
      "type": "Exam",
      "name": "胸部 HRCT",
      "summary": "HRCT 可见马赛克灌注征、支气管扩张、支气管壁增厚，是 BO 的主要影像征象。",
      "details": [
        {
          "k": "影像征象",
          "v": "HRCT 显示马赛克灌注征、支气管扩张、支气管壁增厚。",
          "quote": "胸部HRCT显示马赛克灌注征、支气管扩张、支气管壁增厚",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "呼气相 CT",
          "v": "5 岁以上能配合的患儿尽量行呼气相 CT，以提高小气道阻塞的检出。",
          "quote": "建议5岁以上能配合的患儿尽量行呼气相CT以助BO诊断。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_E_PFT",
      "type": "Exam",
      "name": "肺功能",
      "summary": "BO 肺功能特异性地表现为不可逆的阻塞性通气功能障碍。",
      "details": [
        {
          "k": "通气功能",
          "v": "肺功能表现为不可逆的阻塞性通气功能障碍。",
          "quote": "BO患儿的肺功能特异性地表现为不可逆的阻塞性通气功能障碍",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "血气",
          "v": "动脉血气分析显示低氧血症和血氧饱和度降低。",
          "quote": "动脉血气分析显示低氧血症和血氧饱和度的降低。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_NA_RESP",
      "type": "NursingAssessment",
      "name": "呼吸形态评估",
      "summary": "观察呼吸频率、呼吸动度、鼻扇、三凹征与肺部啰音。",
      "details": [
        {
          "k": "体征评估",
          "v": "呼吸增快、呼吸动度大、鼻扇、三凹征，肺部喘鸣音和湿啰音最常见。",
          "quote": "呼吸增快，呼吸动度大，有鼻扇、三凹征。肺部喘鸣音和湿啰音是最常见体征。",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_NA_NUTRITION",
      "type": "NursingAssessment",
      "name": "营养与生长监测",
      "summary": "BO 能量消耗增加，护理评估要关注热卡摄入、体重与生长发育，保证免疫功能、减少反复感染。",
      "details": [
        {
          "k": "营养风险",
          "v": "BO 患儿能量消耗增加，需要足够热卡和能量支持，以保证正常生长发育及免疫功能。",
          "quote": "BO患儿的能量消耗增加，需要给予足够热卡和能量支持，以保证机体正常的生长发育及免疫功能",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_NA_INFECTION",
      "type": "NursingAssessment",
      "name": "呼吸道感染加重评估",
      "summary": "BO 患儿易反复呼吸道感染，感染会使咳嗽、喘息加重；护理要评估发热、痰量和喘息变化。",
      "details": [
        {
          "k": "感染易感性",
          "v": "BO 患儿易患呼吸道感染，使症状进一步加重。",
          "quote": "易患呼吸道感染，使症状进一步加重",
          "src": "REF-BO2012",
          "page": 1,
          "verified": "page"
        },
        {
          "k": "感染征象",
          "v": "出现发热、喘息症状加重、痰量增多时提示感染，应及时评估。",
          "quote": "当患儿有感染征象如出现发热、喘息症状加重、痰量增多时建议使用抗生素",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_NM_HOME_O2",
      "type": "NursingMeasure",
      "name": "家庭氧疗指导",
      "summary": "持续低氧血症患儿需氧疗，目标 SpO2 94% 以上；家庭可通过氧气泵提供氧疗。",
      "details": [
        {
          "k": "家庭氧疗",
          "v": "家庭可通过氧气泵提供氧疗。",
          "quote": "家庭可通过氧气泵提供氧疗",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_NM_O2",
      "type": "NursingMeasure",
      "name": "氧疗护理",
      "summary": "持续低氧血症患儿应氧疗，目标 SpO2 94% 以上；家庭可用氧气泵。",
      "details": [
        {
          "k": "氧疗目标",
          "v": "对持续低氧血症患儿应提供氧疗，使血氧饱和度达到 94% 以上。",
          "quote": "对持续存在低氧血症的患儿应提供氧疗，使血氧饱和度达到94%以上。",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        },
        {
          "k": "家庭氧疗",
          "v": "家庭可通过氧气泵提供氧疗。",
          "quote": "家庭可通过氧气泵提供氧疗。",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_NM_CHESTPT",
      "type": "NursingMeasure",
      "name": "肺部理疗",
      "summary": "肺部理疗可改善分泌物潴留、减少痰量、辅助肺不张复张和呼吸肌康复。",
      "details": [
        {
          "k": "理疗作用",
          "v": "肺部理疗可改善呼吸道分泌物潴留，减少痰量，辅助肺不张复张和呼吸肌康复。",
          "quote": "肺部理疗可有效改善呼吸道分泌物潴留，使痰量减少，痰性质好转及辅助肺不张复张、帮助呼吸肌康复等。",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_T_STEROID",
      "type": "Treatment",
      "name": "糖皮质激素",
      "summary": "可抑制炎症反应和纤维化形成；轻症可吸入，病情较重可全身应用并定期评估。",
      "details": [
        {
          "k": "抗炎治疗",
          "v": "糖皮质激素能抑制炎症反应和纤维化形成，减少气道高反应性。",
          "quote": "糖皮质激素能抑制炎症反应和纤维化形成，并能减少继发于病毒感染和过敏原触发的气道高反应性和支气管狭窄",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "口服疗程",
          "v": "口服激素总疗程不超过 3 个月，需定期评估并逐渐减量。",
          "quote": "总疗程不超过3个月",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_T_MACROLIDE",
      "type": "Treatment",
      "name": "大环内酯类",
      "summary": "阿奇霉素、红霉素具有抗炎特性，可改善部分 BO 患儿肺功能，需监测肝肾功能。",
      "details": [
        {
          "k": "抗炎特性",
          "v": "阿奇霉素、红霉素有抗炎特性，可使移植后 BO 患者肺功能改善。",
          "quote": "阿奇霉素、红霉素有抗炎特性，作用机制不完全清楚",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        },
        {
          "k": "儿童剂量",
          "v": "建议儿童口服阿奇霉素 5 mg/(kg·d)，每周连服 3 天。",
          "quote": "建议儿童口服阿奇霉素5mg/(kg·d)，每周连服3d",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_NM_NUTRITION",
      "type": "NursingMeasure",
      "name": "营养支持",
      "summary": "BO 患儿能量消耗增加，需保证足够热卡与能量支持，维持生长发育与免疫功能。",
      "details": [
        {
          "k": "能量需求",
          "v": "BO 患儿能量消耗增加，需要足够热卡和能量支持。",
          "quote": "BO患儿的能量消耗增加，需要给予足够热卡和能量支持",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        },
        {
          "k": "减少反复感染",
          "v": "营养支持可减少反复感染。",
          "quote": "减少反复感染",
          "src": "REF-BO2012",
          "page": 3,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_PR_FOLLOWUP",
      "type": "Prevention",
      "name": "定期随访与复查",
      "summary": "建议每 3–6 个月评估一次，复查肺 HRCT 与肺功能，按病情调整治疗。",
      "details": [
        {
          "k": "随访节奏",
          "v": "建议定期随访，择期复查肺 HRCT、肺功能，每 3–6 个月评估一次。",
          "quote": "建议对BO患儿定期随访观察,择期复查肺HRCT、肺功能,每3~6个月进行1次评估",
          "src": "REF-BO2012",
          "page": 2,
          "verified": "page"
        }
      ]
    },
    {
      "id": "BO_DEF",
      "type": "Definition",
      "name": "定义与病理基础",
      "summary": "细支气管炎性损伤所致的慢性气流受限综合征；感染后 BO 最常见。",
      "details": [
        {
          "k": "定义",
          "v": "闭塞性细支气管炎（bronchiolitis obliterans，BO）是一种细支气管炎性损伤所致的慢性气流受限综合征。",
          "quote": "闭塞性细支气管炎（bronchiolitis obliterans，BO）是一种细支气管炎性损伤所致的慢性气流受限综合征。",
          "src": "REF-BO2012"
        },
        {
          "k": "病理概念",
          "v": "BO 是病理学概念：炎症和免疫反应损伤细支气管上皮以及上皮下组织。",
          "quote": "BO是一个病理学的概念，由于炎症和免疫反应损伤细支气管上皮以及上皮下组织",
          "src": "REF-BO2012"
        },
        {
          "k": "预后",
          "v": "BO 的预后不确定，可能与 BO 的病因和病情发展的速度相关。",
          "quote": "BO的预后不确定，可能与BO的病因和病情发展的速度相关。",
          "src": "REF-BO2012"
        }
      ]
    },
    {
      "id": "BO_C",
      "type": "Complication",
      "name": "并发感染与肺功能恶化",
      "summary": "反复呼吸道感染使症状加重；肺功能表现为不可逆的阻塞性通气功能障碍，低氧血症需氧疗。",
      "details": [
        {
          "k": "并发感染",
          "v": "BO 患儿易患呼吸道感染，使症状进一步加重。",
          "quote": "易患呼吸道感染，使症状进一步加重",
          "src": "REF-BO2012"
        },
        {
          "k": "不可逆阻塞",
          "v": "BO 患儿的肺功能特异性地表现为不可逆的阻塞性通气功能障碍。",
          "quote": "BO患儿的肺功能特异性地表现为不可逆的阻塞性通气功能障碍",
          "src": "REF-BO2012"
        },
        {
          "k": "低氧血症",
          "v": "动脉血气分析显示低氧血症和血氧饱和度的降低。",
          "quote": "动脉血气分析显示低氧血症和血氧饱和度的降低。",
          "src": "REF-BO2012"
        }
      ]
    },
    {
      "id": "D_SDB",
      "type": "Disease",
      "name": "儿童睡眠呼吸障碍",
      "summary": "睡眠中呼吸异常的一组疾病，无合并症儿童多与打鼾和上气道阻塞有关（OSA）；可影响睡眠、学习、行为与生长。",
      "aliases": [
        "SDB",
        "OSA",
        "睡眠呼吸障碍",
        "阻塞性睡眠呼吸暂停"
      ],
      "details": [
        {
          "k": "定义",
          "v": "无合并症儿童的 SDB 与打鼾和上气道阻塞有关，通常称为 OSA。",
          "quote": "sleep-disordered breathing (SDB) in children without comorbidities is related to snoring and upper airway obstruction and commonly referred to as obstructive sleep apnoea (OSA).",
          "src": "REF-BTS-SDB2023",
          "page": 8
        },
        {
          "k": "影响范围",
          "v": "SDB 影响 2%–11% 儿童，可导致睡眠破坏、教育与认知损害、行为问题。",
          "quote": "This guideline will focus on SDB, which affects between 2% and 11% of children, and causes a range of problems for children, including sleep disruption, educational and cognitive impairment, behavioural problems",
          "src": "REF-BTS-SDB2023",
          "page": 13
        },
        {
          "k": "复杂类型",
          "v": "有基础疾病的儿童可能有更复杂的呼吸异常，常为多因素。",
          "quote": "More complex findings that are found in children",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ],
      "resources": [
        {
          "type": "ppt",
          "title": "儿童睡眠呼吸障碍教学课件",
          "note": "待客户提供"
        }
      ]
    },
    {
      "id": "SDB_C_UPPER_AIRWAY",
      "type": "Cause",
      "name": "上气道阻塞",
      "summary": "无合并症儿童的 SDB 主要与打鼾和上气道阻塞有关。",
      "details": [
        {
          "k": "病因框架",
          "v": "打鼾和上气道阻塞是无合并症儿童 SDB 的核心。",
          "quote": "Breathing abnormalities related to snoring and upper airway obstruction that are found in otherwise typically developing children",
          "src": "REF-BTS-SDB2023",
          "page": 13
        },
        {
          "k": "呼吸用力",
          "v": "呼吸用力增加、胸部凹陷是上气道阻塞的表现之一。",
          "quote": "Increased effort breathing, chest caving in",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_S_SNORING",
      "type": "SymptomSign",
      "name": "打鼾",
      "summary": "打鼾是 SDB 最常见的家庭观察线索。",
      "details": [
        {
          "k": "核心症状",
          "v": "SDB 与打鼾和上气道阻塞有关。",
          "quote": "sleep-disordered breathing (SDB) in children without comorbidities is related to snoring and upper airway obstruction",
          "src": "REF-BTS-SDB2023",
          "page": 8
        },
        {
          "k": "大声吸气",
          "v": "响亮的吸气声（gasps）是 OSA 的常见家庭观察。",
          "quote": "Loud inspiratory gasps",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_S_APNEA",
      "type": "SymptomSign",
      "name": "呼吸暂停与呼吸用力",
      "summary": "睡眠视频/音频可见打鼾、阻塞性呼吸、呼吸用力增加和呼吸暂停。",
      "details": [
        {
          "k": "监测线索",
          "v": "打鼾、阻塞性呼吸、呼吸用力增加、呼吸暂停与微觉醒是评分线索。",
          "quote": "the presence of snoring, obstructed breathing, increased effort of breathing, presence of apnoea and associated arousals",
          "src": "REF-BTS-SDB2023",
          "page": 15
        },
        {
          "k": "夜间呛咳",
          "v": "睡眠中呛咳或窒息感提示呼吸事件。",
          "quote": "Choking or gagging in sleep",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_S_DAYTIME",
      "type": "SymptomSign",
      "name": "日间嗜睡",
      "summary": "部分患儿表现为日间过度嗜睡；若 SDB 已排除或有效治疗仍嗜睡，需考虑其他诊断。",
      "details": [
        {
          "k": "日间症状",
          "v": "SDB 排除或有效治疗后仍存在日间过度嗜睡，需考虑其他诊断。",
          "quote": "If SDB is excluded, or effectively treated, and excessive daytime sleepiness (EDS) persists, other diagnoses including narcolepsy",
          "src": "REF-BTS-SDB2023",
          "page": 10
        },
        {
          "k": "日间疲劳",
          "v": "日间疲劳、注意力下降是 SDB 的常见表现。",
          "quote": "Daytime tiredness",
          "src": "REF-BTS-SDB2023",
          "page": 13
        },
        {
          "k": "注意力",
          "v": "日间注意力受损影响学习。",
          "quote": "Impaired concentration during the day",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_S_BEHAVIOR",
      "type": "SymptomSign",
      "name": "行为与学习问题",
      "summary": "SDB 可导致教育/认知损害和行为问题。",
      "details": [
        {
          "k": "认知行为",
          "v": "SDB 可导致教育与认知损害、行为问题。",
          "quote": "educational and cognitive impairment, behavioural problems",
          "src": "REF-BTS-SDB2023",
          "page": 13
        },
        {
          "k": "行为挑战",
          "v": "行为挑战（易激惹、对抗）可与 SDB 相关。",
          "quote": "Challenging behaviour",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_S_GROWTH",
      "type": "SymptomSign",
      "name": "生长落后",
      "summary": "有基础疾病的 SDB 患儿可表现为生长落后。",
      "details": [
        {
          "k": "生长影响",
          "v": "SDB 患儿可伴有生长落后。",
          "quote": "they may have poor growth",
          "src": "REF-BTS-SDB2023",
          "page": 13
        },
        {
          "k": "生长落后",
          "v": "生长落后是 SDB 的伴随表现之一。",
          "quote": "Poor growth",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_E_QUESTIONNAIRE",
      "type": "Exam",
      "name": "睡眠问卷",
      "summary": "SRBD-PSQ ≥0.33 或 OSA-18 ≥0.60 可用于 2 岁以上无合并症儿童中重度 SDB 的诊断。",
      "details": [
        {
          "k": "问卷阈值",
          "v": "SRBD-PSQ ≥0.33 或 OSA-18 ≥0.60 可用于 2 岁以上无合并症儿童中重度 SDB。",
          "quote": "can be considered for diagnosing moderate-to-severe SDB in children of at least 2 years of age with no comorbidities",
          "src": "REF-BTS-SDB2023",
          "page": 8
        },
        {
          "k": "年龄限制",
          "v": "2 岁以下或疑轻度 SDB 不宜仅凭问卷诊断。",
          "quote": "Sleep questionnaires should not be considered for diagnosing SDB in children under 2 years of age, or if mild SDB is suspected.",
          "src": "REF-BTS-SDB2023",
          "page": 8
        }
      ]
    },
    {
      "id": "SDB_E_OXIMETRY",
      "type": "Exam",
      "name": "脉氧监测",
      "summary": "疑似 SDB 可首选脉氧；ODI4 >4/小时或 ODI3 >7/小时支持诊断，但正常不能排除轻中度 SDB。",
      "details": [
        {
          "k": "首选与阈值",
          "v": "脉氧可作为首选诊断试验；ODI4 >4/小时或 ODI3 >7/小时支持 SDB。",
          "quote": "Pulse oximetry can be considered as a first-line diagnostic test for SDB in children, but a normal study does not exclude the presence of mild to moderate SDB. Pulse oximetry ODI4 >4/hour or ODI3 >7/hour is supportive of a diagnosis of SDB.",
          "src": "REF-BTS-SDB2023",
          "page": 32
        },
        {
          "k": "2 岁以下慎用",
          "v": "脉氧不能区分阻塞性与非阻塞性事件，2 岁以下慎用。",
          "quote": "Pulse oximetry does not discriminate between obstructive and non-obstructive events, and for this reason should be used with caution in children under 2 years",
          "src": "REF-BTS-SDB2023",
          "page": 32
        }
      ]
    },
    {
      "id": "SDB_E_PSG",
      "type": "Exam",
      "name": "多导睡眠监测",
      "summary": "PSG 提供睡眠结构与微觉醒信息，是诊断 SDB 的重要方法。",
      "details": [
        {
          "k": "PSG 价值",
          "v": "PSG 提供睡眠结构、呼吸事件相关及非相关微觉醒信息。",
          "quote": "PSG provides information on sleep architecture, as well as arousals related and unrelated to respiratory events.",
          "src": "REF-BTS-SDB2023",
          "page": 32
        },
        {
          "k": "监测场景",
          "v": "PSG 多在监督下住院完成，也可在家进行无监督诊断性 PSG。",
          "quote": "PSG is mostly performed with supervision and as an inpatient; unsupervised diagnostic PSG can be done in the home setting with good effectiveness.",
          "src": "REF-BTS-SDB2023",
          "page": 32
        }
      ],
      "aliases": [
        "PSG",
        "多导睡眠图"
      ]
    },
    {
      "id": "SDB_NA_SLEEP",
      "type": "NursingAssessment",
      "name": "睡眠史与问卷评估",
      "summary": "问卷结合结构化临床评估可识别中重度 SDB，但 2 岁以下或疑轻度 SDB 不宜仅凭问卷。",
      "details": [
        {
          "k": "评估方式",
          "v": "睡眠问卷联合结构化临床评估可用于诊断 SDB。",
          "quote": "Sleep questionnaires combined with a ‘protocol-driven’ clinical assessment can be considered for diagnosing SDB in children",
          "src": "REF-BTS-SDB2023",
          "page": 8
        },
        {
          "k": "评估耗时",
          "v": "结构化睡眠临床记录约需 30 分钟。",
          "quote": "the sleep clinical record (SCR) is labour-intensive, taking approximately 30 min to complete",
          "src": "REF-BTS-SDB2023",
          "page": 8
        }
      ]
    },
    {
      "id": "SDB_NA_HOME",
      "type": "NursingAssessment",
      "name": "家庭睡眠监测条件评估",
      "summary": "选择家庭 CRSS/脉氧前，要评估患儿与照护者是否具备在家完成监测的条件与配合能力。",
      "details": [
        {
          "k": "适用条件",
          "v": "无合并症儿童可考虑家庭 CRSS，但需患儿和/或照护者适合在家完成睡眠监测。",
          "quote": "Home CRSS can be considered for diagnosing SDB in children without comorbidities where the patients and/or carers are deemed appropriate for implementing a home sleep study.",
          "src": "REF-BTS-SDB2023",
          "page": 9
        },
        {
          "k": "家庭监测培训",
          "v": "选择家庭监测的家长应接受培训，以优化数据采集。",
          "quote": "Parents who choose home monitoring should be supported with training",
          "src": "REF-BTS-SDB2023",
          "page": 9
        }
      ]
    },
    {
      "id": "SDB_NA_SYMPTOMS",
      "type": "NursingAssessment",
      "name": "夜间与日间症状评估",
      "summary": "系统询问打鼾、呼吸暂停、夜间憋醒、晨起头痛、日间嗜睡、注意力与行为问题及异常睡姿。",
      "details": [
        {
          "k": "症状清单",
          "v": "夜间可有不安、反复微觉醒、晨起疲倦；日间可有嗜睡、注意力下降、行为问题和异常睡姿。",
          "quote": "Restlessness, recurrent arousals Waking tired in the morning Daytime tiredness Impaired concentration during the day Challenging behaviour Odd sleep positions",
          "src": "REF-BTS-SDB2023",
          "page": 13
        },
        {
          "k": "晨起与夜间线索",
          "v": "晨起头痛、睡眠中呛咳或窒息感也是 SDB 线索。",
          "quote": "Choking or gagging in sleep Morning headaches",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_NA_COMORBID",
      "type": "NursingAssessment",
      "name": "合并症与术前评估",
      "summary": "肥胖、唐氏综合征、脑瘫、神经肌肉病等合并症会影响 SDB 诊断与围手术期风险，术前需评估。",
      "details": [
        {
          "k": "合并症范围",
          "v": "肥胖、唐氏综合征、脑瘫、神经肌肉病等合并症患儿，术前应确认 SDB 诊断并做好术前规划。",
          "quote": "children of all ages with comorbidities (eg, obesity, Down syndrome, cerebral palsy, neuromuscular disease) and suspected SDB to confirm a diagnosis of SDB and allow preoperative planning",
          "src": "REF-BTS-SDB2023",
          "page": 10
        },
        {
          "k": "神经肌肉病/唐氏",
          "v": "神经肌肉疾病或唐氏综合征患儿，可考虑 CRSS 诊断 SDB。",
          "quote": "For children with neuromuscular disorders or Down Syndrome predisposing to SDB, CRSS can be considered for diagnosing SDB.",
          "src": "REF-BTS-SDB2023",
          "page": 9
        }
      ]
    },
    {
      "id": "SDB_NM_PERIOP",
      "type": "NursingMeasure",
      "name": "腺样体扁桃体切除术前准备",
      "summary": "2 岁以下患儿行腺样体/扁桃体切除术前应考虑睡眠监测，以便术前规划。",
      "details": [
        {
          "k": "术前监测",
          "v": "2 岁以下儿童在扁桃体切除术前应考虑睡眠监测，以便术前规划。",
          "quote": "Preoperative sleep monitoring before tonsillectomy (with or without adenoidectomy) should be considered for children who are less than 2 years of age",
          "src": "REF-BTS-SDB2023",
          "page": 10
        }
      ]
    },
    {
      "id": "SDB_NM_CPAP",
      "type": "NursingMeasure",
      "name": "CPAP/BiPAP 监测",
      "summary": "使用 CPAP/BiPAP 的患儿需定期监测，至少包括脉氧和 CO2。",
      "details": [
        {
          "k": "监测要求",
          "v": "CPAP/BiPAP 治疗期间应定期监测，至少包括脉氧和 CO2。",
          "quote": "If children are receiving continuous positive airway pressure (CPAP) therapy or bilevel positive airway pressure (BiPAP) therapy, regular monitoring should be provided with a minimum of pulse oximetry and CO2 monitoring.",
          "src": "REF-BTS-SDB2023",
          "page": 10
        },
        {
          "k": "家庭监测",
          "v": "家庭正压通气患儿应定期监测脉氧与 CO2。",
          "quote": "If children are receiving CPAP or BiPAP therapy, regular monitoring should be provided with a minimum of pulse oximetry and CO2 monitoring.",
          "src": "REF-BTS-SDB2023",
          "page": 22
        },
        {
          "k": "设备数据",
          "v": "CPAP/呼吸机数据下载可补充睡眠监测结果。",
          "quote": "Data download from a CPAP device or ventilator can help complement results from a sleep study",
          "src": "REF-BTS-SDB2023",
          "page": 10
        }
      ]
    },
    {
      "id": "SDB_NM_TRAINING",
      "type": "NursingMeasure",
      "name": "家庭监测培训与支持",
      "summary": "选择家庭监测的家庭应接受培训，用图文、视频或远程指导提高数据质量。",
      "details": [
        {
          "k": "培训支持",
          "v": "选择家庭监测的家长应接受培训，以优化家庭睡眠监测的数据采集。",
          "quote": "Parents who choose home monitoring should be supported with training in order to optimise data acquisition of sleep studies in the home environment.",
          "src": "REF-BTS-SDB2023",
          "page": 9
        },
        {
          "k": "培训形式",
          "v": "培训可采用患者手册、视频或视频会议等形式。",
          "quote": "This training might involve patient leaflets, patient videos or videoconferencing",
          "src": "REF-BTS-SDB2023",
          "page": 9
        }
      ]
    },
    {
      "id": "SDB_NM_SHARED",
      "type": "NursingMeasure",
      "name": "检查与治疗选择沟通",
      "summary": "选择睡眠检查或治疗方式时，应向患儿与照护者说明各自的风险与获益，共同决策。",
      "details": [
        {
          "k": "共同决策",
          "v": "决定睡眠检查方式时，应告知患儿和/或照护者每种检查的相对风险与获益。",
          "quote": "When deciding on which type of sleep study to perform, the relative risks and benefits of each should be discussed with the patient and/or carer.",
          "src": "REF-BTS-SDB2023",
          "page": 10
        },
        {
          "k": "CRSS 异常解读",
          "v": "CRSS 异常时应认真解读结果，并结合临床判断。",
          "quote": "If a CRSS is abnormal, the significance of the findings should be carefully considered",
          "src": "REF-BTS-SDB2023",
          "page": 9
        }
      ]
    },
    {
      "id": "SDB_T_ADENOTONSILLECTOMY",
      "type": "Treatment",
      "name": "腺样体/扁桃体切除术",
      "summary": "对典型发育儿童 OSA 有效；轻度 OSA 不一定需要手术。",
      "details": [
        {
          "k": "手术地位",
          "v": "腺样体/扁桃体切除术对 OSA 有效，尤其是无合并症的典型发育儿童。",
          "quote": "Adenotonsillectomy is an effective treatment for OSA, especially in typically developing children (ie, those without comorbidities).",
          "src": "REF-BTS-SDB2023",
          "page": 32
        },
        {
          "k": "轻度可观察",
          "v": "轻度 OSA 不一定需要手术，可先观察。",
          "quote": "OSA might not necessitate surgery, especially if mild",
          "src": "REF-BTS-SDB2023",
          "page": 32
        }
      ]
    },
    {
      "id": "SDB_T_CPAP",
      "type": "Treatment",
      "name": "CPAP/BiPAP 正压通气",
      "summary": "用于需要正压通气的患儿，治疗期间需定期监测脉氧与 CO2。",
      "details": [
        {
          "k": "正压通气",
          "v": "CPAP/BiPAP 治疗期间应定期监测脉氧和 CO2。",
          "quote": "If children are receiving continuous positive airway pressure (CPAP) therapy or bilevel positive airway pressure (BiPAP) therapy, regular monitoring should be provided with a minimum of pulse oximetry and CO2 monitoring.",
          "src": "REF-BTS-SDB2023",
          "page": 10
        }
      ]
    },
    {
      "id": "SDB_PR_MONITOR",
      "type": "Prevention",
      "name": "长期随访与监测",
      "summary": "按治疗方式定期随访；CPAP/BiPAP 治疗期间至少监测脉氧与 CO2。",
      "details": [
        {
          "k": "监测要求",
          "v": "CPAP/BiPAP 治疗期间应定期监测，至少包括脉氧和 CO2。",
          "quote": "If children are receiving continuous positive airway pressure (CPAP) therapy or bilevel positive airway pressure (BiPAP) therapy, regular monitoring should be provided with a minimum of pulse oximetry and CO2 monitoring.",
          "src": "REF-BTS-SDB2023",
          "page": 10
        },
        {
          "k": "家庭监测路径",
          "v": "家庭监测可选择脉氧或 CRSS，需结合病情与家庭条件。",
          "quote": "Home monitoring (pulse oximetry or CRSS)",
          "src": "REF-BTS-SDB2023",
          "page": 10
        }
      ]
    },
    {
      "id": "SDB_C_COGNITIVE",
      "type": "Complication",
      "name": "认知与行为损害",
      "summary": "SDB 可导致教育/认知损害和行为问题，影响学习与生活质量。",
      "details": [
        {
          "k": "长期影响",
          "v": "SDB 可导致教育与认知损害、行为问题。",
          "quote": "educational and cognitive impairment, behavioural problems",
          "src": "REF-BTS-SDB2023",
          "page": 13
        },
        {
          "k": "学习影响",
          "v": "日间注意力受损可影响学习表现。",
          "quote": "Impaired concentration during the day",
          "src": "REF-BTS-SDB2023",
          "page": 13
        }
      ]
    },
    {
      "id": "SDB_DEF",
      "type": "Definition",
      "name": "定义与影响范围",
      "summary": "睡眠中呼吸异常的一组疾病；无合并症儿童多与打鼾和上气道阻塞有关（OSA）。",
      "details": [
        {
          "k": "定义",
          "v": "无合并症儿童的睡眠呼吸障碍（SDB）与打鼾和上气道阻塞有关，通常称为阻塞性睡眠呼吸暂停（OSA）。",
          "quote": "sleep-disordered breathing (SDB) in children without comorbidities is related to snoring and upper airway obstruction and commonly referred to as obstructive sleep apnoea (OSA).",
          "src": "REF-BTS-SDB2023"
        },
        {
          "k": "影响范围",
          "v": "SDB 影响 2%～11% 的儿童，可造成睡眠破坏、教育与认知损害以及行为问题。",
          "quote": "This guideline will focus on SDB, which affects between 2% and 11% of children, and causes a range of problems for children, including sleep disruption, educational and cognitive impairment, behavioural problems",
          "src": "REF-BTS-SDB2023"
        }
      ]
    },
    {
      "id": "D_LARYNGOMALACIA",
      "type": "Disease",
      "name": "喉软化",
      "summary": "婴幼儿最常见的先天性喉鸣原因；多在出生后数周出现吸气性喉鸣，俯卧或哭闹时加重，多数可自行缓解。重点看呼吸做功、喂养和体重。",
      "aliases": [
        "喉软化症",
        "laryngomalacia",
        "先天性喉鸣"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Laryngomalacia"
        },
        {
          "k": "定位",
          "v": "先天性喉软骨软化 × 吸气性喉鸣 × 喂养与体位"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "喉软化症是婴幼儿最常见的先天性喉部畸形，以吸气性喉鸣和上气道梗阻为主要表现。",
      "attrs": [
        {
          "k": "高发年龄",
          "v": "出生后 2–4 周起病，婴幼儿期最常见。"
        },
        {
          "k": "核心表现",
          "v": "吸气性喉鸣、喂养困难、生长迟缓；无声嘶。"
        },
        {
          "k": "自然病程",
          "v": "多数 2 岁左右缓解，仍需按分度随访。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "吸气时声门上软组织向声门塌陷，造成间歇性气流受阻和吸气性喉鸣。",
          "quote": "喉软化症是以吸气时声门上区软组织向声门塌陷导致间歇性气流受阻,进而产生以吸气性喉喘鸣和上气道梗阻为主要表现的临床病理现象。",
          "src": "REF-LARYNGO2020"
        },
        {
          "k": "自然病程",
          "v": "多在出生后 2–4 周出现，80% 以上在 2 岁左右自行缓解。",
          "quote": "通常在出生后2~4周出现,80%以上的患儿2岁左右可自行缓解。",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_CAUSE",
      "type": "Cause",
      "name": "病因与加重因素",
      "summary": "与喉软骨解剖形态异常、神经肌肉发育不成熟及胃食管/喉咽反流有关；反流又会加重声门上黏膜水肿。",
      "attrs": [
        {
          "k": "解剖",
          "v": "会厌软化/过长、杓会厌襞短小、声门上组织脱垂。"
        },
        {
          "k": "神经肌肉",
          "v": "喉部感觉运动整合不成熟、肌张力低下。"
        },
        {
          "k": "反流",
          "v": "胃食管/喉咽反流形成黏膜水肿与塌陷的恶性循环。"
        },
        {
          "k": "合并因素",
          "v": "早产、心肺疾病、先天综合征需一并评估。"
        }
      ],
      "details": [
        {
          "k": "解剖因素",
          "v": "会厌软化或过长，吸气时声门上结构向声门内塌陷。",
          "quote": "喉软化症解剖结构异常包括会厌软化或过长,吸气时声门上结构(杓会厌皱襞、杓状软骨黏膜、楔状软骨和小角软骨黏膜等)向声门内塌陷",
          "src": "REF-LARYNGO2020"
        },
        {
          "k": "反流因素",
          "v": "胃食管反流和喉咽反流是最常见病因之一。",
          "quote": "反流包括胃食管的反流和喉咽反流,是喉软化症最常见的病因。",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "以吸气性喉鸣为主，哭闹、进食、仰卧或呼吸道感染时加重；重症出现呼吸困难、发绀、喂养困难和生长停滞。",
      "attrs": [
        {
          "k": "轻度",
          "v": "安静时无明显症状，进食时偶有呛咳和喉鸣。"
        },
        {
          "k": "中度",
          "v": "进食常有呛咳/喉鸣，仰卧、活动、感染时加重。"
        },
        {
          "k": "重度",
          "v": "安静时喉鸣、三凹征、发绀、喂养困难、生长停滞。"
        },
        {
          "k": "就诊信号",
          "v": "呼吸暂停、发绀、明显三凹征、拒食或体重不增。"
        }
      ],
      "details": [
        {
          "k": "典型表现",
          "v": "出生后逐渐出现喉鸣，用力吸气时加重，伴喂养困难、生长迟缓，通常无声嘶。",
          "quote": "婴儿出生后逐渐出现喉喘鸣,常见表现为间断性、持续性加重,用力吸气时喘鸣声加重,呼吸困难,喂养困难,生长发育迟缓,无声嘶。",
          "src": "REF-LARYNGO2020"
        },
        {
          "k": "重度信号",
          "v": "安静时也有吸气性喉鸣，可出现呼吸困难、紫绀、反流、反复感染、生长停滞或心衰。",
          "quote": "重度:进食时常有呛咳,缓慢且少,喂养困难。安静时有吸气性喉喘鸣,可出现呼吸困难、紫绀、胃食管反流、反复发作的呼吸道感染、生长停滞或心力衰竭,严重者可窒息死亡。",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "清醒喉镜见吸气期声门上结构塌陷、Narcy 征阳性；必要时评估吞咽、睡眠、反流和合并气道畸形。",
      "attrs": [
        {
          "k": "首选",
          "v": "纤维/电子喉镜，观察声门上塌陷和吞咽。"
        },
        {
          "k": "分型",
          "v": "Type I–IV，按塌陷结构选择术式。"
        },
        {
          "k": "加做",
          "v": "多导睡眠、24 h pH、气道 CT、心脏彩超按需。"
        },
        {
          "k": "鉴别",
          "v": "喉麻痹、喉裂、声门下狭窄、喉囊肿、喉异物。"
        }
      ],
      "details": [
        {
          "k": "喉镜",
          "v": "清醒喉镜可见吸气期声门上结构塌陷、杓会厌襞短小。",
          "quote": "清醒时的喉内镜检查:可见典型的吸气期声门上结构塌陷,杓会厌皱襞短小,劈裂向喉内塌陷。",
          "src": "REF-LARYNGO2020"
        },
        {
          "k": "诊断依据",
          "v": "喉镜吸引负压诱发会厌和杓状软骨脱垂，即 Narcy 征阳性。",
          "quote": "此称Narcy 征阳性,为本病的直接诊断依据",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_NA",
      "type": "NursingAssessment",
      "name": "呼吸、喂养与生长评估",
      "summary": "重点观察呼吸做功、喉鸣变化、喂养与体重增长，识别重度梗阻、反流和睡眠呼吸暂停。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "呼吸频率、三凹征、鼻翼扇动、发绀、喉鸣是否加重。"
        },
        {
          "k": "喂养",
          "v": "每次奶量、呛咳、喂养时间、有无疲惫。"
        },
        {
          "k": "生长",
          "v": "体重/身高曲线，生长停滞是重度信号。"
        },
        {
          "k": "睡眠",
          "v": "打鼾、呼吸暂停、张口呼吸、夜醒。"
        }
      ],
      "details": [
        {
          "k": "随访重点",
          "v": "呼吸情况、发育评估及有无继发心肺并发症。",
          "quote": "要密切随访的患儿,观察的重点在于患儿的呼吸情况、发育评估及有无继发心肺方面的并发症等方面。",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_NM",
      "type": "NursingMeasure",
      "name": "体位、喂养与反流护理",
      "summary": "轻中度以立位喂奶、侧卧睡眠、反流管理和感染预防为主；呛咳明显或生长受阻时按医嘱鼻饲。",
      "attrs": [
        {
          "k": "喂养",
          "v": "立位/半卧位喂奶，少量多次，喂后竖抱拍嗝。"
        },
        {
          "k": "体位",
          "v": "侧卧睡眠；避免仰卧时舌根/声门上组织后坠。"
        },
        {
          "k": "鼻饲",
          "v": "呛咳明显、经口耐受差时按医嘱鼻饲，记录残余奶量。"
        },
        {
          "k": "反流",
          "v": "按医嘱短期 PPI；观察呛咳、呕吐和肺部感染。"
        },
        {
          "k": "感染",
          "v": "手卫生、避免呼吸道感染患者接触。"
        }
      ],
      "details": [
        {
          "k": "保守护理",
          "v": "立位喂奶、侧卧睡眠、预防呼吸道感染，反流患儿抗反流治疗。",
          "quote": "轻、中度喉软化症患儿在诊断明确后建议做进一步观察和评估,需要给患儿家属具体指导,如立位喂奶、侧卧睡眠,预防呼吸道感染。有胃食管反流的患儿要予以抗反流治疗等。",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_TX",
      "type": "Treatment",
      "name": "保守治疗与声门上成形术",
      "summary": "轻中度保守治疗；重度喉鸣、呼吸困难、生长受阻或反复肺部感染时考虑声门上成形术。",
      "attrs": [
        {
          "k": "保守",
          "v": "体位、喂养、反流管理、感染预防、密切随访。"
        },
        {
          "k": "CPAP",
          "v": "中重度梗阻或不适合手术者可按医嘱使用。"
        },
        {
          "k": "手术",
          "v": "声门上成形术；按 Type I–IV 选择术式。"
        },
        {
          "k": "术后",
          "v": "气道、喂养、出血/水肿/狭窄监测。"
        }
      ],
      "details": [
        {
          "k": "手术指征",
          "v": "严重喉鸣/呼吸困难伴三凹征、活动后紫绀；严重喂养困难伴生长迟滞；反复肺部感染、漏斗胸、肺心病、肺动脉高压。",
          "quote": "严重喉喘鸣、吸气性呼吸困难伴有吸凹征、活动后紫绀;②严重喂养困难伴有生长发育迟滞;③反复肺部感染、漏斗胸、肺心病、肺动脉高压等。",
          "src": "REF-LARYNGO2020"
        },
        {
          "k": "手术地位",
          "v": "声门上成形术是重度喉软化症的主流方案，约 12%–15% 需要手术。",
          "quote": "重度喉软化症进行声门上成形术被认为是主流方案,12% ~15% 的喉软化症患儿需要手术治疗",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "重症可窒息、肺心病；术后可出血、水肿、感染、声门上狭窄或误吸。",
      "attrs": [
        {
          "k": "气道",
          "v": "窒息、呼吸衰竭、肺心病、肺动脉高压。"
        },
        {
          "k": "生长",
          "v": "长期喂养困难导致生长停滞。"
        },
        {
          "k": "术后",
          "v": "出血、水肿、感染/肉芽、声门上狭窄、误吸。"
        }
      ],
      "details": [
        {
          "k": "重度风险",
          "v": "严重气道梗阻可导致窒息死亡。",
          "quote": "严重者可窒息死亡。",
          "src": "REF-LARYNGO2020"
        },
        {
          "k": "术后并发症",
          "v": "声门上成形术并发症低于 10%，声门上狭窄约 4%。",
          "quote": "声门上成形术的并发症发生率低于10%；声门上狭窄:发生率约为4%",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_PR",
      "type": "Prevention",
      "name": "随访与预防",
      "summary": "按 1、3、6 个月随访呼吸、吞咽与生长；预防呼吸道感染和反流，重度术后继续评估。",
      "attrs": [
        {
          "k": "随访",
          "v": "1/3/6 个月复诊，电子喉镜、呼吸、吞咽、生长评估。"
        },
        {
          "k": "感染",
          "v": "避免呼吸道感染，按免疫规划接种。"
        },
        {
          "k": "反流",
          "v": "继续反流管理，减少术后炎症和肉芽。"
        },
        {
          "k": "预警",
          "v": "喉鸣/呼吸困难复发、睡眠呼吸暂停、生长停滞需再评估。"
        }
      ],
      "details": [
        {
          "k": "随访",
          "v": "建议治疗后 1、3、6 个月随访。",
          "quote": "建议于治疗后1、3和6个月进行随访跟踪",
          "src": "REF-LARYNGO2020"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_S2",
      "type": "SymptomSign",
      "name": "迟发型与合并畸形",
      "summary": "迟发型喉软化可在大龄儿童出现睡眠/运动后喉鸣；合并先心、神经疾病或气道畸形时症状更重。",
      "attrs": [
        {
          "k": "迟发型",
          "v": "大龄儿童睡眠/运动后吸气性喉鸣、呛咳。"
        },
        {
          "k": "合并症",
          "v": "先心、神经疾病、颅面畸形、气道畸形。"
        },
        {
          "k": "睡眠",
          "v": "打鼾、呼吸暂停、张口呼吸。"
        },
        {
          "k": "预警",
          "v": "生长停滞、反复肺炎、肺动脉高压。"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_EXAM2",
      "type": "Exam",
      "name": "分度与合并症评估",
      "summary": "按轻/中/重度分级，结合喉镜、吞咽、睡眠、pH 和心脏/气道评估制定方案。",
      "attrs": [
        {
          "k": "分度",
          "v": "轻：安静无症状；中：进食/活动时喉鸣；重：安静喉鸣+三凹征。"
        },
        {
          "k": "睡眠",
          "v": "PSG 评估 OSA/低氧。"
        },
        {
          "k": "反流",
          "v": "24 h pH/喉咽反流评估。"
        },
        {
          "k": "心肺",
          "v": "心脏彩超、气道 CT 评估合并畸形。"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_NA2",
      "type": "NursingAssessment",
      "name": "家庭照护能力评估",
      "summary": "评估家长能否识别呼吸窘迫、执行体位喂养和反流管理，以及随访距离。",
      "attrs": [
        {
          "k": "识别",
          "v": "家长能否看出三凹征、发绀、呼吸暂停。"
        },
        {
          "k": "喂养",
          "v": "能否立位喂奶、少量多次、拍嗝。"
        },
        {
          "k": "依从",
          "v": "反流用药、复诊和夜间观察。"
        },
        {
          "k": "支持",
          "v": "远程指导/出院宣教。"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_NM2",
      "type": "NursingMeasure",
      "name": "术后与鼻饲护理",
      "summary": "术后重点气道、出血/水肿、鼻饲和吞咽训练；拔管/拔鼻饲前逐步试饮。",
      "attrs": [
        {
          "k": "气道",
          "v": "氧合、喉鸣、呼吸做功、出血。"
        },
        {
          "k": "鼻饲",
          "v": "固定、回抽残余奶、防误吸。"
        },
        {
          "k": "吞咽",
          "v": "先清水，再奶，无呛咳后拔管。"
        },
        {
          "k": "随访",
          "v": "1/3/6 个月复查喉镜和生长。"
        }
      ]
    },
    {
      "id": "LARYNGOMALACIA_TX2",
      "type": "Treatment",
      "name": "CPAP 与手术失败处理",
      "summary": "中重度梗阻或不适合手术可 CPAP；术后症状持续需评估声门上狭窄、多水平气道阻塞。",
      "attrs": [
        {
          "k": "CPAP",
          "v": "中重度 OSA/梗阻、暂不宜手术。"
        },
        {
          "k": "失败",
          "v": "喉鸣/呼吸困难持续，复查喉镜。"
        },
        {
          "k": "再手术",
          "v": "会厌抬举不良、喉入口阻塞、狭窄。"
        },
        {
          "k": "气管切开",
          "v": "多水平气道阻塞/严重合并症。"
        }
      ]
    },
    {
      "id": "D_VIRAL_PN",
      "type": "Disease",
      "name": "病毒性肺炎",
      "summary": "病毒是儿童肺炎的常见病原，年幼儿以 RSV、流感、腺病毒、鼻病毒等为主；以对症支持为主，单纯病毒性肺炎不常规使用抗菌药物。",
      "aliases": [
        "病毒肺炎",
        "viral pneumonia",
        "RSV 肺炎"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Viral pneumonia"
        },
        {
          "k": "定位",
          "v": "病毒病原 × 喘息/咳嗽 × 支持治疗"
        }
      ]
    },
    {
      "id": "VIRAL_PN_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "病毒侵犯肺实质/肺间质引起的肺炎，多见于婴幼儿，常有季节性、流行或聚集性发病。",
      "attrs": [
        {
          "k": "高发年龄",
          "v": "婴幼儿，尤其 ≤3 岁；RSV 多见于 ≤6 月龄。"
        },
        {
          "k": "季节",
          "v": "RSV 秋冬；流感冬春；腺病毒冬春/春夏。"
        },
        {
          "k": "典型画像",
          "v": "发热/低热、咳嗽、喘息、呼吸增快。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "病毒性肺炎多见于婴幼儿，有季节性，容易流行或聚集性发病。",
          "quote": "病毒性肺炎多见于婴幼儿,有一定的季节性,容易流行或聚集性发病",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_PATH",
      "type": "Pathogen",
      "name": "常见病毒",
      "summary": "RSV、流感病毒、腺病毒、副流感病毒、鼻病毒、偏肺病毒、博卡病毒和冠状病毒等均可引起。",
      "attrs": [
        {
          "k": "RSV",
          "v": "≤3 岁，尤其 ≤6 月龄；喘息为主。"
        },
        {
          "k": "腺病毒",
          "v": "6 月龄–5 岁；持续高热、喘息、中毒症状重。"
        },
        {
          "k": "流感",
          "v": "冬春；中高热、咳嗽，部分喘息。"
        },
        {
          "k": "混合感染",
          "v": "病毒-病毒、病毒-细菌/MP 共感染并不少见。"
        }
      ],
      "details": [
        {
          "k": "病原构成",
          "v": "年幼儿肺炎 50% 以上由病毒引起。",
          "quote": "年幼儿肺炎50%以上由病毒引起",
          "src": "REF-CAP2024"
        },
        {
          "k": "住院比例",
          "v": "住院肺炎患儿中病毒感染比例可达 46.9%–73%。",
          "quote": "在住院肺炎患儿中,病毒感染比例可达46.9%~73%",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "发热、咳嗽、喘息、呼吸增快；重症出现呼吸困难、发绀、拒食和意识改变。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "呼吸增快、三凹征、鼻翼扇动、呻吟。"
        },
        {
          "k": "缺氧",
          "v": "发绀、血氧下降、烦躁或嗜睡。"
        },
        {
          "k": "喂养",
          "v": "拒食、喂养困难、尿量减少。"
        },
        {
          "k": "重症",
          "v": "呼吸衰竭、中毒性脑病、ARDS。"
        }
      ],
      "details": [
        {
          "k": "RSV 画像",
          "v": "喘息为主，无发热或低热，可有呼吸困难。",
          "quote": "喘息为主,无发热或低热,可有呼吸困难",
          "src": "REF-CAP2024"
        },
        {
          "k": "腺病毒画像",
          "v": "起病急，持续高热、咳嗽、喘息，肺部细湿啰音和/或喘鸣音，重者呼吸困难。",
          "quote": "起病急,持续高热、咳嗽、喘息,肺部有细湿啰音和(或)喘鸣音,重者出现呼吸困难",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "血常规/CRP、病原学核酸或抗原、胸部影像；单份血清 IgM 不能单独诊断病毒感染。",
      "attrs": [
        {
          "k": "实验室",
          "v": "血常规、CRP、血气/电解质按病情。"
        },
        {
          "k": "病原",
          "v": "鼻咽拭子核酸/抗原；重症下呼吸道标本。"
        },
        {
          "k": "影像",
          "v": "胸片按指征；CT 不常规。"
        },
        {
          "k": "严重度",
          "v": "血氧、呼吸频率、三凹征、意识、脱水。"
        }
      ],
      "details": [
        {
          "k": "病原检测",
          "v": "NAAT 具有高敏感性和高特异性；单份血清 IgM 阳性不能诊断病毒感染。",
          "quote": "单份血清呼吸道病毒特异性IgM抗体阳性不能诊断病毒感染",
          "src": "REF-CAP2024"
        },
        {
          "k": "核酸",
          "v": "NAAT 具有高敏感性和高特异性。",
          "quote": "NAAT 具有高敏感性和高特异性",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_NA",
      "type": "NursingAssessment",
      "name": "呼吸与氧合评估",
      "summary": "所有肺炎患儿监测脉搏血氧饱和度；观察呼吸频率、三凹征、发绀、意识和喂养。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "平静 1 min 计呼吸频率；观察三凹征/呻吟。"
        },
        {
          "k": "氧合",
          "v": "SpO₂ 持续/间歇监测，低氧及时报告。"
        },
        {
          "k": "意识",
          "v": "烦躁、嗜睡、惊厥提示重症。"
        },
        {
          "k": "喂养",
          "v": "奶量、呛咳、尿量、脱水征。"
        }
      ],
      "details": [
        {
          "k": "氧合监测",
          "v": "推荐所有肺炎患儿监测脉搏血氧饱和度。",
          "quote": "推荐所有肺炎患儿监测脉搏血氧饱和度",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_NM",
      "type": "NursingMeasure",
      "name": "氧疗、雾化与支持护理",
      "summary": "按指征氧疗；喘息时按医嘱雾化支气管舒张剂；保证液体/营养，做好隔离与手卫生。",
      "attrs": [
        {
          "k": "氧疗",
          "v": "按医嘱给氧，监测 SpO₂ 和用氧安全。"
        },
        {
          "k": "雾化",
          "v": "雾化前后禁食，观察心率、震颤和疗效。"
        },
        {
          "k": "液体",
          "v": "能进食者口服；不能进食按医嘱补液。"
        },
        {
          "k": "隔离",
          "v": "呼吸道隔离、手卫生、通风。"
        }
      ],
      "details": [
        {
          "k": "雾化",
          "v": "喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵。",
          "quote": "喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_TX",
      "type": "Treatment",
      "name": "治疗与用药",
      "summary": "以对症支持为主；单纯病毒性肺炎无抗菌药物指征。流感可抗病毒，RSV 以支持治疗为主。",
      "attrs": [
        {
          "k": "支持",
          "v": "退热、补液、营养、鼻腔清理、氧疗。"
        },
        {
          "k": "流感",
          "v": "神经氨酸酶抑制剂/玛巴洛沙韦按指征。"
        },
        {
          "k": "抗菌",
          "v": "仅合并细菌/MP/衣原体感染时使用。"
        },
        {
          "k": "复查",
          "v": "48–72 h 无改善或加重需复评。"
        }
      ],
      "details": [
        {
          "k": "抗菌边界",
          "v": "单纯病毒性肺炎无使用抗菌药物指征。",
          "quote": "单纯病毒性肺炎无使用抗菌药物指征",
          "src": "REF-CAP2024"
        },
        {
          "k": "抗病毒",
          "v": "干扰素具有广谱抗病毒作用，可用于病毒性肺炎的治疗。",
          "quote": "干扰素具有广谱抗病毒作用,可用于病毒性肺炎的治疗",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "重症可出现呼吸衰竭、中毒性脑病、ARDS；腺病毒和流感重症风险更高。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "呼吸衰竭、ARDS、呼吸暂停。"
        },
        {
          "k": "神经",
          "v": "中毒性脑病、惊厥。"
        },
        {
          "k": "混合感染",
          "v": "细菌/MP 共感染可加重病情。"
        },
        {
          "k": "远期",
          "v": "重症腺病毒后闭塞性细支气管炎。"
        }
      ],
      "details": [
        {
          "k": "重症并发症",
          "v": "重症可出现呼吸衰竭、中毒性脑病等。",
          "quote": "重症可出现呼吸衰竭、中毒性脑病等",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "口罩、手卫生、通风、避免接触呼吸道感染者；按免疫规划接种流感、肺炎链球菌等疫苗。",
      "attrs": [
        {
          "k": "疫苗",
          "v": "流感、肺炎链球菌、Hib、新冠按现行免疫规划。"
        },
        {
          "k": "家庭",
          "v": "患者物品清洁消毒，家庭成员手卫生。"
        },
        {
          "k": "随访",
          "v": "重症出院后复评肺功能/影像。"
        },
        {
          "k": "复诊",
          "v": "持续发热、喘息、精神差需复诊。"
        }
      ],
      "details": [
        {
          "k": "一般预防",
          "v": "保持社交距离、正确佩戴口罩、手卫生、居室通风。",
          "quote": "保持社交距离,正确佩戴口罩,避免儿童在无有效防护的情况下与呼吸道感染者接触",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "VIRAL_PN_S2",
      "type": "SymptomSign",
      "name": "特殊人群与重症信号",
      "summary": "≤6 月龄、早产、先心/免疫缺陷患儿更易重症；呼吸暂停、拒食、发绀是危险信号。",
      "attrs": [
        {
          "k": "小婴儿",
          "v": "呼吸暂停、喂养困难、低体温。"
        },
        {
          "k": "基础病",
          "v": "先心、支气管肺发育不良、免疫缺陷。"
        },
        {
          "k": "呼吸",
          "v": "三凹征、呻吟、发绀、SpO₂ 下降。"
        },
        {
          "k": "全身",
          "v": "嗜睡、拒食、尿量减少。"
        }
      ]
    },
    {
      "id": "VIRAL_PN_EXAM2",
      "type": "Exam",
      "name": "影像与严重度评估",
      "summary": "胸片按指征，CT 不常规；血气、血氧和呼吸频率用于分层。",
      "attrs": [
        {
          "k": "影像",
          "v": "胸片看浸润/积液；CT 用于并发症。"
        },
        {
          "k": "血气",
          "v": "重症/呼吸窘迫时评估。"
        },
        {
          "k": "血氧",
          "v": "SpO₂ 持续监测。"
        },
        {
          "k": "随访",
          "v": "48–72 h 无改善复评。"
        }
      ]
    },
    {
      "id": "VIRAL_PN_NA2",
      "type": "NursingAssessment",
      "name": "家庭隔离与照护评估",
      "summary": "评估家庭能否隔离、观察呼吸和保证液体摄入，避免交叉感染。",
      "attrs": [
        {
          "k": "隔离",
          "v": "单独房间/通风、口罩、手卫生。"
        },
        {
          "k": "观察",
          "v": "呼吸、喂养、精神、尿量。"
        },
        {
          "k": "照护",
          "v": "能否按时复诊/识别重症。"
        },
        {
          "k": "暴露",
          "v": "家庭成员呼吸道症状。"
        }
      ]
    },
    {
      "id": "VIRAL_PN_NM2",
      "type": "NursingMeasure",
      "name": "家庭氧疗与复诊宣教",
      "summary": "低氧患儿按医嘱家庭氧疗；指导复诊信号和避免烟雾/感染。",
      "attrs": [
        {
          "k": "氧疗",
          "v": "流量、时段、设备清洁、血氧记录。"
        },
        {
          "k": "复诊",
          "v": "呼吸增快、发绀、拒食、精神差。"
        },
        {
          "k": "环境",
          "v": "无烟、通风、避免交叉感染。"
        },
        {
          "k": "营养",
          "v": "少量多次，保证液体。"
        }
      ]
    },
    {
      "id": "VIRAL_PN_TX2",
      "type": "Treatment",
      "name": "流感与重症支持",
      "summary": "流感肺炎尽早抗病毒；重症给予氧疗/呼吸支持，不因病毒诊断滥用抗菌药物。",
      "attrs": [
        {
          "k": "流感",
          "v": "神经氨酸酶抑制剂/玛巴洛沙韦按指征。"
        },
        {
          "k": "重症",
          "v": "氧疗、无创/有创通气、循环支持。"
        },
        {
          "k": "抗菌",
          "v": "仅合并细菌/MP 感染时。"
        },
        {
          "k": "随访",
          "v": "重症出院后复评肺功能/影像。"
        }
      ]
    },
    {
      "id": "D_LARYNGITIS",
      "type": "Disease",
      "name": "急性喉炎",
      "summary": "急性喉炎是儿童常见的上气道梗阻性疾病，多由病毒引起；典型表现为犬吠样咳嗽、声音嘶哑和吸气性喉鸣，重者出现呼吸困难。",
      "aliases": [
        "喉炎",
        "急性喉炎",
        "croup",
        "laryngitis",
        "犬吠样咳嗽"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Croup / Acute laryngitis"
        },
        {
          "k": "定位",
          "v": "犬吠样咳嗽 × 声嘶/喉鸣 × 激素与雾化"
        }
      ]
    },
    {
      "id": "LARYNGITIS_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "喉、气管、支气管黏膜肿胀导致上气道梗阻，典型表现为犬吠样咳嗽、声嘶和吸气性喉鸣。",
      "attrs": [
        {
          "k": "年龄",
          "v": "6 月龄–3 岁最常见。"
        },
        {
          "k": "部位",
          "v": "声门下区肿胀为主。"
        },
        {
          "k": "典型三联",
          "v": "犬吠样咳嗽、声嘶、吸气性喉鸣。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "喉炎是上气道梗阻的表现，由喉、气管和支气管肿胀引起，导致吸气性喉鸣和犬吠样咳嗽。",
          "quote": "Croup is a manifestation of upper airway obstruction resulting from swelling of the larynx, trachea, and bronchi, leading to inspiratory stridor and a barking cough.",
          "src": "REF-CROUP2018"
        },
        {
          "k": "高发年龄",
          "v": "6 月龄–3 岁常见，约占儿童 3%。",
          "quote": "Croup is a common respiratory illness affecting 3% of children six months to three years of age.",
          "src": "REF-CROUP2018"
        }
      ]
    },
    {
      "id": "LARYNGITIS_PATH",
      "type": "Pathogen",
      "name": "病原",
      "summary": "以病毒为主，副流感病毒最常见；也可由 RSV、流感、腺病毒等引起。",
      "attrs": [
        {
          "k": "副流感",
          "v": "最常见，秋季高发。"
        },
        {
          "k": "其他病毒",
          "v": "RSV、流感、腺病毒、鼻病毒。"
        },
        {
          "k": "细菌",
          "v": "细菌性气管炎/会厌炎需鉴别，病情更重。"
        }
      ],
      "details": [
        {
          "k": "病原",
          "v": "约 75% 的感染由副流感病毒引起。",
          "quote": "75% of infections are caused by parainfluenza virus.",
          "src": "REF-CROUP2014"
        }
      ]
    },
    {
      "id": "LARYNGITIS_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "犬吠样咳嗽、声嘶、吸气性喉鸣，常有低热；安静时喉鸣、三凹征、发绀提示重症。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "犬吠样/空空样，夜间加重。"
        },
        {
          "k": "声音",
          "v": "声嘶，哭闹后加重。"
        },
        {
          "k": "呼吸",
          "v": "吸气性喉鸣、三凹征、鼻翼扇动。"
        },
        {
          "k": "重症",
          "v": "安静时喉鸣、发绀、意识改变、呼吸衰竭。"
        }
      ],
      "details": [
        {
          "k": "典型表现",
          "v": "声门下结构炎症导致上气道梗阻，出现犬吠样咳嗽、声嘶和吸气性喉鸣。",
          "quote": "Inflammation of the subglottic structures results in obstruction of the upper airway, causing the characteristic barking cough, hoarseness, and inspiratory stridor.",
          "src": "REF-CROUP2026"
        }
      ]
    },
    {
      "id": "LARYNGITIS_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "以临床表现诊断；实验室和影像非常规，怀疑其他诊断时才做；评估气道梗阻严重度。",
      "attrs": [
        {
          "k": "诊断",
          "v": "病史+体检为主，不需常规化验。"
        },
        {
          "k": "严重度",
          "v": "安静时喉鸣、三凹征、发绀、意识、SpO₂。"
        },
        {
          "k": "鉴别",
          "v": "会厌炎、细菌性气管炎、异物、咽后脓肿。"
        },
        {
          "k": "影像",
          "v": "颈部侧位/正位按需；喉镜仅必要时。"
        }
      ],
      "details": [
        {
          "k": "检查边界",
          "v": "实验室检查很少需要；病毒培养/抗原对管理影响小，不常规推荐。",
          "quote": "Laboratory studies are seldom needed for diagnosis of croup. Viral cultures and rapid antigen testing have minimal impact on management and are not routinely recommended.",
          "src": "REF-CROUP2018"
        },
        {
          "k": "影像/喉镜",
          "v": "影像和喉镜保留给怀疑其他诊断的患儿。",
          "quote": "Radiography and laryngoscopy should be reserved for patients in whom alternative diagnoses are suspected.",
          "src": "REF-CROUP2018"
        }
      ]
    },
    {
      "id": "LARYNGITIS_NA",
      "type": "NursingAssessment",
      "name": "呼吸与气道评估",
      "summary": "保持安静，评估喉鸣、三凹征、发绀、呼吸频率、血氧和喂养；避免哭闹加重梗阻。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "呼吸频率、三凹征、鼻翼扇动、喉鸣。"
        },
        {
          "k": "氧合",
          "v": "SpO₂，发绀，烦躁/嗜睡。"
        },
        {
          "k": "喂养",
          "v": "能否喝水/进食，流涎提示其他诊断。"
        },
        {
          "k": "环境",
          "v": "减少哭闹、保持安静、家长陪伴。"
        }
      ],
      "details": [
        {
          "k": "重症信号",
          "v": "严重上气道梗阻可导致呼吸衰竭和心跳骤停。",
          "quote": "severe upper airway obstruction can, rarely, lead to respiratory failure and arrest.",
          "src": "REF-CROUP2014"
        }
      ]
    },
    {
      "id": "LARYNGITIS_NM",
      "type": "NursingMeasure",
      "name": "气道护理与雾化配合",
      "summary": "保持安静和舒适体位；按医嘱雾化肾上腺素/激素；氧疗；避免压舌板刺激和哭闹。",
      "attrs": [
        {
          "k": "体位",
          "v": "坐位/舒适体位，家长怀抱，避免平卧哭闹。"
        },
        {
          "k": "雾化",
          "v": "按医嘱雾化肾上腺素；观察心率、震颤。"
        },
        {
          "k": "氧疗",
          "v": "低氧时给氧，避免激惹。"
        },
        {
          "k": "禁忌",
          "v": "不强行压舌/窥喉，避免加重梗阻。"
        }
      ],
      "details": [
        {
          "k": "雾化",
          "v": "中重度喉炎加用雾化肾上腺素可改善症状、缩短住院。",
          "quote": "In patients with moderate to severe croup, the addition of nebulized epinephrine improves symptoms and reduces length of hospitalization.",
          "src": "REF-CROUP2018"
        }
      ]
    },
    {
      "id": "LARYNGITIS_TX",
      "type": "Treatment",
      "name": "激素与雾化治疗",
      "summary": "所有严重度均可单次地塞米松 0.6 mg/kg（最大 12 mg）；中重度加雾化肾上腺素。",
      "attrs": [
        {
          "k": "轻症",
          "v": "单次地塞米松，门诊观察。"
        },
        {
          "k": "中重度",
          "v": "地塞米松 + 雾化肾上腺素。"
        },
        {
          "k": "备选",
          "v": "泼尼松龙/布地奈德雾化按医嘱。"
        },
        {
          "k": "观察",
          "v": "雾化后 1–2 h 复评，警惕反弹。"
        }
      ],
      "details": [
        {
          "k": "激素",
          "v": "单次口服/肌注/静脉地塞米松可改善症状、减少复诊和住院。",
          "quote": "Randomized controlled trials have demonstrated that a single dose of oral, intramuscular, or intravenous dexamethasone improves symptoms and reduces return visits and length of hospitalization in children with croup of any severity.",
          "src": "REF-CROUP2018"
        },
        {
          "k": "剂量",
          "v": "标准单次口服地塞米松 0.6 mg/kg，最大 12 mg。",
          "quote": "A single oral dose of dexamethasone (0.6 mg/kg, maximum 12 mg) is standard.",
          "src": "REF-CROUP2026"
        },
        {
          "k": "激素证据",
          "v": "与安慰剂相比，激素在 2 小时后可降低喉炎评分。",
          "quote": "glucocorticoids may result in greater reductions in croup score after two hours",
          "src": "REF-CROUP-COCHRANE2023"
        }
      ]
    },
    {
      "id": "LARYNGITIS_C",
      "type": "Complication",
      "name": "并发症与鉴别",
      "summary": "重症可呼吸衰竭/骤停；需警惕会厌炎、细菌性气管炎、咽后脓肿和气道异物。",
      "attrs": [
        {
          "k": "气道",
          "v": "呼吸衰竭、骤停。"
        },
        {
          "k": "鉴别",
          "v": "会厌炎、细菌性气管炎、咽后/扁桃体脓肿。"
        },
        {
          "k": "异物",
          "v": "突发呛咳、单侧喘鸣需排除。"
        },
        {
          "k": "复发",
          "v": "反复喉炎需查解剖/基础病。"
        }
      ],
      "details": [
        {
          "k": "呼吸衰竭",
          "v": "严重上气道梗阻可导致呼吸衰竭和骤停。",
          "quote": "severe upper airway obstruction can, rarely, lead to respiratory failure and arrest.",
          "src": "REF-CROUP2014"
        }
      ]
    },
    {
      "id": "LARYNGITIS_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "手卫生、避免呼吸道感染接触；反复发作需评估气道解剖或基础病。",
      "attrs": [
        {
          "k": "感染",
          "v": "手卫生、通风、避免接触呼吸道感染者。"
        },
        {
          "k": "疫苗",
          "v": "流感等按免疫规划。"
        },
        {
          "k": "复发",
          "v": "反复发作查喉镜/气道影像/免疫。"
        },
        {
          "k": "宣教",
          "v": "识别安静时喉鸣、发绀、呼吸困难。"
        }
      ],
      "details": [
        {
          "k": "复发评估",
          "v": "反复喉炎应评估解剖异常或基础疾病。",
          "quote": "Recurrent episodes of croup should prompt evaluation for an underlying anatomic abnormality or medical condition.",
          "src": "REF-CROUP2026"
        }
      ]
    },
    {
      "id": "LARYNGITIS_S2",
      "type": "SymptomSign",
      "name": "重症与鉴别信号",
      "summary": "安静时喉鸣、三凹征、发绀、流涎/吞咽困难提示重症或会厌炎。",
      "attrs": [
        {
          "k": "安静喉鸣",
          "v": "提示重度梗阻。"
        },
        {
          "k": "流涎",
          "v": "吞咽困难/会厌炎。"
        },
        {
          "k": "中毒",
          "v": "高热、精神差、颈抵抗。"
        },
        {
          "k": "发绀",
          "v": "低氧/呼吸衰竭。"
        }
      ]
    },
    {
      "id": "LARYNGITIS_EXAM2",
      "type": "Exam",
      "name": "严重度与复发评估",
      "summary": "按安静时喉鸣/三凹征/发绀分层；反复发作查解剖/基础病。",
      "attrs": [
        {
          "k": "轻度",
          "v": "无安静喉鸣/三凹征。"
        },
        {
          "k": "中度",
          "v": "安静喉鸣/轻度三凹征。"
        },
        {
          "k": "重度",
          "v": "发绀/意识改变/衰竭。"
        },
        {
          "k": "复发",
          "v": "查喉镜/气道/免疫。"
        }
      ]
    },
    {
      "id": "LARYNGITIS_NA2",
      "type": "NursingAssessment",
      "name": "家庭与转运评估",
      "summary": "保持安静，评估家长安抚能力、转运距离和呼吸循环。",
      "attrs": [
        {
          "k": "安静",
          "v": "家长陪伴、避免哭闹。"
        },
        {
          "k": "转运",
          "v": "就近/有儿科急诊能力。"
        },
        {
          "k": "呼吸",
          "v": "喉鸣、三凹征、SpO₂。"
        },
        {
          "k": "喂养",
          "v": "能否进水/进食。"
        }
      ]
    },
    {
      "id": "LARYNGITIS_NM2",
      "type": "NursingMeasure",
      "name": "雾化后观察",
      "summary": "雾化肾上腺素后 1–2 h 复评，警惕症状反弹和心率增快。",
      "attrs": [
        {
          "k": "复评",
          "v": "1–2 h 喉鸣/三凹征。"
        },
        {
          "k": "反弹",
          "v": "雾化后症状再加重。"
        },
        {
          "k": "心率",
          "v": "心动过速/震颤。"
        },
        {
          "k": "留观",
          "v": "中重度留观/住院。"
        }
      ]
    },
    {
      "id": "LARYNGITIS_TX2",
      "type": "Treatment",
      "name": "重症与复发处理",
      "summary": "中重度雾化肾上腺素+激素；重症气道支持；反复查因。",
      "attrs": [
        {
          "k": "雾化",
          "v": "肾上腺素，按医嘱。"
        },
        {
          "k": "激素",
          "v": "地塞米松/泼尼松龙。"
        },
        {
          "k": "气道",
          "v": "氧疗、必要时插管。"
        },
        {
          "k": "复发",
          "v": "喉镜/气道评估。"
        }
      ]
    },
    {
      "id": "D_BACTERIAL_PN",
      "type": "Disease",
      "name": "细菌性肺炎",
      "summary": "肺炎链球菌、金黄色葡萄球菌、流感嗜血杆菌等是儿童细菌性肺炎的常见病原；感染中毒症状较重，按年龄、病情和耐药风险选择抗菌药物。",
      "aliases": [
        "细菌肺炎",
        "bacterial pneumonia",
        "肺炎链球菌肺炎"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Bacterial pneumonia"
        },
        {
          "k": "定位",
          "v": "细菌病原 × 高热/局灶体征 × 抗菌治疗"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "细菌感染引起的肺实质炎症，可伴胸腔积液、脓胸、坏死性肺炎等并发症。",
      "attrs": [
        {
          "k": "起病",
          "v": "多急骤，发热、咳嗽、呼吸增快。"
        },
        {
          "k": "体征",
          "v": "湿啰音、呼吸音减低、肺实变体征。"
        },
        {
          "k": "重症",
          "v": "中毒面容、循环差、意识改变。"
        }
      ],
      "details": [
        {
          "k": "临床画像",
          "v": "感染中毒症状重，多中高热，喘息少见；可有湿啰音和肺实变体征。",
          "quote": "细菌性肺炎感染中毒症状重,多中高热,喘息少见;可有湿啰音和肺实变体征及影像学改变",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_PATH",
      "type": "Pathogen",
      "name": "常见细菌",
      "summary": "肺炎链球菌是各年龄段最重要的细菌病原；金黄色葡萄球菌、流感嗜血杆菌、卡他莫拉菌等也常见。",
      "attrs": [
        {
          "k": "肺炎链球菌",
          "v": "各年龄；大叶性肺炎、脓胸/坏死性肺炎。"
        },
        {
          "k": "金葡菌",
          "v": "≤3 岁；高热、呼吸困难、皮疹、肺脓肿/脓气胸。"
        },
        {
          "k": "流感嗜血杆菌",
          "v": "≤3 岁；起病较缓，痉挛性咳嗽。"
        },
        {
          "k": "耐药",
          "v": "结合当地耐药谱和药敏调整。"
        }
      ],
      "details": [
        {
          "k": "首位病原",
          "v": "肺炎链球菌是新生儿期以后各年龄段儿童肺炎最重要的细菌病原。",
          "quote": "肺炎链球菌是新生儿期以后各个年龄段儿童肺炎最重要的细菌病原",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "高热、咳嗽、呼吸增快、胸壁凹陷、局灶湿啰音；重症出现中毒症状、发绀和意识改变。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "呼吸增快、三凹征、鼻翼扇动、呻吟。"
        },
        {
          "k": "全身",
          "v": "高热、精神差、拒食、脱水。"
        },
        {
          "k": "局部",
          "v": "胸痛、腹痛、患侧呼吸音减低。"
        },
        {
          "k": "重症",
          "v": "发绀、意识改变、休克。"
        }
      ],
      "details": [
        {
          "k": "年龄差异",
          "v": "≥5 岁可有畏寒、高热、呼吸增快、胸痛；<5 岁症状不典型，早期体征不明显。",
          "quote": "≥5 岁:畏寒、高热、呼吸增快、胸痛等;<5 岁:症状不典型,早期体征不明显,与呼吸困难不平行",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "血常规/CRP、血培养/病原学、胸部影像；CRP 明显升高支持细菌感染，但需结合临床。",
      "attrs": [
        {
          "k": "实验室",
          "v": "血常规、CRP、PCT、血培养按指征。"
        },
        {
          "k": "病原",
          "v": "痰/胸腔积液/血培养；重症下呼吸道标本。"
        },
        {
          "k": "影像",
          "v": "胸片；CT 用于并发症/鉴别。"
        },
        {
          "k": "严重度",
          "v": "血氧、呼吸频率、意识、脱水、循环。"
        }
      ],
      "details": [
        {
          "k": "炎症标志物",
          "v": "CRP ≥40 mg/L 有助于区分 5 岁以下儿童细菌性肺炎和 RSV 肺炎。",
          "quote": "C反应蛋白≥40 mg/L 有助于区分5岁以下儿童细菌性肺炎和RSV肺炎",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_NA",
      "type": "NursingAssessment",
      "name": "呼吸与循环评估",
      "summary": "监测血氧、呼吸频率、三凹征、意识、尿量和灌注；抗菌治疗 48–72 h 复评。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "呼吸频率、三凹征、呻吟、发绀。"
        },
        {
          "k": "循环",
          "v": "心率、毛细血管再充盈、尿量、血压。"
        },
        {
          "k": "意识",
          "v": "烦躁、嗜睡、惊厥。"
        },
        {
          "k": "疗效",
          "v": "48–72 h 体温、精神、呼吸、进食。"
        }
      ],
      "details": [
        {
          "k": "氧合监测",
          "v": "推荐所有肺炎患儿监测脉搏血氧饱和度。",
          "quote": "推荐所有肺炎患儿监测脉搏血氧饱和度",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_NM",
      "type": "NursingMeasure",
      "name": "氧疗、补液与用药护理",
      "summary": "按指征氧疗；不能进食者按医嘱补液；静脉抗菌药物按时、按浓度输注，观察不良反应。",
      "attrs": [
        {
          "k": "氧疗",
          "v": "按医嘱给氧，监测 SpO₂ 和用氧安全。"
        },
        {
          "k": "补液",
          "v": "记录出入量，监测电解质和尿量。"
        },
        {
          "k": "抗菌",
          "v": "按时给药，观察过敏、腹泻、静脉炎。"
        },
        {
          "k": "基础",
          "v": "退热、口腔护理、翻身拍背、营养。"
        }
      ],
      "details": [
        {
          "k": "液体疗法",
          "v": "轻症无须常规静脉补液；不能进食者按基础代谢需要量的 80% 补液。",
          "quote": "轻症肺炎患儿无须常规静脉补液。不能进食者需予液体疗法,总液量为基础代谢正常需要量的80%",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_TX",
      "type": "Treatment",
      "name": "抗菌治疗",
      "summary": "轻症口服，4 月龄–5 岁无基础病首选阿莫西林；重症静脉给药，按病原和药敏调整。",
      "attrs": [
        {
          "k": "门诊",
          "v": "口服阿莫西林/阿莫西林克拉维酸，48–72 h 复评。"
        },
        {
          "k": "住院",
          "v": "静脉 β-内酰胺类，覆盖 SP/HI/SA 等。"
        },
        {
          "k": "疗程",
          "v": "热退平稳、症状改善后 3–5 d，按病原调整。"
        },
        {
          "k": "禁忌",
          "v": "喹诺酮 <18 岁避免；四环素 <8 岁慎用。"
        }
      ],
      "details": [
        {
          "k": "轻症首选",
          "v": "4 月龄至 ≤5 岁首选阿莫西林。",
          "quote": "4 月龄至≤5 岁首选阿莫西林",
          "src": "REF-CAP2024"
        },
        {
          "k": "重症给药",
          "v": "重症肺炎多选择静脉途径给药。",
          "quote": "重症肺炎多选择静脉途径给药",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "胸腔积液/脓胸、脓气胸、肺脓肿、坏死性肺炎、肺不张、呼吸衰竭；远期支气管扩张。",
      "attrs": [
        {
          "k": "胸腔",
          "v": "积液/脓胸、脓气胸；超声评估。"
        },
        {
          "k": "肺",
          "v": "肺脓肿、坏死性肺炎、肺不张。"
        },
        {
          "k": "全身",
          "v": "脓毒症、休克、脑病。"
        },
        {
          "k": "远期",
          "v": "闭塞性细支气管炎、支气管扩张。"
        }
      ],
      "details": [
        {
          "k": "呼吸系统并发症",
          "v": "胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞及急性呼吸衰竭。",
          "quote": "胸腔积液或脓胸、脓气胸、肺脓肿、坏死性肺炎、塑形性支气管炎、肺不张、肺栓塞以及急性呼吸衰竭等",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "按免疫规划接种肺炎链球菌、Hib、流感等疫苗；一般预防同呼吸道感染；出院后复评并发症。",
      "attrs": [
        {
          "k": "疫苗",
          "v": "肺炎链球菌、Hib、流感、百日咳按免疫规划。"
        },
        {
          "k": "随访",
          "v": "出院后复评呼吸、影像和肺功能。"
        },
        {
          "k": "复诊",
          "v": "持续发热、呼吸困难、胸痛需复诊。"
        },
        {
          "k": "基础病",
          "v": "控制先心病、营养不良、免疫缺陷。"
        }
      ],
      "details": [
        {
          "k": "一般预防",
          "v": "保持社交距离、正确佩戴口罩、手卫生、居室通风。",
          "quote": "保持社交距离,正确佩戴口罩,避免儿童在无有效防护的情况下与呼吸道感染者接触",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_S2",
      "type": "SymptomSign",
      "name": "婴幼儿不典型表现",
      "summary": "<5 岁可无高热/局灶体征，表现为精神差、拒食、腹痛或呼吸增快。",
      "attrs": [
        {
          "k": "不典型",
          "v": "低热/无热、腹胀、腹痛。"
        },
        {
          "k": "精神",
          "v": "嗜睡、烦躁、反应差。"
        },
        {
          "k": "呼吸",
          "v": "呼吸增快、呻吟、三凹征。"
        },
        {
          "k": "预警",
          "v": "发绀、休克、意识改变。"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_EXAM2",
      "type": "Exam",
      "name": "病原与并发症评估",
      "summary": "血培养、胸腔积液/脓液培养和超声/CT 用于重症或并发症。",
      "attrs": [
        {
          "k": "病原",
          "v": "血培养、痰/BAL、胸腔积液。"
        },
        {
          "k": "影像",
          "v": "胸片；超声看积液；CT 看脓肿/坏死。"
        },
        {
          "k": "实验室",
          "v": "CRP/PCT、血气、电解质。"
        },
        {
          "k": "并发症",
          "v": "脓胸、肺脓肿、坏死性肺炎。"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_NA2",
      "type": "NursingAssessment",
      "name": "家庭与依从性评估",
      "summary": "评估服药、复诊、基础病和家庭观察能力，避免疗程不足。",
      "attrs": [
        {
          "k": "服药",
          "v": "能否按时按量完成疗程。"
        },
        {
          "k": "复诊",
          "v": "48–72 h 复评安排。"
        },
        {
          "k": "基础病",
          "v": "先心、营养不良、免疫缺陷。"
        },
        {
          "k": "观察",
          "v": "发热、呼吸、精神、进食。"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_NM2",
      "type": "NursingMeasure",
      "name": "出院宣教与复诊",
      "summary": "出院前确认疗程、复诊时间和并发症警示；指导疫苗和营养。",
      "attrs": [
        {
          "k": "疗程",
          "v": "不自行停药，按医嘱完成。"
        },
        {
          "k": "复诊",
          "v": "持续发热/呼吸困难/胸痛。"
        },
        {
          "k": "疫苗",
          "v": "肺炎链球菌、Hib、流感。"
        },
        {
          "k": "营养",
          "v": "恢复期蛋白/能量。"
        }
      ]
    },
    {
      "id": "BACTERIAL_PN_TX2",
      "type": "Treatment",
      "name": "耐药与重症升级",
      "summary": "重症/耐药风险按当地指南升级，覆盖 SP/SA/革兰阴性菌，必要时联合。",
      "attrs": [
        {
          "k": "重症",
          "v": "静脉 β-内酰胺类，按药敏调整。"
        },
        {
          "k": "SA",
          "v": "苯唑西林/氯唑西林；MRSA 用万古/利奈唑胺。"
        },
        {
          "k": "耐药",
          "v": "结合药敏和当地耐药谱。"
        },
        {
          "k": "疗程",
          "v": "并发症/脓胸需更长疗程。"
        }
      ]
    },
    {
      "id": "D_ATYPICAL_PN",
      "type": "Disease",
      "name": "支原体/衣原体肺炎",
      "summary": "肺炎支原体和肺炎衣原体是学龄儿童肺炎的重要病原；咳嗽常较突出，肺部体征与影像可不完全平行。",
      "aliases": [
        "支原体肺炎",
        "衣原体肺炎",
        "mycoplasma pneumonia",
        "MP 肺炎"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Mycoplasma/Chlamydia pneumonia"
        },
        {
          "k": "定位",
          "v": "学龄期 × 干咳突出 × 大环内酯类"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "由肺炎支原体或肺炎衣原体引起的非典型肺炎；MP 肺炎症状相对显著，而肺部体征不明显。",
      "attrs": [
        {
          "k": "年龄",
          "v": "MP/CP 多见于 >5 岁；沙眼衣原体多见于 ≤1 岁。"
        },
        {
          "k": "起病",
          "v": "可急可缓，发热、咳嗽突出。"
        },
        {
          "k": "体征",
          "v": "肺部体征可不明显，与影像不平行。"
        }
      ],
      "details": [
        {
          "k": "临床特点",
          "v": "MP 肺炎症状相对显著，而肺部体征不明显。",
          "quote": "非典型病原肺炎中MP肺炎症状相对显著,而肺部体征不明显",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_PATH",
      "type": "Pathogen",
      "name": "病原与耐药",
      "summary": "肺炎支原体是我国主要肺炎病原之一，对大环内酯类耐药率高；肺炎衣原体多见于 5 岁以上。",
      "attrs": [
        {
          "k": "MP",
          "v": "学龄期；阵发性干咳、发热、头痛。"
        },
        {
          "k": "CP",
          "v": ">5 岁；类似百日咳样咳嗽。"
        },
        {
          "k": "沙眼衣原体",
          "v": "≤1 岁，3 月龄以下多见；无热或低热。"
        },
        {
          "k": "耐药",
          "v": "大环内酯耐药需结合病情/药敏调整。"
        }
      ],
      "details": [
        {
          "k": "MP 地位",
          "v": "MP 是我国主要肺炎病原之一，检出率 8%–60%，对大环内酯类耐药率高。",
          "quote": "MP 是我国主要的肺炎病原之一,检出率8%~60%,对大环内酯类抗菌药物耐药率高",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "发热、阵发性干咳、咽痛、头痛；肺部体征可不明显，重症出现呼吸困难和低氧。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "阵发性干咳，夜间/晨起明显，可持续数周。"
        },
        {
          "k": "发热",
          "v": "中高热或低热，部分无热。"
        },
        {
          "k": "肺外",
          "v": "皮疹、头痛、心肌损伤、脑炎等。"
        },
        {
          "k": "重症",
          "v": "呼吸困难、低氧、胸腔积液、坏死性肺炎。"
        }
      ],
      "details": [
        {
          "k": "典型表现",
          "v": "发热、咳嗽，可有喘息，肺部可出现干湿啰音。",
          "quote": "发热、咳嗽,可有喘息,肺部可出现干湿啰音",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "病原学核酸/抗体、血常规、胸部影像；颗粒凝集抗体 ≥1:160 提示近期或现症感染。",
      "attrs": [
        {
          "k": "实验室",
          "v": "血常规、CRP；重症血气/电解质。"
        },
        {
          "k": "病原",
          "v": "咽拭子/痰核酸；抗体需结合病程。"
        },
        {
          "k": "影像",
          "v": "胸片/CT：斑片影、实变、胸腔积液。"
        },
        {
          "k": "严重度",
          "v": "血氧、呼吸频率、肺外表现。"
        }
      ],
      "details": [
        {
          "k": "血清抗体",
          "v": "颗粒凝集法抗体滴度 ≥1:160 提示近期或现症感染。",
          "quote": "血清抗体检查颗粒凝集法抗体滴度≥1∶160 提示近期或现症感染",
          "src": "REF-CAP2024"
        },
        {
          "k": "核酸",
          "v": "有条件的医院使用 NAAT，需结合临床表现综合判断。",
          "quote": "有条件的医院使用NAAT",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_NA",
      "type": "NursingAssessment",
      "name": "呼吸与用药评估",
      "summary": "监测血氧、呼吸频率、咳嗽程度和肺外症状；观察大环内酯/替代药物的胃肠道和心脏不良反应。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "呼吸频率、三凹征、低氧。"
        },
        {
          "k": "咳嗽",
          "v": "频率、夜间影响、痰液。"
        },
        {
          "k": "肺外",
          "v": "皮疹、关节痛、心悸、头痛、意识。"
        },
        {
          "k": "用药",
          "v": "胃肠道反应、QT 间期风险、肝功能。"
        }
      ],
      "details": [
        {
          "k": "氧合",
          "v": "推荐所有肺炎患儿监测脉搏血氧饱和度。",
          "quote": "推荐所有肺炎患儿监测脉搏血氧饱和度",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_NM",
      "type": "NursingMeasure",
      "name": "支持护理与用药配合",
      "summary": "氧疗、补液、退热、雾化按需；大环内酯按时给药，观察胃肠道反应和疗效。",
      "attrs": [
        {
          "k": "氧疗",
          "v": "按医嘱给氧，监测 SpO₂。"
        },
        {
          "k": "补液",
          "v": "能进食者口服；不能进食按医嘱补液。"
        },
        {
          "k": "用药",
          "v": "大环内酯按时按量，观察呕吐/腹痛。"
        },
        {
          "k": "隔离",
          "v": "呼吸道隔离、手卫生、通风。"
        }
      ],
      "details": [
        {
          "k": "雾化",
          "v": "喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵。",
          "quote": "喘息时推荐雾化吸入沙丁胺醇或特布他林联合异丙托溴铵",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_TX",
      "type": "Treatment",
      "name": "治疗与用药",
      "summary": "5 岁以上首选大环内酯类口服；重症或合并 CP 可联合头孢曲松/头孢噻肟；阿奇霉素序贯一般不超过 10 d。",
      "attrs": [
        {
          "k": "门诊",
          "v": "口服大环内酯，按体重给药。"
        },
        {
          "k": "住院",
          "v": "静脉大环内酯/联合 β-内酰胺类。"
        },
        {
          "k": "耐药",
          "v": "评估耐药风险，必要时按指南调整。"
        },
        {
          "k": "对症",
          "v": "退热、补液、氧疗、雾化。"
        }
      ],
      "details": [
        {
          "k": "首选",
          "v": "5 岁以上首选大环内酯类口服。",
          "quote": "5 岁以上首选大环内酯类口服",
          "src": "REF-CAP2024"
        },
        {
          "k": "联合",
          "v": "考虑合并 MP 或 CP 肺炎，可联合大环内酯类 + 头孢曲松或头孢噻肟。",
          "quote": "考虑合并有 MP 或CP 肺炎,可联合使用大环内酯类+头孢曲松或头孢噻肟",
          "src": "REF-CAP2024"
        },
        {
          "k": "疗程",
          "v": "阿奇霉素序贯治疗疗程一般不超过 10 d。",
          "quote": "阿奇霉素序贯治疗疗程一般不超过 10 d",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "胸腔积液、肺不张、坏死性肺炎、肺栓塞；肺外可有皮疹、心肌损伤、脑炎等。",
      "attrs": [
        {
          "k": "胸腔",
          "v": "积液、脓胸。"
        },
        {
          "k": "肺",
          "v": "肺不张、坏死性肺炎、塑形性支气管炎。"
        },
        {
          "k": "肺外",
          "v": "皮疹、Stevens-Johnson、心肌损伤、脑炎。"
        },
        {
          "k": "远期",
          "v": "闭塞性细支气管炎、支气管扩张。"
        }
      ],
      "details": [
        {
          "k": "呼吸系统",
          "v": "胸腔积液、肺不张、坏死性肺炎、肺栓塞等。",
          "quote": "胸腔积液、肺不张、坏死性肺炎、肺栓塞等",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "无特异性疫苗；一般呼吸道预防、手卫生、通风；咳嗽持续或复发需复评。",
      "attrs": [
        {
          "k": "家庭",
          "v": "患者物品清洁，家庭成员手卫生。"
        },
        {
          "k": "复诊",
          "v": "持续发热、咳嗽>4 周、呼吸困难复诊。"
        },
        {
          "k": "随访",
          "v": "重症复评影像/肺功能。"
        },
        {
          "k": "疫苗",
          "v": "无 MP/CP 特异性疫苗。"
        }
      ],
      "details": [
        {
          "k": "一般预防",
          "v": "保持社交距离、正确佩戴口罩、手卫生、居室通风。",
          "quote": "保持社交距离,正确佩戴口罩,避免儿童在无有效防护的情况下与呼吸道感染者接触",
          "src": "REF-CAP2024"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_S2",
      "type": "SymptomSign",
      "name": "肺外表现",
      "summary": "MP 感染可出现皮疹、心肌损伤、脑炎、溶血等肺外表现。",
      "attrs": [
        {
          "k": "皮肤",
          "v": "斑丘疹、Stevens-Johnson。"
        },
        {
          "k": "心脏",
          "v": "心肌损伤、心律失常。"
        },
        {
          "k": "神经",
          "v": "头痛、脑炎、脑病。"
        },
        {
          "k": "血液",
          "v": "溶血、血小板减少。"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_EXAM2",
      "type": "Exam",
      "name": "耐药与重症评估",
      "summary": "重症/耐药风险查核酸、耐药基因、影像和肺功能随访。",
      "attrs": [
        {
          "k": "核酸",
          "v": "咽拭子/痰 MP-DNA。"
        },
        {
          "k": "耐药",
          "v": "大环内酯耐药基因/药敏。"
        },
        {
          "k": "影像",
          "v": "实变、胸腔积液、坏死。"
        },
        {
          "k": "随访",
          "v": "肺功能/影像。"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_NA2",
      "type": "NursingAssessment",
      "name": "家庭用药与随访",
      "summary": "评估大环内酯疗程、胃肠道反应、复诊和肺外症状。",
      "attrs": [
        {
          "k": "用药",
          "v": "剂量/疗程/漏服。"
        },
        {
          "k": "胃肠",
          "v": "恶心、腹痛、呕吐。"
        },
        {
          "k": "肺外",
          "v": "皮疹、心悸、头痛。"
        },
        {
          "k": "复诊",
          "v": "咳嗽持续/发热复诊。"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_NM2",
      "type": "NursingMeasure",
      "name": "用药宣教与观察",
      "summary": "大环内酯按时给药，观察胃肠道和 QT 风险；不自行停药。",
      "attrs": [
        {
          "k": "服药",
          "v": "按体重、按疗程。"
        },
        {
          "k": "观察",
          "v": "呕吐、腹泻、心悸。"
        },
        {
          "k": "饮食",
          "v": "按医嘱空腹/随餐。"
        },
        {
          "k": "复诊",
          "v": "症状无改善/加重。"
        }
      ]
    },
    {
      "id": "ATYPICAL_PN_TX2",
      "type": "Treatment",
      "name": "耐药与重症处理",
      "summary": "耐药/重症由专科评估替代或联合方案；不常规使用喹诺酮/四环素。",
      "attrs": [
        {
          "k": "耐药",
          "v": "结合耐药基因/药敏，专科调整。"
        },
        {
          "k": "重症",
          "v": "静脉治疗、氧疗、并发症处理。"
        },
        {
          "k": "联合",
          "v": "合并细菌感染时联合 β-内酰胺类。"
        },
        {
          "k": "随访",
          "v": "肺功能/影像复查。"
        }
      ]
    },
    {
      "id": "D_FUNGAL_PN",
      "type": "Disease",
      "name": "真菌性肺炎",
      "summary": "真菌性肺炎多见于免疫功能受损、长期广谱抗菌药物或留置导管患儿；以侵袭性肺曲霉病为代表，诊断需结合宿主因素、影像和真菌学证据。",
      "aliases": [
        "肺曲霉病",
        "侵袭性肺曲霉病",
        "fungal pneumonia",
        "aspergillosis"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Fungal pneumonia"
        },
        {
          "k": "定位",
          "v": "免疫受损 × 持续发热 × 影像结节/空洞"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "条件致病真菌引起的肺部感染，常见于免疫抑制宿主；侵袭性肺曲霉病是儿童最重要的类型之一。",
      "attrs": [
        {
          "k": "宿主",
          "v": "血液肿瘤、移植、长期中性粒细胞减少、免疫缺陷。"
        },
        {
          "k": "病原",
          "v": "曲霉最常见；其他真菌按宿主和地区。"
        },
        {
          "k": "起病",
          "v": "可隐匿，持续发热、咳嗽、呼吸困难。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "侵袭性肺曲霉病是免疫受损儿童的重症感染。",
          "quote": "Invasive pulmonary aspergillosis (IPA) is a severe condition in immunocompromised children",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_PATH",
      "type": "Pathogen",
      "name": "病原与高危宿主",
      "summary": "曲霉广泛存在于环境，免疫受损时侵入肺部；血液肿瘤、器官移植和其他免疫缺陷是主要危险因素。",
      "attrs": [
        {
          "k": "曲霉",
          "v": "环境霉菌，吸入孢子后侵袭肺部。"
        },
        {
          "k": "其他",
          "v": "念珠菌、隐球菌、毛霉等按宿主/地区。"
        },
        {
          "k": "高危",
          "v": "中性粒细胞减少、HSCT、实体器官移植、长期激素。"
        },
        {
          "k": "环境",
          "v": "装修、园艺、霉变环境暴露。"
        }
      ],
      "details": [
        {
          "k": "高危宿主",
          "v": "血液肿瘤、既往器官移植和其他原发/获得性免疫缺陷是儿童 IPA 的危险因素。",
          "quote": "Haematological malignancies, previous organ transplant and other primary or acquired immunodeficiency were identified as risk factors for IPA in children.",
          "src": "REF-FUNGAL2023"
        },
        {
          "k": "病原",
          "v": "曲霉是 ubiquitous、生长缓慢的霉菌，常定植于呼吸道。",
          "quote": "Aspergillus spp. is a ubiquitous, slow-growing mold that commonly colonises the respiratory tract.",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "持续发热、咳嗽、咳痰、呼吸困难、胸痛、咯血；高危患儿发热对抗生素无反应需警惕。",
      "attrs": [
        {
          "k": "发热",
          "v": "持续发热，广谱抗生素无效。"
        },
        {
          "k": "呼吸",
          "v": "咳嗽、咳痰、呼吸困难、低氧。"
        },
        {
          "k": "胸膜",
          "v": "胸痛、胸腔积液。"
        },
        {
          "k": "咯血",
          "v": "提示血管侵犯，需紧急评估。"
        }
      ],
      "details": [
        {
          "k": "典型线索",
          "v": "高危儿童发热对抗生素无反应，或咳嗽伴咳痰、呼吸困难。",
          "quote": "fever unresponsive to antibiotic therapy, or cough with sputum and dyspnoea in high-risk children",
          "src": "REF-FUNGAL2023"
        },
        {
          "k": "胸膜/咯血",
          "v": "胸膜受累可出现胸痛，咯血可伴发于 IPA。",
          "quote": "Chest pain with pleural involvement (due to small pulmonary infarcts) and haemoptysis may be associated with the clinical picture of IPA.",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "胸部 CT、半乳甘露聚糖（GM）、真菌培养/病理；GM 连续检测在 BAL 中价值较高，β-D-葡聚糖儿童 cutoff 不清。",
      "attrs": [
        {
          "k": "影像",
          "v": "胸部 CT：结节、晕征、空气新月征、空洞。"
        },
        {
          "k": "真菌学",
          "v": "GM（血清/BAL）、培养、病理。"
        },
        {
          "k": "PCR",
          "v": "目前不推荐常规使用。"
        },
        {
          "k": "鉴别",
          "v": "细菌/病毒肺炎、结核、肿瘤、肺脓肿。"
        }
      ],
      "details": [
        {
          "k": "影像",
          "v": "CT 可见致密、边界清楚的病灶，伴或不伴晕征、空气新月征或空洞。",
          "quote": "dense, well-circumscribed lesions with or without halo sign, air crescent sign, or cavity",
          "src": "REF-FUNGAL2023"
        },
        {
          "k": "GM",
          "v": "连续 GM 检测敏感性/特异性较好，尤其 BAL 标本。",
          "quote": "Consecutive galactomannan assays have good sensitivity and specificity, especially when performed on broncho-alveolar lavage.",
          "src": "REF-FUNGAL2023"
        },
        {
          "k": "β-D-葡聚糖",
          "v": "儿童 cutoff 不明确，不推荐作为常规诊断。",
          "quote": "β-D-glucan should not be used since cut-off in children is unclear.",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_NA",
      "type": "NursingAssessment",
      "name": "高危识别与病情观察",
      "summary": "识别长期中性粒细胞减少、移植、激素/免疫抑制治疗患儿；监测体温、呼吸、血氧、咯血和意识。",
      "attrs": [
        {
          "k": "宿主",
          "v": "中性粒细胞计数/持续时间、移植、激素剂量。"
        },
        {
          "k": "感染",
          "v": "体温曲线、抗生素反应、口腔/皮肤真菌灶。"
        },
        {
          "k": "呼吸",
          "v": "呼吸频率、SpO₂、胸痛、咯血。"
        },
        {
          "k": "环境",
          "v": "避免霉变/装修/园艺暴露。"
        }
      ],
      "details": [
        {
          "k": "警惕性",
          "v": "对具有多个危险因素的患者保持高度警惕是关键。",
          "quote": "Maintaining a high index of suspicion in patients with multiple risk factors is essential.",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_NM",
      "type": "NursingMeasure",
      "name": "保护性护理与用药观察",
      "summary": "保护性隔离/环境控制；抗真菌药按时输注，监测肝肾功能、视觉/神经和电解质；咯血时保持气道。",
      "attrs": [
        {
          "k": "环境",
          "v": "避免霉变、装修、园艺；必要时保护性隔离。"
        },
        {
          "k": "用药",
          "v": "伏立康唑/两性霉素 B 按时输注，监测不良反应。"
        },
        {
          "k": "监测",
          "v": "肝肾功能、电解质、视觉、神经系统。"
        },
        {
          "k": "咯血",
          "v": "患侧卧位、保持气道、备血/介入。"
        }
      ],
      "details": [
        {
          "k": "早期治疗",
          "v": "及时治疗对改善预后至关重要，尤其免疫受损儿童。",
          "quote": "prompt therapy is crucial for a better outcome, especially in the immune-compromised child.",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_TX",
      "type": "Treatment",
      "name": "抗真菌治疗",
      "summary": ">2 岁首选伏立康唑；年幼或不耐受者用脂质体两性霉素 B；疗程个体化，需监测血药浓度。",
      "attrs": [
        {
          "k": "一线",
          "v": "伏立康唑（>2 岁），监测血药浓度。"
        },
        {
          "k": "替代",
          "v": "脂质体两性霉素 B（年幼/不耐受）。"
        },
        {
          "k": "难治",
          "v": "换类、联合或临床试验药物。"
        },
        {
          "k": "支持",
          "v": "控制基础病、减少免疫抑制、营养。"
        }
      ],
      "details": [
        {
          "k": "首选",
          "v": ">2 岁儿童 IPA 首选伏立康唑。",
          "quote": "Voriconazole is the recommended first-line agent for IPA in children older than 2 years of age.",
          "src": "REF-FUNGAL2023"
        },
        {
          "k": "替代",
          "v": "年幼或不耐受伏立康唑者首选脂质体两性霉素 B。",
          "quote": "Liposomal amphotericin B is preferred in younger patients or cases of intolerance to voriconazole.",
          "src": "REF-FUNGAL2023"
        },
        {
          "k": "疗程",
          "v": "最佳疗程尚未确定。",
          "quote": "The optimal duration of therapy has yet to be determined.",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "中枢神经系统播散可达 30%；重症可呼吸衰竭、咯血、脓毒症和高病死率。",
      "attrs": [
        {
          "k": "CNS",
          "v": "惊厥、意识改变、脑梗死/出血。"
        },
        {
          "k": "肺",
          "v": "呼吸衰竭、咯血、气胸。"
        },
        {
          "k": "全身",
          "v": "脓毒症、多器官衰竭。"
        },
        {
          "k": "死亡",
          "v": "高危宿主病死率高。"
        }
      ],
      "details": [
        {
          "k": "播散",
          "v": "中枢神经系统播散据报道可达 30%。",
          "quote": "dissemination to the central nervous system is reported in up to 30% of cases.",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "高危患者环境/药物预防；控制基础病、减少不必要广谱抗菌药物和免疫抑制；出院后继续随访。",
      "attrs": [
        {
          "k": "环境",
          "v": "避免霉变、装修、园艺、鸟粪等暴露。"
        },
        {
          "k": "药物",
          "v": "高危患者按医嘱泊沙康唑/伏立康唑/伊曲康唑预防。"
        },
        {
          "k": "基础病",
          "v": "控制血液肿瘤、移植、免疫缺陷。"
        },
        {
          "k": "随访",
          "v": "影像和真菌学随访，警惕复发。"
        }
      ],
      "details": [
        {
          "k": "预防",
          "v": "有危险因素的患者环境与药物预防至关重要。",
          "quote": "Environmental and medical prophylaxis is essential in patients with risk factors",
          "src": "REF-FUNGAL2023"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_S2",
      "type": "SymptomSign",
      "name": "咯血与播散信号",
      "summary": "咯血、胸痛提示血管侵犯；意识改变/抽搐提示 CNS 播散。",
      "attrs": [
        {
          "k": "咯血",
          "v": "量、颜色、是否持续。"
        },
        {
          "k": "胸膜",
          "v": "胸痛、胸腔积液。"
        },
        {
          "k": "CNS",
          "v": "头痛、抽搐、意识改变。"
        },
        {
          "k": "全身",
          "v": "持续发热、低氧、循环。"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_EXAM2",
      "type": "Exam",
      "name": "真菌学随访",
      "summary": "GM、真菌培养/病理和 CT 需重复评估；PCR 不常规。",
      "attrs": [
        {
          "k": "GM",
          "v": "血清/BAL 连续检测。"
        },
        {
          "k": "培养",
          "v": "痰/BAL/组织。"
        },
        {
          "k": "CT",
          "v": "结节、晕征、新月征、空洞。"
        },
        {
          "k": "随访",
          "v": "治疗中影像/标志物复查。"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_NA2",
      "type": "NursingAssessment",
      "name": "环境与保护性护理",
      "summary": "评估霉变/装修/园艺暴露，必要时保护性隔离和口罩。",
      "attrs": [
        {
          "k": "环境",
          "v": "霉变、装修、园艺、鸟粪。"
        },
        {
          "k": "隔离",
          "v": "保护性隔离/正压房按医嘱。"
        },
        {
          "k": "口罩",
          "v": "外出/医院环境。"
        },
        {
          "k": "基础病",
          "v": "中性粒细胞/免疫抑制。"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_NM2",
      "type": "NursingMeasure",
      "name": "抗真菌药护理",
      "summary": "伏立康唑/两性霉素 B 按时输注，监测肝肾、电解质、视觉和神经症状。",
      "attrs": [
        {
          "k": "输注",
          "v": "按浓度/时间，避光/冲管按医嘱。"
        },
        {
          "k": "监测",
          "v": "肝肾功能、电解质、视力。"
        },
        {
          "k": "不良反应",
          "v": "皮疹、视觉异常、肾损伤。"
        },
        {
          "k": "宣教",
          "v": "不自行停药，按时复查。"
        }
      ]
    },
    {
      "id": "FUNGAL_PN_TX2",
      "type": "Treatment",
      "name": "难治与补救方案",
      "summary": "难治/不耐受时换类、联合或手术；疗程个体化。",
      "attrs": [
        {
          "k": "一线",
          "v": "伏立康唑（>2 岁）。"
        },
        {
          "k": "替代",
          "v": "脂质体两性霉素 B。"
        },
        {
          "k": "难治",
          "v": "换类/联合/临床试验。"
        },
        {
          "k": "手术",
          "v": "局限病灶/大咯血按需。"
        }
      ]
    },
    {
      "id": "D_TB",
      "type": "Disease",
      "name": "肺结核",
      "summary": "儿童肺结核常有结核接触史，表现为慢性咳嗽、发热、盗汗、体重不增；诊断结合免疫学、病原学和影像。",
      "aliases": [
        "结核",
        "儿童结核",
        "pulmonary TB",
        "tuberculosis"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Pulmonary tuberculosis"
        },
        {
          "k": "定位",
          "v": "结核接触史 × 慢性咳嗽/盗汗 × 抗结核治疗"
        }
      ]
    },
    {
      "id": "TB_DEF",
      "type": "Definition",
      "name": "定义与传播",
      "summary": "结核分枝杆菌引起的慢性感染，最常累及肺部；通过咳嗽、打喷嚏或吐痰产生的飞沫传播。",
      "attrs": [
        {
          "k": "病原",
          "v": "结核分枝杆菌。"
        },
        {
          "k": "传播",
          "v": "空气飞沫；家庭/密切接触。"
        },
        {
          "k": "儿童",
          "v": "感染后进展为病态的风险高于成人。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "结核是由细菌引起的传染病，最常影响肺部。",
          "quote": "TB is an infectious disease caused by bacteria that most often affects the lungs.",
          "src": "REF-TB-WHO2026"
        },
        {
          "k": "传播",
          "v": "通过患者咳嗽、打喷嚏或吐痰产生的飞沫传播。",
          "quote": "It spreads through the air when people with TB cough, sneeze or spit.",
          "src": "REF-TB-WHO2026"
        }
      ]
    },
    {
      "id": "TB_PATH",
      "type": "Pathogen",
      "name": "病原与易感人群",
      "summary": "结核分枝杆菌；婴幼儿和儿童感染后更易发展为结核病，HIV、营养不良、免疫抑制是危险因素。",
      "attrs": [
        {
          "k": "病原",
          "v": "结核分枝杆菌。"
        },
        {
          "k": "高危",
          "v": "家庭接触、HIV、营养不良、免疫抑制。"
        },
        {
          "k": "肺外",
          "v": "淋巴结、胸膜、脑膜、骨、播散性。"
        },
        {
          "k": "传染性",
          "v": "儿童常传染性较低，但需查成人传染源。"
        }
      ],
      "details": [
        {
          "k": "儿童风险",
          "v": "婴幼儿和儿童感染后更容易发展为结核病。",
          "quote": "Babies and children are at higher risk of developing the disease if they are infected.",
          "src": "REF-TB-WHO2026"
        }
      ]
    },
    {
      "id": "TB_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "慢性咳嗽、低热、盗汗、乏力、体重下降；婴幼儿可表现不典型，甚至无症状。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "咳嗽 >2 周、咯血、胸痛、呼吸困难。"
        },
        {
          "k": "全身",
          "v": "低热、盗汗、乏力、体重不增。"
        },
        {
          "k": "婴幼儿",
          "v": "喂养困难、生长迟缓、不明原因发热。"
        },
        {
          "k": "重症",
          "v": "脑膜刺激征、呼吸困难、播散性。"
        }
      ],
      "details": [
        {
          "k": "常见症状",
          "v": "持续咳嗽（可咯血）、胸痛、乏力、体重下降、发热、盗汗。",
          "quote": "Common symptoms of TB are: prolonged cough (sometimes with blood) chest pain weakness fatigue weight loss fever night sweats.",
          "src": "REF-TB-WHO2026"
        }
      ]
    },
    {
      "id": "TB_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "快速分子检测是首选初筛；Xpert Ultra 可用于疑似儿童结核及粪便标本；IGRA/TST 用于感染判断。",
      "attrs": [
        {
          "k": "病原",
          "v": "痰/胃液/粪便 Xpert Ultra、培养。"
        },
        {
          "k": "免疫",
          "v": "TST/IGRA/TBST 判断感染，不能单独诊断病态。"
        },
        {
          "k": "影像",
          "v": "胸片；CT 用于复杂/播散。"
        },
        {
          "k": "确认",
          "v": "尽可能获得细菌学确认。"
        }
      ],
      "details": [
        {
          "k": "快速检测",
          "v": "WHO 推荐对疑似结核者以快速诊断试验作为初始检测。",
          "quote": "WHO recommends the use of rapid diagnostic tests as the initial diagnostic tests in all persons with signs and symptoms of TB.",
          "src": "REF-TB-WHO2026"
        },
        {
          "k": "Xpert Ultra",
          "v": "Xpert Ultra 被推荐作为疑似儿童结核的初始诊断试验，也可用于粪便标本。",
          "quote": "The Xpert Ultra assay is now recommended as the initial diagnostic test for TB in children with presumed TB and can also be used on stool samples.",
          "src": "REF-TB-REVIEW2023"
        }
      ]
    },
    {
      "id": "TB_NA",
      "type": "NursingAssessment",
      "name": "隔离、营养与服药评估",
      "summary": "评估传染源、呼吸道隔离、营养状态、体重和服药依从性；观察药物性肝损伤和视神经毒性。",
      "attrs": [
        {
          "k": "隔离",
          "v": "呼吸道隔离，通风，佩戴口罩。"
        },
        {
          "k": "营养",
          "v": "体重、BMI、喂养困难、营养支持。"
        },
        {
          "k": "用药",
          "v": "依从性、漏服、药物不良反应。"
        },
        {
          "k": "接触",
          "v": "家庭/学校接触者筛查。"
        }
      ],
      "details": [
        {
          "k": "儿童风险",
          "v": "婴幼儿和儿童感染后更容易发展为结核病。",
          "quote": "Babies and children are at higher risk of developing the disease if they are infected.",
          "src": "REF-TB-WHO2026"
        }
      ]
    },
    {
      "id": "TB_NM",
      "type": "NursingMeasure",
      "name": "隔离、服药与家庭宣教",
      "summary": "规范全程服药，不自行停药；咳嗽礼仪、口罩、通风；观察肝毒性、皮疹和视神经症状。",
      "attrs": [
        {
          "k": "服药",
          "v": "每日规律、全程；可使用 DOT/提醒。"
        },
        {
          "k": "隔离",
          "v": "通风、口罩、咳嗽礼仪。"
        },
        {
          "k": "不良反应",
          "v": "恶心、黄疸、皮疹、视力变化。"
        },
        {
          "k": "宣教",
          "v": "不自行停药，完成全疗程。"
        }
      ],
      "details": [
        {
          "k": "咳嗽礼仪",
          "v": "结核患者咳嗽时避免接触他人、戴口罩、遮掩口鼻并妥善处理痰液。",
          "quote": "If you have TB, practice good hygiene when coughing, including avoiding contact with other people and wearing a mask, covering your mouth and nose when coughing or sneezing, and disposing of sputum and used tissues properly.",
          "src": "REF-TB-WHO2026"
        }
      ]
    },
    {
      "id": "TB_TX",
      "type": "Treatment",
      "name": "抗结核治疗",
      "summary": "常用异烟肼、利福平、吡嗪酰胺、乙胺丁醇，每日服用 4–6 个月；耐药结核按 WHO 方案调整。",
      "attrs": [
        {
          "k": "敏感结核",
          "v": "2HRZE/4HR 等，按体重给药。"
        },
        {
          "k": "耐药",
          "v": "按药敏和 WHO 方案，专科管理。"
        },
        {
          "k": "监测",
          "v": "肝功能、视力、尿酸、依从性。"
        },
        {
          "k": "随访",
          "v": "痰菌/影像/体重复评。"
        }
      ],
      "details": [
        {
          "k": "常用药物",
          "v": "常用药物为异烟肼、利福平、吡嗪酰胺、乙胺丁醇。",
          "quote": "The most common antibiotics used are: rifampicin isoniazid pyrazinamide ethambutol.",
          "src": "REF-TB-WHO2026"
        },
        {
          "k": "疗程",
          "v": "需每日服药 4–6 个月，不能自行提前停药。",
          "quote": "To be effective, medications need to be taken daily for 4–6 months.",
          "src": "REF-TB-WHO2026"
        },
        {
          "k": "短程方案",
          "v": "WHO 推荐更短的利福霉素预防方案，以及药物敏感/耐药结核的短程治疗。",
          "quote": "The WHO now recommends shorter rifamycin-based regimens for TB preventive treatment as well as shorter regimens for the treatment of both drug-susceptible and drug-resistant TB.",
          "src": "REF-TB-REVIEW2023"
        }
      ]
    },
    {
      "id": "TB_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "胸腔积液、淋巴结炎、脑膜炎、播散性结核；不规范治疗可致耐药和死亡。",
      "attrs": [
        {
          "k": "胸膜",
          "v": "结核性胸膜炎、胸腔积液。"
        },
        {
          "k": "CNS",
          "v": "结核性脑膜炎。"
        },
        {
          "k": "播散",
          "v": "粟粒性结核、多器官受累。"
        },
        {
          "k": "耐药",
          "v": "MDR/XDR-TB，治疗困难。"
        }
      ],
      "details": [
        {
          "k": "不治疗风险",
          "v": "结核病通常用抗生素治疗，不治疗可致命。",
          "quote": "TB disease is usually treated with antibiotics and can be fatal without treatment.",
          "src": "REF-TB-WHO2026"
        }
      ]
    },
    {
      "id": "TB_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "BCG 可预防儿童重症结核；高危接触者筛查和结核预防治疗；控制家庭传染源。",
      "attrs": [
        {
          "k": "疫苗",
          "v": "按国家免疫规划接种 BCG。"
        },
        {
          "k": "筛查",
          "v": "家庭/学校密切接触者。"
        },
        {
          "k": "TPT",
          "v": "高危感染者按医嘱完成预防治疗。"
        },
        {
          "k": "感染控制",
          "v": "通风、口罩、咳嗽礼仪。"
        }
      ],
      "details": [
        {
          "k": "BCG",
          "v": "BCG 可预防结核死亡和儿童重症结核。",
          "quote": "The vaccine prevents deaths from TB and protects children from serious forms of TB.",
          "src": "REF-TB-WHO2026"
        },
        {
          "k": "预防治疗",
          "v": "结核预防治疗可防止感染进展为病态。",
          "quote": "TB preventive treatment (or TPT) prevents infection from becoming disease.",
          "src": "REF-TB-WHO2026"
        }
      ]
    },
    {
      "id": "TB_S2",
      "type": "SymptomSign",
      "name": "肺外与婴幼儿不典型",
      "summary": "儿童结核可表现为淋巴结、胸膜、脑膜、骨关节或播散性；婴幼儿可仅喂养困难/生长迟缓。",
      "attrs": [
        {
          "k": "淋巴结",
          "v": "颈部无痛性肿大。"
        },
        {
          "k": "脑膜",
          "v": "头痛、呕吐、颈抵抗、意识改变。"
        },
        {
          "k": "骨",
          "v": "跛行、背痛、关节肿胀。"
        },
        {
          "k": "婴幼儿",
          "v": "喂养困难、体重不增、低热。"
        }
      ]
    },
    {
      "id": "TB_EXAM2",
      "type": "Exam",
      "name": "耐药与接触者筛查",
      "summary": "药敏、Xpert Ultra、TST/IGRA 和家庭/学校接触者筛查。",
      "attrs": [
        {
          "k": "药敏",
          "v": "利福平/异烟肼耐药。"
        },
        {
          "k": "分子",
          "v": "Xpert Ultra；粪便标本。"
        },
        {
          "k": "免疫",
          "v": "TST/IGRA/TBST。"
        },
        {
          "k": "接触",
          "v": "家庭、学校、托幼。"
        }
      ]
    },
    {
      "id": "TB_NA2",
      "type": "NursingAssessment",
      "name": "家庭服药督导",
      "summary": "评估 DOT/提醒、漏服、药物不良反应和家庭传染源。",
      "attrs": [
        {
          "k": "督导",
          "v": "DOT/家长监督/提醒。"
        },
        {
          "k": "漏服",
          "v": "记录、补服规则。"
        },
        {
          "k": "不良反应",
          "v": "肝毒性、皮疹、视神经。"
        },
        {
          "k": "传染源",
          "v": "家庭成人筛查。"
        }
      ]
    },
    {
      "id": "TB_NM2",
      "type": "NursingMeasure",
      "name": "隔离、营养与宣教",
      "summary": "通风、口罩、咳嗽礼仪；营养支持；完成全疗程。",
      "attrs": [
        {
          "k": "隔离",
          "v": "通风、口罩、分室。"
        },
        {
          "k": "营养",
          "v": "高蛋白高热量，体重监测。"
        },
        {
          "k": "宣教",
          "v": "不自行停药，按时复诊。"
        },
        {
          "k": "接触",
          "v": "咳嗽礼仪、痰液处理。"
        }
      ]
    },
    {
      "id": "TB_TX2",
      "type": "Treatment",
      "name": "耐药与短程方案",
      "summary": "敏感结核 4–6 个月；耐药/短程方案按 WHO/专科，不能自行减药。",
      "attrs": [
        {
          "k": "敏感",
          "v": "2HRZE/4HR 等。"
        },
        {
          "k": "耐药",
          "v": "MDR/XDR 按药敏/WHO。"
        },
        {
          "k": "短程",
          "v": "符合条件者用短程方案。"
        },
        {
          "k": "随访",
          "v": "痰菌/影像/体重。"
        }
      ]
    },
    {
      "id": "D_LUNG_ABSCESS",
      "type": "Disease",
      "name": "肺脓肿",
      "summary": "肺脓肿是肺组织坏死液化形成的空洞性病变，常继发于细菌性肺炎或吸入；以抗生素为主，必要时经皮引流或手术。",
      "aliases": [
        "肺化脓症",
        "lung abscess",
        "肺部脓肿"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Lung abscess"
        },
        {
          "k": "定位",
          "v": "坏死性感染 × 高热咳嗽 × 影像空洞"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_DEF",
      "type": "Definition",
      "name": "定义与分类",
      "summary": "肺脓肿是严重的肺部感染导致组织破坏和坏死，形成空洞；按原因分为原发性和继发性。",
      "attrs": [
        {
          "k": "原发性",
          "v": "无明确基础病，多由细菌性肺炎/吸入发展。"
        },
        {
          "k": "继发性",
          "v": "免疫缺陷、血液肿瘤、支气管扩张等基础病。"
        },
        {
          "k": "病理",
          "v": "肺组织坏死液化，经支气管排出形成空洞。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "肺脓肿是儿童少见但严重的疾病，由严重肺部感染导致组织破坏和坏死。",
          "quote": "Pulmonary abscess is a rare but serious condition in pediatric patients, caused by severe pulmonary infection that leads to tissue destruction and necrosis.",
          "src": "REF-LUNG-ABSCESS2024"
        },
        {
          "k": "分类",
          "v": "按原因分为原发性和继发性。",
          "quote": "It can be classified as primary or secondary depending on the cause.",
          "src": "REF-LUNG-ABSCESS2024"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_PATH",
      "type": "Pathogen",
      "name": "常见病原",
      "summary": "原发性肺脓肿常见肺炎链球菌、金黄色葡萄球菌、革兰阴性杆菌、厌氧菌和真菌；继发性与基础病相关。",
      "attrs": [
        {
          "k": "革兰阳性",
          "v": "肺炎链球菌、金黄色葡萄球菌。"
        },
        {
          "k": "革兰阴性",
          "v": "铜绿假单胞菌、肺炎克雷伯菌。"
        },
        {
          "k": "厌氧菌",
          "v": "吸入性/口腔来源。"
        },
        {
          "k": "真菌",
          "v": "免疫受损宿主。"
        }
      ],
      "details": [
        {
          "k": "病原谱",
          "v": "原发肺脓肿可由革兰阳性球菌、革兰阴性杆菌、厌氧菌或真菌引起。",
          "quote": "Primary lung abscesses may be caused by gram-positive cocci (e.g., Streptococcus pneumoniae and Staphylococcus aureus), gram-negative bacilli (e.g., Pseudomonas aeruginosa and Klebsiella pneumoniae), anaerobic bacteria, or fungi.",
          "src": "REF-LUNG-ABSCESS2026"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "发热、咳嗽、咳脓痰、呼吸困难、胸痛；可有中毒症状和体重下降。",
      "attrs": [
        {
          "k": "发热",
          "v": "高热或持续发热，抗菌治疗反应差。"
        },
        {
          "k": "咳嗽",
          "v": "咳脓痰，可有臭味/血丝。"
        },
        {
          "k": "呼吸",
          "v": "呼吸增快、胸痛、呼吸困难。"
        },
        {
          "k": "全身",
          "v": "精神差、拒食、体重下降。"
        }
      ],
      "details": [
        {
          "k": "常见症状",
          "v": "最常见症状为发热（78.8%）、咳嗽（78.8%）和呼吸困难（39.4%）。",
          "quote": "The most common symptoms were fever (78.8%), cough (78.8%), and dyspnea (39.4%).",
          "src": "REF-LUNG-ABSCESS2026"
        },
        {
          "k": "体征",
          "v": "可伴呼吸增快、心动过速、患侧呼吸音减低和湿啰音。",
          "quote": "Tachypnea, tachycardia, decreased breath sounds on auscultation, and crepitant rales may also accompany the condition.",
          "src": "REF-LUNG-ABSCESS2026"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "胸部 X 线、超声和增强 CT；CT 可区分坏死性肺炎、肺大疱、脓胸和先天畸形，并指导引流。",
      "attrs": [
        {
          "k": "实验室",
          "v": "血常规、CRP、血培养、痰/脓液培养。"
        },
        {
          "k": "影像",
          "v": "胸片初筛；超声看周边病灶/积液；CT 确诊和鉴别。"
        },
        {
          "k": "病原",
          "v": "痰、BAL、脓液、血培养；厌氧菌注意采样。"
        },
        {
          "k": "范围",
          "v": "评估脓腔大小、位置、是否多房、有无并发症。"
        }
      ],
      "details": [
        {
          "k": "影像",
          "v": "胸部 X 线、超声和 CT 是诊断肺脓肿的影像方法。",
          "quote": "Chest X-ray, thoracic ultrasonography (USG), and thoracic computed tomography (CT) are used as imaging modalities for diagnosis.",
          "src": "REF-LUNG-ABSCESS2026"
        },
        {
          "k": "CT 价值",
          "v": "增强 CT 有助于与坏死性肺炎、肺大疱、脓胸、支气管囊肿和先天畸形鉴别。",
          "quote": "Contrast-enhanced thoracic CT may be required for a more detailed distinction from necrotizing pneumonia, pneumatocele, empyema, bronchogenic cysts, and congenital malformations",
          "src": "REF-LUNG-ABSCESS2026"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_NA",
      "type": "NursingAssessment",
      "name": "发热、呼吸与营养评估",
      "summary": "监测体温、呼吸、血氧、痰液性状和胸痛；评估营养、脱水和基础病。",
      "attrs": [
        {
          "k": "体温",
          "v": "热型、退热效果、感染中毒表现。"
        },
        {
          "k": "呼吸",
          "v": "呼吸频率、SpO₂、胸痛、咳嗽。"
        },
        {
          "k": "痰液",
          "v": "量、颜色、气味、是否带血。"
        },
        {
          "k": "营养",
          "v": "体重、进食、脱水、基础病。"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_NM",
      "type": "NursingMeasure",
      "name": "气道、营养与用药护理",
      "summary": "指导有效咳嗽/体位引流；保证营养和液体；静脉抗生素按时输注，观察胃肠道和过敏反应。",
      "attrs": [
        {
          "k": "气道",
          "v": "有效咳嗽、体位引流、雾化按医嘱。"
        },
        {
          "k": "营养",
          "v": "高蛋白高热量，少量多餐；必要时鼻饲。"
        },
        {
          "k": "用药",
          "v": "抗生素按时按量，观察腹泻/皮疹/静脉炎。"
        },
        {
          "k": "活动",
          "v": "退热后逐步活动，避免剧烈咳嗽诱发胸痛。"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_TX",
      "type": "Treatment",
      "name": "抗生素与引流",
      "summary": "以抗生素为主，总疗程 4–6 周（先静脉 2–4 周，后口服）；约 90% 可吸收，失败时经皮引流或手术。",
      "attrs": [
        {
          "k": "经验抗菌",
          "v": "覆盖肺炎链球菌、金葡菌、革兰阴性菌/厌氧菌。"
        },
        {
          "k": "目标治疗",
          "v": "按培养/药敏调整，注意 MRSA/铜绿假单胞菌。"
        },
        {
          "k": "引流",
          "v": "超声/CT 引导经皮引流；VATS/手术按需。"
        },
        {
          "k": "支持",
          "v": "营养、氧疗、退热、基础病控制。"
        }
      ],
      "details": [
        {
          "k": "疗程",
          "v": "总疗程一般 4–6 周，先 2–4 周静脉，再口服。",
          "quote": "Treatment is generally completed over a total of 4–6 weeks, beginning with 2–4 weeks of parenteral therapy, followed by outpatient oral antibiotic therapy.",
          "src": "REF-LUNG-ABSCESS2026"
        },
        {
          "k": "疗效",
          "v": "约 90% 的肺脓肿可通过全身抗生素治疗吸收。",
          "quote": "Approximately 90% of lung abscesses resolve with systemic antibiotic treatment.",
          "src": "REF-LUNG-ABSCESS2026"
        },
        {
          "k": "引流",
          "v": "内科治疗无效时首选影像引导下经皮脓肿引流；失败再考虑手术。",
          "quote": "In patients who do not respond to medical therapy, abscess drainage guided by interventional radiology is preferred.",
          "src": "REF-LUNG-ABSCESS2026"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "脓胸、脓气胸、气胸、支气管胸膜瘘、败血症；延误治疗可增加死亡风险。",
      "attrs": [
        {
          "k": "胸膜",
          "v": "脓胸、脓气胸、支气管胸膜瘘。"
        },
        {
          "k": "肺",
          "v": "坏死性肺炎、肺不张、气胸。"
        },
        {
          "k": "全身",
          "v": "败血症、多器官功能障碍。"
        },
        {
          "k": "远期",
          "v": "肺功能受损、复发。"
        }
      ],
      "details": [
        {
          "k": "局部并发症",
          "v": "未及时治疗可导致脓胸、脓气胸或气胸。",
          "quote": "If not treated appropriately, a lung abscess can lead to empyema, pyothorax, or pneumothorax.",
          "src": "REF-LUNG-ABSCESS2026"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "及时治疗肺炎、处理吸入风险、控制基础病；出院后影像随访至空洞缩小/吸收。",
      "attrs": [
        {
          "k": "肺炎",
          "v": "足疗程抗菌，复查影像。"
        },
        {
          "k": "吸入",
          "v": "吞咽障碍/反流/意识障碍者防误吸。"
        },
        {
          "k": "基础病",
          "v": "免疫缺陷、支气管扩张、营养不良。"
        },
        {
          "k": "随访",
          "v": "影像随访至吸收，评估肺功能。"
        }
      ],
      "details": [
        {
          "k": "目标",
          "v": "早期识别和规范治疗可降低并发症和远期后遗症。",
          "quote": "Understanding the clinical spectrum and appropriate management of pediatric lung abscess is essential for reducing morbidity and preventing long-term complications.",
          "src": "REF-LUNG-ABSCESS2026"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_S2",
      "type": "SymptomSign",
      "name": "并发症危险信号",
      "summary": "持续高热、咯血、胸痛、呼吸困难提示脓胸/脓气胸/大咯血。",
      "attrs": [
        {
          "k": "高热",
          "v": "抗菌治疗无效/反复。"
        },
        {
          "k": "咯血",
          "v": "量、颜色、是否窒息。"
        },
        {
          "k": "胸痛",
          "v": "胸膜受累/脓胸。"
        },
        {
          "k": "呼吸",
          "v": "呼吸困难、低氧。"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_EXAM2",
      "type": "Exam",
      "name": "病原与引流评估",
      "summary": "痰/BAL/脓液培养、超声/CT 评估脓腔和可引流性。",
      "attrs": [
        {
          "k": "病原",
          "v": "痰、BAL、脓液、血培养。"
        },
        {
          "k": "影像",
          "v": "CT 看脓腔/多房/并发症。"
        },
        {
          "k": "超声",
          "v": "周边病灶/积液/引流定位。"
        },
        {
          "k": "引流",
          "v": "评估经皮引流路径。"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_NA2",
      "type": "NursingAssessment",
      "name": "营养与基础病评估",
      "summary": "肺脓肿消耗大，评估体重、进食、免疫和基础病。",
      "attrs": [
        {
          "k": "营养",
          "v": "体重、BMI、进食量。"
        },
        {
          "k": "基础病",
          "v": "免疫缺陷、血液肿瘤、支扩。"
        },
        {
          "k": "脱水",
          "v": "尿量、口腔、电解质。"
        },
        {
          "k": "活动",
          "v": "耐力、呼吸困难。"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_NM2",
      "type": "NursingMeasure",
      "name": "引流管与术后护理",
      "summary": "固定引流管、观察引流量/性状/漏气；术后气道、出血和感染监测。",
      "attrs": [
        {
          "k": "固定",
          "v": "防折曲/脱落，标记刻度。"
        },
        {
          "k": "观察",
          "v": "引流量、颜色、气味、气泡。"
        },
        {
          "k": "术后",
          "v": "气道、出血、疼痛、发热。"
        },
        {
          "k": "宣教",
          "v": "带管活动/淋浴限制。"
        }
      ]
    },
    {
      "id": "LUNG_ABSCESS_TX2",
      "type": "Treatment",
      "name": "引流与手术边界",
      "summary": "抗生素失败/大脓腔/并发症行经皮引流；失败再 VATS/手术。",
      "attrs": [
        {
          "k": "经皮",
          "v": "影像引导下猪尾导管。"
        },
        {
          "k": "手术",
          "v": "VATS/肺切除，按病灶。"
        },
        {
          "k": "疗程",
          "v": "4–6 周，按反应调整。"
        },
        {
          "k": "支持",
          "v": "营养、氧疗、基础病。"
        }
      ]
    },
    {
      "id": "D_PNEUMOTHORAX",
      "type": "Disease",
      "name": "气胸",
      "summary": "气胸是气体进入胸膜腔导致肺萎陷；儿童可继发于肺炎、哮喘、异物或机械通气，张力性气胸需紧急处理。",
      "aliases": [
        "气胸",
        "pneumothorax",
        "自发性气胸"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Pneumothorax"
        },
        {
          "k": "定位",
          "v": "突发呼吸困难 × 胸痛 × 影像确认"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_DEF",
      "type": "Definition",
      "name": "定义与分类",
      "summary": "气体进入胸膜腔使肺组织部分或完全萎陷；分为自发性、创伤性和医源性，张力性气胸危及生命。",
      "attrs": [
        {
          "k": "自发性",
          "v": "原发性（无基础肺病）或继发性（肺炎、哮喘、异物等）。"
        },
        {
          "k": "创伤性",
          "v": "胸部外伤、肋骨骨折。"
        },
        {
          "k": "医源性",
          "v": "机械通气、中心静脉置管、胸穿/活检。"
        },
        {
          "k": "张力性",
          "v": "纵隔移位、循环不稳，需立即减压。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "自发性气胸是在没有创伤或医源性原因的情况下，气体进入胸膜腔。",
          "quote": "Spontaneous pneumothorax (SP) occurs when air enters the pleural space in the absence of a traumatic or iatrogenic etiology",
          "src": "REF-PNEUMOTHORAX2012"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_CAUSE",
      "type": "Cause",
      "name": "病因与诱因",
      "summary": "儿童可继发于肺炎、哮喘、异物、先天性肺病变或机械通气；青少年原发性气胸常与肺尖肺大疱有关。",
      "attrs": [
        {
          "k": "感染",
          "v": "重症肺炎、肺脓肿、结核。"
        },
        {
          "k": "气道",
          "v": "哮喘急性发作、气道异物。"
        },
        {
          "k": "先天",
          "v": "先天性肺气道畸形、肺大疱。"
        },
        {
          "k": "医源",
          "v": "机械通气、中心静脉置管。"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "突发胸痛、呼吸困难、患侧呼吸音减弱；张力性气胸可有发绀、低血压和意识改变。",
      "attrs": [
        {
          "k": "胸痛",
          "v": "突发、患侧，可放射至肩背。"
        },
        {
          "k": "呼吸",
          "v": "呼吸困难、呼吸增快、患侧呼吸音减低。"
        },
        {
          "k": "张力性",
          "v": "发绀、低血压、颈静脉怒张、意识改变。"
        },
        {
          "k": "体征",
          "v": "患侧叩诊鼓音、语颤减弱、气管移位。"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "胸部 X 线/床旁超声确认；CT 不常规；评估生命体征、血氧和张力性气胸。",
      "attrs": [
        {
          "k": "胸片",
          "v": "立位后前位/侧位，可见胸膜线、肺萎陷。"
        },
        {
          "k": "超声",
          "v": "床旁评估肺滑动、肺点，适合急重症。"
        },
        {
          "k": "CT",
          "v": "复杂/复发/术前评估，不常规。"
        },
        {
          "k": "严重度",
          "v": "呼吸、循环、血氧、纵隔移位。"
        }
      ],
      "details": [
        {
          "k": "影像边界",
          "v": "没有证据支持常规使用横断面成像。",
          "quote": "There is no evidence of benefit for cross-sectional imaging.",
          "src": "REF-PNEUMOTHORAX2023"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_NA",
      "type": "NursingAssessment",
      "name": "呼吸循环评估",
      "summary": "监测呼吸频率、血氧、血压、意识、胸痛和患侧呼吸音；张力性气胸立即报告并准备减压。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "频率、SpO₂、呼吸困难、发绀。"
        },
        {
          "k": "循环",
          "v": "心率、血压、灌注、颈静脉。"
        },
        {
          "k": "胸痛",
          "v": "部位、程度、是否加重。"
        },
        {
          "k": "预警",
          "v": "张力性气胸征象立即处理。"
        }
      ],
      "details": [
        {
          "k": "处理依据",
          "v": "初始处理应根据症状决定，可选择观察、抽吸或胸腔置管。",
          "quote": "Initial management of adolescent and young adult primary spontaneous pneumothorax should be guided by symptoms and can include observation, aspiration, or tube thoracostomy.",
          "src": "REF-PNEUMOTHORAX2023"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_NM",
      "type": "NursingMeasure",
      "name": "氧疗、体位与胸腔引流护理",
      "summary": "按指征氧疗；保持安静、半卧位；胸腔闭式引流时固定管路、观察水柱波动和漏气。",
      "attrs": [
        {
          "k": "氧疗",
          "v": "按医嘱给氧，监测 SpO₂。"
        },
        {
          "k": "体位",
          "v": "半卧位/舒适体位，避免剧烈活动。"
        },
        {
          "k": "引流",
          "v": "固定、防折曲/脱落，观察水柱、气泡、引流量。"
        },
        {
          "k": "疼痛",
          "v": "评估胸痛，按医嘱镇痛。"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_TX",
      "type": "Treatment",
      "name": "观察、抽吸与手术",
      "summary": "少量/稳定可观察吸氧；中大量或症状明显行抽吸/胸腔置管；持续漏气 24–48 h 考虑 VATS。",
      "attrs": [
        {
          "k": "观察",
          "v": "少量、稳定、无症状：吸氧、复查。"
        },
        {
          "k": "抽吸",
          "v": "症状明显、中等量：针吸/导管抽吸。"
        },
        {
          "k": "置管",
          "v": "复发/大量/持续漏气：胸腔闭式引流。"
        },
        {
          "k": "手术",
          "v": "持续漏气、复发、双侧：VATS。"
        }
      ],
      "details": [
        {
          "k": "初始处理",
          "v": "根据症状选择观察、抽吸或胸腔置管。",
          "quote": "Initial management of adolescent and young adult primary spontaneous pneumothorax should be guided by symptoms and can include observation, aspiration, or tube thoracostomy.",
          "src": "REF-PNEUMOTHORAX2023"
        },
        {
          "k": "手术时机",
          "v": "持续漏气者可能在 24–48 h 内从早期手术获益。",
          "quote": "Patients with ongoing air leak may benefit from early operative intervention within 24-48 h.",
          "src": "REF-PNEUMOTHORAX2023"
        },
        {
          "k": "手术方式",
          "v": "可考虑 VATS 肺大疱切除加胸膜固定。",
          "quote": "A video-assisted thoracoscopic surgery (VATS) approach with stapled blebectomy and pleural procedure should be considered.",
          "src": "REF-PNEUMOTHORAX2023"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "复发、张力性气胸、血胸、脓胸、呼吸衰竭；儿童非手术治疗复发率约 32%，手术约 18%。",
      "attrs": [
        {
          "k": "复发",
          "v": "非手术约 32%，手术约 18%。"
        },
        {
          "k": "张力性",
          "v": "循环衰竭，需立即减压。"
        },
        {
          "k": "胸膜",
          "v": "血胸、脓胸、支气管胸膜瘘。"
        },
        {
          "k": "呼吸",
          "v": "呼吸衰竭，尤其基础肺病。"
        }
      ],
      "details": [
        {
          "k": "复发",
          "v": "儿童非手术治疗复发率 32%，手术治疗 18%。",
          "quote": "Recurrence of PSP was significantly higher among children with a nonsurgical management (32%) versus those surgically treated (18%)",
          "src": "REF-PNEUMOTHORAX2020"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "治疗基础肺病、避免诱发；复发者评估手术；不推荐常规对侧预防性处理。",
      "attrs": [
        {
          "k": "基础病",
          "v": "控制哮喘、肺炎、异物/先天病变。"
        },
        {
          "k": "活动",
          "v": "恢复期避免剧烈运动/飞行/潜水，按医嘱。"
        },
        {
          "k": "复发",
          "v": "复发者评估 VATS/胸膜固定。"
        },
        {
          "k": "随访",
          "v": "胸片复查，警惕延迟复发。"
        }
      ],
      "details": [
        {
          "k": "对侧",
          "v": "没有证据支持对侧预防性处理。",
          "quote": "There is no evidence to support prophylactic management of the contralateral side.",
          "src": "REF-PNEUMOTHORAX2023"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_S2",
      "type": "SymptomSign",
      "name": "张力性气胸识别",
      "summary": "突发呼吸困难、低血压、颈静脉怒张、气管移位提示张力性气胸。",
      "attrs": [
        {
          "k": "循环",
          "v": "低血压、心动过速、灌注差。"
        },
        {
          "k": "呼吸",
          "v": "严重呼吸困难、发绀。"
        },
        {
          "k": "体征",
          "v": "气管移位、患侧呼吸音消失。"
        },
        {
          "k": "处理",
          "v": "立即减压，不能等待影像。"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_EXAM2",
      "type": "Exam",
      "name": "复发与基础病评估",
      "summary": "复发/双侧/基础肺病需 CT 和专科评估；不常规横断面成像。",
      "attrs": [
        {
          "k": "复发",
          "v": "同侧/对侧复发。"
        },
        {
          "k": "基础病",
          "v": "哮喘、肺炎、异物、先天病变。"
        },
        {
          "k": "CT",
          "v": "复杂/术前评估。"
        },
        {
          "k": "随访",
          "v": "胸片复查。"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_NA2",
      "type": "NursingAssessment",
      "name": "院前与急诊评估",
      "summary": "院前保持气道/氧疗，评估呼吸循环，快速转运。",
      "attrs": [
        {
          "k": "气道",
          "v": "呼吸、SpO₂、能否说话。"
        },
        {
          "k": "循环",
          "v": "血压、心率、意识。"
        },
        {
          "k": "转运",
          "v": "半卧位、氧疗、监护。"
        },
        {
          "k": "禁忌",
          "v": "疑似张力性不延迟减压。"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_NM2",
      "type": "NursingMeasure",
      "name": "胸腔引流护理",
      "summary": "固定管路、观察水柱/气泡/引流量，防感染和复张性肺水肿。",
      "attrs": [
        {
          "k": "固定",
          "v": "防折曲/脱落，长度适宜。"
        },
        {
          "k": "观察",
          "v": "水柱波动、气泡、引流量。"
        },
        {
          "k": "感染",
          "v": "无菌操作、换药。"
        },
        {
          "k": "复张",
          "v": "咳嗽/呼吸困难/低氧。"
        }
      ]
    },
    {
      "id": "PNEUMOTHORAX_TX2",
      "type": "Treatment",
      "name": "复发、双侧与手术",
      "summary": "复发/持续漏气/双侧考虑 VATS 胸膜固定；不常规对侧预防。",
      "attrs": [
        {
          "k": "VATS",
          "v": "肺大疱切除+胸膜固定。"
        },
        {
          "k": "双侧",
          "v": "专科评估。"
        },
        {
          "k": "对侧",
          "v": "不推荐常规预防。"
        },
        {
          "k": "随访",
          "v": "复发教育/影像。"
        }
      ]
    },
    {
      "id": "D_BRONCHIECTASIS",
      "type": "Disease",
      "name": "支气管扩张",
      "summary": "支气管扩张表现为慢性湿咳、反复呼吸道感染和气流受限；诊断依赖 HRCT，治疗核心是气道廓清和感染控制。",
      "aliases": [
        "支扩",
        "bronchiectasis",
        "慢性化脓性肺病"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Bronchiectasis"
        },
        {
          "k": "定位",
          "v": "慢性湿咳 × 反复感染 × 气道廓清"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "支气管壁慢性炎症和破坏导致不可逆扩张；儿童非囊性纤维化支气管扩张仍常被低估。",
      "attrs": [
        {
          "k": "定义",
          "v": "支气管不可逆扩张，伴黏液高分泌和反复加重。"
        },
        {
          "k": "儿童",
          "v": "非 CF 支气管扩张，常继发于重症肺炎/反复感染。"
        },
        {
          "k": "早期",
          "v": "轻度影像改变在儿童期可能可逆，早诊早治重要。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "支气管扩张通常定义为支气管树的不可逆扩张。",
          "quote": "Bronchiectasis is conventionally defined as irreversible dilatation of the bronchial tree.",
          "src": "REF-BRONCHIECTASIS-LANCET2018"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_CAUSE",
      "type": "Cause",
      "name": "病因与常见病原",
      "summary": "感染后损伤、先天性气道/免疫缺陷、吸入等；流感嗜血杆菌是最常见的下气道细菌。",
      "attrs": [
        {
          "k": "感染后",
          "v": "重症腺病毒/流感/肺炎后。"
        },
        {
          "k": "先天",
          "v": "原发性纤毛运动障碍、CF、免疫缺陷。"
        },
        {
          "k": "吸入",
          "v": "反复误吸、异物。"
        },
        {
          "k": "病原",
          "v": "流感嗜血杆菌、肺炎链球菌、铜绿假单胞菌。"
        }
      ],
      "details": [
        {
          "k": "常见病原",
          "v": "流感嗜血杆菌是儿童支气管扩张下气道最常见的细菌病原。",
          "quote": "H. influenzae is consistently the most common bacterial pathogen isolated from the lower airways of children with bronchiectasis",
          "src": "REF-BRONCHIECTASIS2024"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "慢性湿咳、大量脓痰、反复感染、运动不耐受；可有杵状指和生长发育落后。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "慢性湿咳 >4 周，晨起/体位改变明显。"
        },
        {
          "k": "痰",
          "v": "脓痰、量多，感染时加重。"
        },
        {
          "k": "全身",
          "v": "反复发热、乏力、体重不增。"
        },
        {
          "k": "体征",
          "v": "湿啰音、杵状指、哮鸣音。"
        }
      ],
      "details": [
        {
          "k": "疾病特征",
          "v": "支气管扩张以气道扩张、黏液高分泌和反复加重为特征。",
          "quote": "Bronchiectasis, characterized by airway dilation, mucus hypersecretion, and recurrent exacerbations",
          "src": "REF-BRONCHIECTASIS2024"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "HRCT 是确诊依据；肺功能、痰培养、免疫学/纤毛功能评估寻找基础病。",
      "attrs": [
        {
          "k": "HRCT",
          "v": "确诊依据：支气管扩张、壁增厚、黏液栓。"
        },
        {
          "k": "肺功能",
          "v": "阻塞/混合通气障碍，评估严重度。"
        },
        {
          "k": "痰培养",
          "v": "指导抗菌治疗，注意铜绿假单胞菌。"
        },
        {
          "k": "病因",
          "v": "免疫球蛋白、纤毛功能、CF 筛查。"
        }
      ],
      "details": [
        {
          "k": "早期影像",
          "v": "轻度支气管扩张在影像上可能在任何年龄通过早期治疗逆转。",
          "quote": "mild bronchiectasis determined by radiography might be reversible at any age if treated early",
          "src": "REF-BRONCHIECTASIS-LANCET2018"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_NA",
      "type": "NursingAssessment",
      "name": "咳嗽、痰液与营养评估",
      "summary": "记录咳嗽/痰量/痰色、活动耐量、体重和急性加重信号；评估气道廓清执行情况。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "频率、湿/干、夜间/晨起。"
        },
        {
          "k": "痰",
          "v": "量、颜色、气味、是否带血。"
        },
        {
          "k": "加重",
          "v": "发热、气促、痰量/脓性增加。"
        },
        {
          "k": "营养",
          "v": "体重、BMI、进食、生长发育。"
        }
      ],
      "details": [
        {
          "k": "个体化治疗",
          "v": "个体化治疗需教授并至少每半年复评一次。",
          "quote": "individualized therapy must be taught and reviewed at least biannually.",
          "src": "REF-BRONCHIECTASIS2024"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_NM",
      "type": "NursingMeasure",
      "name": "气道廓清与家庭管理",
      "summary": "个体化气道廓清技术（ACBT、自主引流、体位引流/器械），按年龄选择并每半年复评；雾化/祛痰按医嘱。",
      "attrs": [
        {
          "k": "技术",
          "v": "ACBT、自主引流、体位引流、振荡排痰。"
        },
        {
          "k": "频次",
          "v": "每日 1–2 次，加重时增加。"
        },
        {
          "k": "雾化",
          "v": "高渗盐水/祛痰药按医嘱，注意耐受。"
        },
        {
          "k": "运动",
          "v": "肺康复/运动训练，改善体能。"
        }
      ],
      "details": [
        {
          "k": "气道廓清",
          "v": "气道廓清技术广泛用于儿童支气管扩张。",
          "quote": "Airway clearance techniques (ACT) are widely prescribed in young patients with bronchiectasis.",
          "src": "REF-BRONCHIECTASIS2024"
        },
        {
          "k": "复评",
          "v": "个体化治疗需教授并至少每半年复评一次。",
          "quote": "individualized therapy must be taught and reviewed at least biannually.",
          "src": "REF-BRONCHIECTASIS2024"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_TX",
      "type": "Treatment",
      "name": "抗感染与长期管理",
      "summary": "急性加重按痰培养选择抗生素；长期大环内酯可减少加重但需关注耐药；疫苗、营养和手术按指征。",
      "attrs": [
        {
          "k": "急性加重",
          "v": "按痰培养选抗生素 10–14 d。"
        },
        {
          "k": "长期",
          "v": "大环内酯/吸入抗生素按指征，监测耐药。"
        },
        {
          "k": "祛痰",
          "v": "高渗盐水/甘露醇证据不一；RhDNase 非 CF 禁用。"
        },
        {
          "k": "手术",
          "v": "局限病变、反复加重、内科失败。"
        }
      ],
      "details": [
        {
          "k": "抗生素",
          "v": "抗生素用于预防加重、清除病原和治疗急性加重，依据培养和症状。",
          "quote": "Antibiotics play key roles in preventing exacerbations, eradicating pathogens, and managing acute exacerbations, which are guided by culture sensitivities and symptoms.",
          "src": "REF-BRONCHIECTASIS2024"
        },
        {
          "k": "指南范围",
          "v": "ERS 2021 指南覆盖定义、诊断、急性加重抗菌治疗、病原清除、长期抗生素、气道廓清与监测。",
          "quote": "This guideline addresses the definition, diagnostic approach and antibiotic treatment of exacerbations, pathogen eradication, long-term antibiotic therapy, asthma-type therapies (inhaled corticosteroids and bronchodilators), mucoactive drugs, airway clearance",
          "src": "REF-BRONCHIECTASIS2021"
        },
        {
          "k": "手术",
          "v": "手术和肺移植保留给严重、难治且内科治疗失败者。",
          "quote": "Surgery and lung transplantation are reserved to severe, refractory cases after failure of medical therapies.",
          "src": "REF-BRONCHIECTASIS2024"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "反复加重、肺功能下降、咯血、气胸、呼吸衰竭；儿童生长发育受影响。",
      "attrs": [
        {
          "k": "肺",
          "v": "肺功能下降、呼吸衰竭。"
        },
        {
          "k": "血管",
          "v": "咯血，严重者需介入。"
        },
        {
          "k": "胸膜",
          "v": "气胸、脓胸。"
        },
        {
          "k": "生长",
          "v": "慢性感染导致生长迟缓。"
        }
      ],
      "details": [
        {
          "k": "反复加重",
          "v": "支气管扩张以气道扩张、黏液高分泌和反复加重为特征。",
          "quote": "Bronchiectasis, characterized by airway dilation, mucus hypersecretion, and recurrent exacerbations",
          "src": "REF-BRONCHIECTASIS2024"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "肺炎链球菌/流感疫苗、气道廓清、营养和运动；定期肺功能/痰培养，早期处理加重。",
      "attrs": [
        {
          "k": "疫苗",
          "v": "肺炎链球菌、流感，按免疫规划。"
        },
        {
          "k": "随访",
          "v": "每 3–6 个月评估症状、肺功能、痰培养。"
        },
        {
          "k": "家庭",
          "v": "避免烟雾、空气污染，坚持气道廓清。"
        },
        {
          "k": "加重",
          "v": "早期识别并治疗急性加重。"
        }
      ],
      "details": [
        {
          "k": "疫苗",
          "v": "肺炎链球菌和流感疫苗对预防感染和并发症至关重要。",
          "quote": "Vaccinations, including pneumococcal and influenza vaccines, are crucial for preventing infections and complications.",
          "src": "REF-BRONCHIECTASIS2024"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_S2",
      "type": "SymptomSign",
      "name": "急性加重识别",
      "summary": "痰量/脓性增加、发热、气促、咯血提示急性加重。",
      "attrs": [
        {
          "k": "痰",
          "v": "量、颜色、气味变化。"
        },
        {
          "k": "呼吸",
          "v": "气促、咳嗽加重、低氧。"
        },
        {
          "k": "全身",
          "v": "发热、乏力、食欲下降。"
        },
        {
          "k": "咯血",
          "v": "量/频率，警惕大咯血。"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_EXAM2",
      "type": "Exam",
      "name": "病因与随访检查",
      "summary": "痰培养、肺功能、免疫/纤毛功能评估；HRCT 确诊。",
      "attrs": [
        {
          "k": "痰",
          "v": "细菌/真菌培养。"
        },
        {
          "k": "肺功能",
          "v": "阻塞/混合障碍。"
        },
        {
          "k": "病因",
          "v": "免疫球蛋白、纤毛、CF。"
        },
        {
          "k": "影像",
          "v": "HRCT 随访按需。"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_NA2",
      "type": "NursingAssessment",
      "name": "家庭气道廓清依从性",
      "summary": "评估 ACT 技术、频次、设备、家长执行和学校配合。",
      "attrs": [
        {
          "k": "技术",
          "v": "ACBT/自主引流/器械。"
        },
        {
          "k": "频次",
          "v": "每日 1–2 次，加重时增加。"
        },
        {
          "k": "执行",
          "v": "家长/患儿掌握程度。"
        },
        {
          "k": "学校",
          "v": "在校排痰/用药安排。"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_NM2",
      "type": "NursingMeasure",
      "name": "急性加重家庭计划",
      "summary": "加重时增加 ACT、按医嘱抗生素、复诊；记录痰和呼吸。",
      "attrs": [
        {
          "k": "ACT",
          "v": "增加频次/调整技术。"
        },
        {
          "k": "抗生素",
          "v": "按医嘱/痰培养。"
        },
        {
          "k": "复诊",
          "v": "发热/气促/咯血。"
        },
        {
          "k": "记录",
          "v": "痰量/颜色、体温、SpO₂。"
        }
      ]
    },
    {
      "id": "BRONCHIECTASIS_TX2",
      "type": "Treatment",
      "name": "长期与手术边界",
      "summary": "长期大环内酯/吸入抗生素按指征；手术仅局限病变/难治。",
      "attrs": [
        {
          "k": "长期",
          "v": "大环内酯/吸入抗生素。"
        },
        {
          "k": "耐药",
          "v": "监测耐药和听力/心脏。"
        },
        {
          "k": "手术",
          "v": "局限病变、反复加重。"
        },
        {
          "k": "移植",
          "v": "终末期。"
        }
      ]
    },
    {
      "id": "D_PBB",
      "type": "Disease",
      "name": "迁延性细菌性支气管炎",
      "summary": "迁延性细菌性支气管炎以持续超过 4 周的湿咳为主要表现，常见病原为流感嗜血杆菌、肺炎链球菌等；需与哮喘、支气管扩张鉴别。",
      "aliases": [
        "PBB",
        "迁延性细菌性支气管炎",
        "protracted bacterial bronchitis"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Protracted bacterial bronchitis"
        },
        {
          "k": "定位",
          "v": ">4 周湿咳 × 抗菌治疗有效 × 避免误诊哮喘"
        }
      ]
    },
    {
      "id": "PBB_DEF",
      "type": "Definition",
      "name": "定义与临床特征",
      "summary": "持续 >4 周的慢性湿咳，常见于学龄前儿童，无其他特异性病因，规范抗生素治疗后可缓解。",
      "attrs": [
        {
          "k": "年龄",
          "v": "学龄前儿童多见。"
        },
        {
          "k": "核心",
          "v": "持续 >4 周湿咳，无其他特异性病因。"
        },
        {
          "k": "病程",
          "v": "抗菌治疗后可缓解，易反复。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "PBB 是学龄前儿童慢性湿咳的常见原因，通常 2 周规范口服抗生素后缓解。",
          "quote": "Protracted bacterial bronchitis (PBB) is a common cause of chronic wet cough in preschool children with no symptoms or signs of other specific causes, and resolution usually follows a 2-week course of an appropriate oral antibiotic.",
          "src": "REF-PBB2020"
        }
      ]
    },
    {
      "id": "PBB_PATH",
      "type": "Pathogen",
      "name": "常见病原",
      "summary": "流感嗜血杆菌、肺炎链球菌、卡他莫拉菌是最常见下气道细菌；病毒作用尚不明确。",
      "attrs": [
        {
          "k": "流感嗜血杆菌",
          "v": "最常见，与复发/支气管扩张风险相关。"
        },
        {
          "k": "肺炎链球菌",
          "v": "常见共定植/感染。"
        },
        {
          "k": "卡他莫拉菌",
          "v": "学龄前儿童常见。"
        },
        {
          "k": "病毒",
          "v": "作用不确定，可能参与诱发。"
        }
      ],
      "details": [
        {
          "k": "病原",
          "v": "BAL 常见流感嗜血杆菌、肺炎链球菌和卡他莫拉菌。",
          "quote": "The most common bacteria found in the bronchoalveolar lavage (BAL) of subjects with PBB include Haemophilus influenzae, Streptococcus pneumoniae, and Moraxella catarrhalis.",
          "src": "REF-PBB2020"
        }
      ]
    },
    {
      "id": "PBB_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "持续湿咳、咳痰，通常无高热；反复发作影响睡眠和活动；出现杵状指、咯血、生长落后需排查其他病。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "湿咳 >4 周，晨起/活动后明显。"
        },
        {
          "k": "痰",
          "v": "白/黄脓痰，量不定。"
        },
        {
          "k": "全身",
          "v": "通常无高热，精神食欲可。"
        },
        {
          "k": "警示",
          "v": "杵状指、咯血、生长落后、反复肺炎。"
        }
      ],
      "details": [
        {
          "k": "慢性咳嗽",
          "v": "慢性咳嗽定义为每日咳嗽持续超过 4 周。",
          "quote": "Chronic cough is defined as a daily cough that persists longer than 4 weeks.",
          "src": "REF-PBB2020"
        }
      ]
    },
    {
      "id": "PBB_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "以临床诊断为主，通常不需常规仪器检查；咳嗽持续/有特异性指针时做支气管镜、CT、免疫评估。",
      "attrs": [
        {
          "k": "病史",
          "v": "湿咳 >4 周、反复发作、抗生素反应。"
        },
        {
          "k": "体检",
          "v": "湿啰音/哮鸣音，杵状指，生长。"
        },
        {
          "k": "检查",
          "v": "胸片按需；特异性指针做 CT/支气管镜/免疫。"
        },
        {
          "k": "鉴别",
          "v": "哮喘、支气管扩张、异物、结核、UACS。"
        }
      ],
      "details": [
        {
          "k": "临床诊断",
          "v": "诊断主要靠临床，通常不需要仪器检查。",
          "quote": "The diagnosis is mainly clinical; generally, no instrumental examinations are necessary.",
          "src": "REF-PBB2020"
        },
        {
          "k": "进一步检查",
          "v": "存在特异性咳嗽指针（如杵状指）时应进一步检查。",
          "quote": "further investigations (eg, flexible bronchoscopy, chest CT scans, immunity tests) should be undertaken when specific cough pointers (eg, digital clubbing) are present.",
          "src": "REF-PBB2017"
        }
      ]
    },
    {
      "id": "PBB_NA",
      "type": "NursingAssessment",
      "name": "咳嗽、痰液与依从性评估",
      "summary": "记录咳嗽频率/湿干、痰量/颜色、夜间影响、抗生素疗程和依从性；评估吸入技术和环境暴露。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "湿/干、昼夜、运动/冷空气诱发。"
        },
        {
          "k": "痰",
          "v": "量、颜色、是否易咳出。"
        },
        {
          "k": "用药",
          "v": "抗生素疗程、漏服、胃肠道反应。"
        },
        {
          "k": "环境",
          "v": "烟雾、过敏原、托幼机构感染。"
        }
      ]
    },
    {
      "id": "PBB_NM",
      "type": "NursingMeasure",
      "name": "气道廓清与用药护理",
      "summary": "指导有效咳嗽、拍背/体位引流；按医嘱足疗程抗生素，不因咳嗽好转自行停药；避免误诊为哮喘。",
      "attrs": [
        {
          "k": "排痰",
          "v": "有效咳嗽、拍背、体位引流、雾化按医嘱。"
        },
        {
          "k": "抗生素",
          "v": "足疗程，观察腹泻/皮疹；不自行停药。"
        },
        {
          "k": "环境",
          "v": "避免烟雾/空气污染，保持通风。"
        },
        {
          "k": "复评",
          "v": "2–4 周复评咳嗽和痰液。"
        }
      ],
      "details": [
        {
          "k": "首选抗生素",
          "v": "阿莫西林克拉维酸是最常用的一线抗生素，疗程常需超过 2 周。",
          "quote": "Amoxicillin-clavulanate acid is the most commonly used antibiotic, as first-line, prolonged therapy (longer than 2 weeks) is sometimes required to cough resolution.",
          "src": "REF-PBB2020"
        }
      ]
    },
    {
      "id": "PBB_TX",
      "type": "Treatment",
      "name": "抗菌治疗与复评",
      "summary": "规范口服抗生素（常用阿莫西林克拉维酸）2 周，必要时延长；4 周无改善需进一步查因。",
      "attrs": [
        {
          "k": "一线",
          "v": "阿莫西林克拉维酸，按体重，2 周。"
        },
        {
          "k": "延长",
          "v": "必要时延长疗程，评估依从性。"
        },
        {
          "k": "无效",
          "v": "4 周无改善：CT/支气管镜/免疫/纤毛。"
        },
        {
          "k": "避免",
          "v": "不按哮喘长期吸入激素而漏诊 PBB。"
        }
      ],
      "details": [
        {
          "k": "证据",
          "v": "≤14 岁慢性湿咳儿童，规范抗生素可提高咳嗽缓解率。",
          "quote": "high-quality evidence in children aged ≤ 14 years with chronic (> 4 weeks' duration) wet/productive cough that using appropriate antibiotics improves cough resolution",
          "src": "REF-PBB2017"
        },
        {
          "k": "复评",
          "v": "抗生素治疗 4 周仍无改善，应考虑进一步检查潜在疾病。",
          "quote": "When the wet cough does not improve following 4 weeks of antibiotic treatment, there is moderate-quality evidence that further investigations should be considered to look for an underlying disease.",
          "src": "REF-PBB2017"
        }
      ]
    },
    {
      "id": "PBB_C",
      "type": "Complication",
      "name": "并发症与远期风险",
      "summary": "反复 PBB 和流感嗜血杆菌感染是支气管扩张的危险因素；长期咳嗽影响睡眠、学习和生长。",
      "attrs": [
        {
          "k": "支扩",
          "v": "反复发作/流感嗜血杆菌感染需警惕。"
        },
        {
          "k": "睡眠",
          "v": "夜间咳嗽影响睡眠。"
        },
        {
          "k": "学习",
          "v": "缺课、注意力下降。"
        },
        {
          "k": "生长",
          "v": "长期食欲下降/消耗。"
        }
      ],
      "details": [
        {
          "k": "支扩风险",
          "v": "反复 PBB（>3 次/年）和下气道流感嗜血杆菌感染是支气管扩张的重要危险因素。",
          "quote": "recurrent PBB (>3 episodes/years) and the presence of H. influenzae infection in the lower airways seem to be significant risk factors to develop bronchiectasis.",
          "src": "REF-PBB2020"
        }
      ]
    },
    {
      "id": "PBB_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "避免烟雾/感染、按免疫规划接种；规范治疗首次发作，反复发作需查基础病并随访肺功能/影像。",
      "attrs": [
        {
          "k": "疫苗",
          "v": "肺炎链球菌、流感、百日咳按免疫规划。"
        },
        {
          "k": "环境",
          "v": "无烟环境、通风、避免托幼交叉感染。"
        },
        {
          "k": "随访",
          "v": "反复发作查 CT/肺功能/免疫。"
        },
        {
          "k": "宣教",
          "v": "认识湿咳，不滥用止咳药。"
        }
      ],
      "details": [
        {
          "k": "随访指征",
          "v": "湿咳在延长抗生素治疗后仍不改善，应寻找潜在疾病。",
          "quote": "When the wet cough does not improve despite prolonged antibiotic treatment, an underlying disease should be considered.",
          "src": "REF-PBB2020"
        }
      ]
    },
    {
      "id": "PBB_S2",
      "type": "SymptomSign",
      "name": "反复与支扩警示",
      "summary": ">3 次/年、杵状指、咯血、生长落后提示需排查支气管扩张。",
      "attrs": [
        {
          "k": "反复",
          "v": "每年 >3 次湿咳。"
        },
        {
          "k": "体征",
          "v": "杵状指、湿啰音、哮鸣。"
        },
        {
          "k": "咯血",
          "v": "需影像/支气管镜。"
        },
        {
          "k": "生长",
          "v": "体重/身高落后。"
        }
      ]
    },
    {
      "id": "PBB_EXAM2",
      "type": "Exam",
      "name": "鉴别检查",
      "summary": "特异性指针做 CT、支气管镜、免疫/纤毛评估；不常规全套。",
      "attrs": [
        {
          "k": "CT",
          "v": "反复/指征阳性。"
        },
        {
          "k": "支气管镜",
          "v": "异物/结构/病原。"
        },
        {
          "k": "免疫",
          "v": "反复感染。"
        },
        {
          "k": "纤毛",
          "v": "反复/家族史。"
        }
      ]
    },
    {
      "id": "PBB_NA2",
      "type": "NursingAssessment",
      "name": "吸入与环境评估",
      "summary": "评估烟雾、过敏原、托幼交叉感染和吸入技术。",
      "attrs": [
        {
          "k": "烟雾",
          "v": "家庭/车内吸烟。"
        },
        {
          "k": "过敏",
          "v": "尘螨、宠物、霉菌。"
        },
        {
          "k": "托幼",
          "v": "交叉感染。"
        },
        {
          "k": "吸入",
          "v": "若用雾化/吸入装置，技术是否正确。"
        }
      ]
    },
    {
      "id": "PBB_NM2",
      "type": "NursingMeasure",
      "name": "家庭排痰与复诊",
      "summary": "拍背/体位引流、有效咳嗽；2–4 周复诊评估咳嗽。",
      "attrs": [
        {
          "k": "排痰",
          "v": "拍背、体位、有效咳嗽。"
        },
        {
          "k": "复诊",
          "v": "2–4 周复评。"
        },
        {
          "k": "环境",
          "v": "无烟、通风。"
        },
        {
          "k": "用药",
          "v": "足疗程抗生素。"
        }
      ]
    },
    {
      "id": "PBB_TX2",
      "type": "Treatment",
      "name": "复发与延长疗程",
      "summary": "复发/无效延长抗生素并查因；反复 PBB 评估支扩风险。",
      "attrs": [
        {
          "k": "延长",
          "v": "2–4 周，按反应。"
        },
        {
          "k": "无效",
          "v": "CT/支气管镜/免疫。"
        },
        {
          "k": "复发",
          "v": ">3 次/年查支扩。"
        },
        {
          "k": "避免",
          "v": "不长期按哮喘治疗而漏诊。"
        }
      ]
    },
    {
      "id": "D_FOREIGN_BODY",
      "type": "Disease",
      "name": "气道异物",
      "summary": "气道异物多见于 3 岁以下儿童，常有呛咳史；可表现为突发咳嗽、喘息、单侧呼吸音减弱，属急症。",
      "aliases": [
        "气道异物",
        "foreign body aspiration",
        "支气管异物"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Airway foreign body"
        },
        {
          "k": "定位",
          "v": "突发呛咳 × 单侧喘鸣 × 支气管镜"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_DEF",
      "type": "Definition",
      "name": "定义与高危年龄",
      "summary": "异物进入喉、气管或支气管造成部分或完全阻塞；3 岁以下最常见，属危及生命的急症。",
      "attrs": [
        {
          "k": "年龄",
          "v": "6 月龄–3 岁最高危。"
        },
        {
          "k": "物品",
          "v": "坚果、瓜子、骨头、小玩具、磁力珠、纽扣电池。"
        },
        {
          "k": "部位",
          "v": "喉、气管、左右主支气管。"
        }
      ],
      "details": [
        {
          "k": "高危年龄",
          "v": "异物吸入与吞入最常见于 3 岁以下儿童。",
          "quote": "Aspiration and ingestion of a foreign body is most frequently seen in children younger than 3 years.",
          "src": "REF-FOREIGN-BODY2023"
        },
        {
          "k": "急症属性",
          "v": "气道异物始终是危及生命的急症，需要快速识别和处理。",
          "quote": "Foreign body aspiration is always a life-threatening, urgent state demanding quick recognition and treatment to avoid potentially lethal complications.",
          "src": "REF-FOREIGN-BODY2023"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_CAUSE",
      "type": "Cause",
      "name": "高危因素",
      "summary": "幼儿用口探索、咀嚼不充分、进食时哭闹/跑跳；成人喂食坚果/瓜子等高风险食物。",
      "attrs": [
        {
          "k": "年龄",
          "v": "3 岁以下口含物品探索。"
        },
        {
          "k": "进食",
          "v": "边吃边玩、哭闹、跑跳。"
        },
        {
          "k": "食物",
          "v": "花生、瓜子、坚果、果冻、带骨鱼/鸡。"
        },
        {
          "k": "物品",
          "v": "小零件、磁力珠、纽扣电池。"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "突发呛咳、喘息、呼吸困难、单侧呼吸音减弱；完全阻塞可迅速窒息。",
      "attrs": [
        {
          "k": "呛咳",
          "v": "进食/玩耍时突发剧烈咳嗽。"
        },
        {
          "k": "呼吸",
          "v": "喘息、吸气性喉鸣、呼吸困难。"
        },
        {
          "k": "完全阻塞",
          "v": "不能说话/咳嗽、发绀、意识丧失。"
        },
        {
          "k": "延迟",
          "v": "反复肺炎、肺不张、同一部位感染。"
        }
      ],
      "details": [
        {
          "k": "症状谱",
          "v": "症状可从咳嗽、喘鸣、呼吸困难、发绀到呼吸停止，取决于梗阻部位。",
          "quote": "Symptoms of aspiration can range from coughing, stridor, dyspnea, cyanosis, whizzing to respiratory arrest, depending on the part of airway that is obstructed.",
          "src": "REF-FOREIGN-BODY2023"
        },
        {
          "k": "完全阻塞",
          "v": "完全气道阻塞表现为突发呼吸窘迫、不能说话或咳嗽。",
          "quote": "Complete airway obstruction can be recognized as the onset of sudden respiratory distress associated with inability to speak or cough",
          "src": "REF-FOREIGN-BODY2023"
        },
        {
          "k": "支气管异物",
          "v": "支气管异物症状可很轻，常表现为单侧喘鸣和呼吸音减低。",
          "quote": "Bronchial foreign bodies may produce minimal symptoms; unilateral whizzing and decreasing breath sound unilaterally are usually seen",
          "src": "REF-FOREIGN-BODY2023"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "详细询问呛咳史、体格检查、胸片/透视；胸片可正常，不能排除异物；必要时支气管镜。",
      "attrs": [
        {
          "k": "病史",
          "v": "呛咳史、进食/玩耍场景、异物种类。"
        },
        {
          "k": "体检",
          "v": "单侧喘鸣/呼吸音减低、三凹征、发绀。"
        },
        {
          "k": "影像",
          "v": "胸片/透视；CT 按需；不因胸片正常排除。"
        },
        {
          "k": "镜检",
          "v": "疑似即支气管镜，兼具诊断和治疗。"
        }
      ],
      "details": [
        {
          "k": "胸片",
          "v": "胸片是首选影像，可帮助确认但不能排除异物。",
          "quote": "the first diagnostic procedure is chest radiography which can help confirm the diagnosis but not rule it out as a possibility.",
          "src": "REF-FOREIGN-BODY2023"
        },
        {
          "k": "正常胸片",
          "v": "约 50% 气管异物、25% 支气管异物胸片可正常。",
          "quote": "scans are normal in about 50% of tracheal inhalation cases, and in 25% of bronchial inhalation",
          "src": "REF-FOREIGN-BODY2023"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_NA",
      "type": "NursingAssessment",
      "name": "气道与呼吸评估",
      "summary": "立即评估气道是否完全阻塞、呼吸做功、血氧和意识；详细记录呛咳史和异物信息。",
      "attrs": [
        {
          "k": "气道",
          "v": "能否说话/咳嗽、有无吸气性喉鸣。"
        },
        {
          "k": "呼吸",
          "v": "频率、三凹征、发绀、SpO₂。"
        },
        {
          "k": "意识",
          "v": "烦躁、嗜睡、意识丧失。"
        },
        {
          "k": "病史",
          "v": "异物种类、时间、进食情况。"
        }
      ],
      "details": [
        {
          "k": "识别",
          "v": "基层人员应识别异物吸入导致的呼吸衰竭征象并给予初始处理。",
          "quote": "Primary care providers should be trained to recognize signs and symptoms of respiratory failure caused by foreign body aspiration, and to give proper initial care",
          "src": "REF-FOREIGN-BODY2023"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_NM",
      "type": "NursingMeasure",
      "name": "急救配合与术前护理",
      "summary": "完全阻塞按儿科基础生命支持流程；不完全阻塞保持安静、氧疗、禁食，准备支气管镜。",
      "attrs": [
        {
          "k": "完全阻塞",
          "v": "1 岁以上海姆立克/腹部冲击；婴儿拍背压胸。"
        },
        {
          "k": "不完全阻塞",
          "v": "不要盲目抠挖，保持安静、氧疗。"
        },
        {
          "k": "禁食",
          "v": "按急诊手术准备，记录最后进食时间。"
        },
        {
          "k": "配合",
          "v": "安抚家长，准备支气管镜/麻醉。"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_TX",
      "type": "Treatment",
      "name": "支气管镜取出",
      "summary": "疑似或确诊气道异物均应支气管镜；高度怀疑用硬质支气管镜；无法取出时手术。",
      "attrs": [
        {
          "k": "硬镜",
          "v": "高度怀疑/复杂异物首选，全身麻醉。"
        },
        {
          "k": "软镜",
          "v": "部分病例诊断/取出，按条件。"
        },
        {
          "k": "手术",
          "v": "内镜失败/穿孔/大出血时开胸。"
        },
        {
          "k": "术后",
          "v": "观察气道水肿、感染、气胸。"
        }
      ],
      "details": [
        {
          "k": "镜检",
          "v": "指南建议任何疑似或确诊气道异物均行支气管镜。",
          "quote": "Guidelines recommend performing bronchoscopy in any suspected or confirmed foreign body aspiration",
          "src": "REF-FOREIGN-BODY2023"
        },
        {
          "k": "手术边界",
          "v": "支气管镜无法取出者需气管切开或开胸/肺切除，开胸率低于 1%–2.5%。",
          "quote": "Foreign bodies that cannot be removed by bronchoscopy require tracheostomy or open thoracotomy and bronchotomy or lung resection. Thoracotomy has been reported to be necessary in less than 1% to 2.5% of cases",
          "src": "REF-FOREIGN-BODY2023"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "肺炎、肺不张、肺脓肿、气胸、窒息；延迟诊断增加并发症风险。",
      "attrs": [
        {
          "k": "肺",
          "v": "肺炎、肺不张、肺脓肿。"
        },
        {
          "k": "胸膜",
          "v": "气胸、纵隔气肿。"
        },
        {
          "k": "气道",
          "v": "喉水肿、支气管痉挛、窒息。"
        },
        {
          "k": "远期",
          "v": "反复感染、支气管扩张。"
        }
      ],
      "details": [
        {
          "k": "延迟诊断",
          "v": "约 15% 延迟诊断者发生肺炎、肺不张和脓肿等并发症。",
          "quote": "in 15% of aspirated foreign bodies that were diagnosed later on, develop complications such as pneumonia, atelectasis and abscesses",
          "src": "REF-FOREIGN-BODY2023"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_PR",
      "type": "Prevention",
      "name": "预防与宣教",
      "summary": "3 岁以下避免坚果/瓜子/果冻、小零件、磁力珠和纽扣电池；进食时不跑跳/哭闹；家长学习急救。",
      "attrs": [
        {
          "k": "食物",
          "v": "坚果、瓜子、果冻、带骨肉；切小块。"
        },
        {
          "k": "物品",
          "v": "小零件、磁力珠、纽扣电池远离幼儿。"
        },
        {
          "k": "进食",
          "v": "坐定进食，不跑跳/哭闹/逗笑。"
        },
        {
          "k": "急救",
          "v": "家长/教师学习儿科基础生命支持。"
        }
      ],
      "details": [
        {
          "k": "预防优先",
          "v": "预防异物吸入和吞入仍是最好的治疗。",
          "quote": "prevention of foreign body aspiration and ingestion is still the best therapy.",
          "src": "REF-FOREIGN-BODY2023"
        },
        {
          "k": "高风险食物",
          "v": "3 岁以下不应食用爆米花、花生、坚果、生果蔬等高风险食物。",
          "quote": "children below three years of age should not consume high-risk food such as popcorn, peanuts or other nuts, raw fruits and vegetables",
          "src": "REF-FOREIGN-BODY2023"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_S2",
      "type": "SymptomSign",
      "name": "延迟诊断表现",
      "summary": "反复肺炎、同一部位感染、持续喘鸣/肺不张提示陈旧异物。",
      "attrs": [
        {
          "k": "反复",
          "v": "同一肺叶/段肺炎。"
        },
        {
          "k": "喘鸣",
          "v": "单侧、持续。"
        },
        {
          "k": "肺不张",
          "v": "影像/体征。"
        },
        {
          "k": "病史",
          "v": "呛咳史可能被遗忘。"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_EXAM2",
      "type": "Exam",
      "name": "影像与镜检选择",
      "summary": "胸片正常不能排除；CT/透视按需；高度怀疑直接硬镜。",
      "attrs": [
        {
          "k": "胸片",
          "v": "可正常，不能排除。"
        },
        {
          "k": "透视",
          "v": "双相/吸气呼气相。"
        },
        {
          "k": "CT",
          "v": "复杂/延迟病例。"
        },
        {
          "k": "镜检",
          "v": "疑似即支气管镜。"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_NA2",
      "type": "NursingAssessment",
      "name": "院前与转运评估",
      "summary": "评估气道完全/不完全阻塞、呼吸循环，准备转运和禁食。",
      "attrs": [
        {
          "k": "气道",
          "v": "能否说话/咳嗽。"
        },
        {
          "k": "呼吸",
          "v": "三凹征、发绀、SpO₂。"
        },
        {
          "k": "循环",
          "v": "心率、意识。"
        },
        {
          "k": "转运",
          "v": "氧疗、监护、禁食。"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_NM2",
      "type": "NursingMeasure",
      "name": "术后观察与宣教",
      "summary": "术后观察喉水肿、感染、气胸；宣教高风险食物/物品。",
      "attrs": [
        {
          "k": "气道",
          "v": "喉鸣、呼吸困难、低氧。"
        },
        {
          "k": "感染",
          "v": "发热、肺部体征。"
        },
        {
          "k": "气胸",
          "v": "胸痛、呼吸音减低。"
        },
        {
          "k": "预防",
          "v": "坚果/小零件/纽扣电池。"
        }
      ]
    },
    {
      "id": "FOREIGN_BODY_TX2",
      "type": "Treatment",
      "name": "复杂异物与手术",
      "summary": "硬镜为主；失败/穿孔/大出血手术；ECMO 仅极端病例。",
      "attrs": [
        {
          "k": "硬镜",
          "v": "高度怀疑/复杂异物。"
        },
        {
          "k": "软镜",
          "v": "部分病例。"
        },
        {
          "k": "手术",
          "v": "内镜失败/并发症。"
        },
        {
          "k": "ECMO",
          "v": "极端低氧/稳定后取出。"
        }
      ]
    },
    {
      "id": "D_PERTUSSIS",
      "type": "Disease",
      "name": "百日咳",
      "summary": "百日咳由百日咳鲍特菌引起，表现为阵发性痉挛性咳嗽、鸡鸣样回声和咳后呕吐；婴儿可表现呼吸暂停。",
      "aliases": [
        "百日咳",
        "pertussis",
        "whooping cough"
      ],
      "attrs": [
        {
          "k": "英文",
          "v": "Pertussis"
        },
        {
          "k": "定位",
          "v": "阵发性痉挛性咳嗽 × 鸡鸣样回声 × 大环内酯类"
        }
      ]
    },
    {
      "id": "PERTUSSIS_DEF",
      "type": "Definition",
      "name": "定义与病程",
      "summary": "百日咳鲍特菌引起的高传染性呼吸道感染，典型病程分卡他期、痉咳期和恢复期，持续约 6–12 周。",
      "attrs": [
        {
          "k": "病原",
          "v": "百日咳鲍特菌。"
        },
        {
          "k": "传染",
          "v": "飞沫传播，卡他期传染性最强。"
        },
        {
          "k": "病程",
          "v": "约 6–12 周，咳嗽可持续更久。"
        }
      ],
      "details": [
        {
          "k": "定义",
          "v": "百日咳是百日咳鲍特菌引起的高传染性呼吸道疾病。",
          "quote": "Pertussis, also known as whooping cough, is a highly transmissible respiratory disease caused by Bordetella pertussis (B. pertussis).",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "三期",
          "v": "典型病程分卡他期（1–2 周）、痉咳期（2–6 周）和恢复期。",
          "quote": "The typical disease progresses through three distinct clinical stages: the catarrhal phase (1–2 weeks), the paroxysmal phase (2–6 weeks), and the convalescent phase.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_PATH",
      "type": "Pathogen",
      "name": "病原与流行病学",
      "summary": "百日咳鲍特菌；近年国内外报告增加，学龄儿童/成人成为婴儿感染的重要传染源，国内大环内酯耐药常见。",
      "attrs": [
        {
          "k": "病原",
          "v": "百日咳鲍特菌。"
        },
        {
          "k": "传染源",
          "v": "学龄儿童/成人轻症/无症状者。"
        },
        {
          "k": "高危",
          "v": "≤3 月龄、未接种、早产/低体重。"
        },
        {
          "k": "耐药",
          "v": "国内 ERBP 常见，影响经验治疗。"
        }
      ],
      "details": [
        {
          "k": "耐药",
          "v": "国内婴儿百日咳报告增加，致病株对大环内酯类耐药常见。",
          "quote": "近十年来,国内婴儿百日咳报告病例数明显上升,且致病株对大环内酯类药物耐药常见",
          "src": "REF-CAP2024"
        },
        {
          "k": "年龄变化",
          "v": "疾病负担从婴儿向学龄儿童和成人转移，后者成为婴儿的主要传染源。",
          "quote": "The burden of pertussis has also changed from infants to school children and adults, and these age groups have consequently become the main source of infection for vulnerable population including infants and newborns.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_S",
      "type": "SymptomSign",
      "name": "症状与危险信号",
      "summary": "阵发性痉挛性咳嗽、鸡鸣样回声、咳后呕吐；婴儿可仅表现为呼吸暂停、发绀、心动过缓。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "阵发、成串、夜间加重，咳后呕吐。"
        },
        {
          "k": "回声",
          "v": "吸气末鸡鸣样 whoop。"
        },
        {
          "k": "婴儿",
          "v": "呼吸暂停、发绀、喂养困难。"
        },
        {
          "k": "并发症",
          "v": "肺炎、气胸、脑病、肺动脉高压。"
        }
      ],
      "details": [
        {
          "k": "痉咳期",
          "v": "痉咳期表现为成串、剧烈咳嗽，吸气末出现高调鸡鸣样回声。",
          "quote": "During the paroxysmal phase, individuals typically experience prolonged, repeated, or violent coughing episodes characterized by a high-pitched \"whoop\" sound as they finally inhale at the end of a coughing fit.",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "婴儿",
          "v": "婴儿反复呼吸暂停、 choking、发绀或心动过缓需警惕。",
          "quote": "Infants experiencing recurrent episodes of apnea, choking, cyanosis, or bradycardia, unexplained by any other reasons.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_EXAM",
      "type": "Exam",
      "name": "诊断与评估",
      "summary": "鼻咽拭子 qPCR/培养、PT-IgG 抗体、血常规；白细胞和淋巴细胞明显升高支持诊断。",
      "attrs": [
        {
          "k": "病原",
          "v": "鼻咽拭子 qPCR/培养；早期阳性率高。"
        },
        {
          "k": "血清",
          "v": "PT-IgG，病程 >1 月/回顾诊断。"
        },
        {
          "k": "血常规",
          "v": "白细胞/淋巴细胞升高，CRP 多正常。"
        },
        {
          "k": "重症",
          "v": "血气、胸片、超声/心功能。"
        }
      ],
      "details": [
        {
          "k": "qPCR",
          "v": "荧光定量 PCR 常用于检测百日咳鲍特菌核酸。",
          "quote": "The fluorescent quantitative polymerase chain reaction (qPCR) method is frequently used to detect nucleic acids in B. pertussis in clinical settings.",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "培养",
          "v": "鼻咽拭子培养可分离百日咳鲍特菌。",
          "quote": "B. pertussis can be isolated from respiratory excretions, usually nasopharyngeal swabs, through culture techniques.",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "血常规",
          "v": "卡他期末/痉咳期白细胞常 20–50×10⁹/L，以淋巴细胞为主。",
          "quote": "Peripheral blood white blood cell (WBC) count increased markedly, usually 20–50 × 109/L, at the end of the catarrhal period and during the spasmodic paroxysmal coughing phase.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_NA",
      "type": "NursingAssessment",
      "name": "痉咳、氧合与高危评估",
      "summary": "监测痉咳频率/发绀/呼吸暂停、血氧、喂养和体重；识别≤3 月龄、未接种、早产等重症高危。",
      "attrs": [
        {
          "k": "呼吸",
          "v": "痉咳、发绀、呼吸暂停、SpO₂。"
        },
        {
          "k": "喂养",
          "v": "咳后呕吐、奶量、体重。"
        },
        {
          "k": "高危",
          "v": "年龄、免疫史、早产、心肺基础病。"
        },
        {
          "k": "并发症",
          "v": "发热、肺部体征、意识、循环。"
        }
      ],
      "details": [
        {
          "k": "重症高危",
          "v": "重症高危包括 ≤3 月龄、未接种/未完成基础免疫、早产/低出生体重、先心病、白细胞>20×10⁹/L、呼吸暂停/发绀、混合感染。",
          "quote": "The high-risk cases for severe pertussis in children include the following: (1) infants aged three months or younger; (2) absence of vaccination or incomplete primary immunization with pertussis-containing vaccines; (3) premature birth, newborns with low birth weight, or those with an Apgar score below 8; (4) presence of underlying conditions, including severe congenital heart disease; (5) peripheral blood leukocyte count exceeding 20 × 109/L and lymphocyte count exceeding 10 × 109/L; (6) manifestation of apnea or cyanosis following the onset of symptoms; and (7) coexistence of mixed infection or concurrent pneumonia.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_NM",
      "type": "NursingMeasure",
      "name": "隔离、氧疗与喂养护理",
      "summary": "呼吸道隔离至有效抗菌 5 天或痉咳 21 天；低氧及时氧疗；婴儿可鼻饲防误吸，痉咳时侧卧/头偏。",
      "attrs": [
        {
          "k": "隔离",
          "v": "呼吸道隔离，戴口罩，通风。"
        },
        {
          "k": "痉咳",
          "v": "侧卧/头偏，清理口鼻分泌物，防误吸。"
        },
        {
          "k": "氧疗",
          "v": "低氧给氧，监测 SpO₂。"
        },
        {
          "k": "喂养",
          "v": "少量多次；呛咳明显鼻饲，记录体重。"
        }
      ],
      "details": [
        {
          "k": "隔离",
          "v": "确诊百日咳应严格呼吸道隔离，防止传播。",
          "quote": "Patients diagnosed with pertussis should be strictly isolated in compliance with respiratory infectious disease protocols to prevent the spread of the disease.",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "氧疗",
          "v": "低氧应及时氧疗，保证氧合。",
          "quote": "In cases with hypoxia, oxygen therapy should be promptly administered to ensure adequate oxygenation.",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "鼻饲",
          "v": "婴儿可鼻饲以防止误吸和吸入性肺炎。",
          "quote": "Nasal feeding may be employed to prevent aspiration and minimize the risk of aspiration pneumonia in infants.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_TX",
      "type": "Treatment",
      "name": "抗菌治疗与重症支持",
      "summary": "敏感株可用大环内酯；>2 月龄国内首选口服 TMP-SMX；<2 月龄/重症/磺胺过敏用哌拉西林或头孢哌酮舒巴坦。",
      "attrs": [
        {
          "k": "TMP-SMX",
          "v": ">2 月龄，14 d；监测肾损伤/皮疹/G-6-PD。"
        },
        {
          "k": "大环内酯",
          "v": "敏感株；阿奇霉素/红霉素/克拉霉素。"
        },
        {
          "k": "重症",
          "v": "哌拉西林/头孢哌酮舒巴坦；氧疗/机械通气。"
        },
        {
          "k": "支持",
          "v": "营养、补液、吸痰、ECMO 按需。"
        }
      ],
      "details": [
        {
          "k": "首选",
          "v": "红霉素敏感株可用大环内酯；>2 月龄口服 TMP-SMX 为初始选择。",
          "quote": "Macrolides can still be used to treat confirmed erythromycin-sensitive B. pertussis (ESBP) infections, whereas oral trimethoprim–sulfamethoxazole therapy is the initial treatment option for children older than two months.",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "婴儿/重症",
          "v": "<2 月龄、重症或磺胺过敏者静脉用哌拉西林或头孢哌酮舒巴坦。",
          "quote": "For infants younger than two months, severe patients, or those exhibiting a high degree of sulfonamide allergy, intravenous administration of piperacillin or cefoperazone–sulbactam is advised.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_C",
      "type": "Complication",
      "name": "并发症",
      "summary": "肺炎最常见；婴儿可呼吸暂停、窒息、肺不张、气胸、肺动脉高压、脑病甚至死亡。",
      "attrs": [
        {
          "k": "肺",
          "v": "肺炎、肺不张、气胸。"
        },
        {
          "k": "婴儿",
          "v": "呼吸暂停、窒息、喂养困难。"
        },
        {
          "k": "重症",
          "v": "肺动脉高压、呼吸衰竭、脑病。"
        },
        {
          "k": "死亡",
          "v": "小婴儿高风险，需早期识别。"
        }
      ],
      "details": [
        {
          "k": "肺炎",
          "v": "肺炎是最常见并发症，尤其 <6 月龄婴儿。",
          "quote": "Pneumonia is the most prevalent complication and is often triggered by various bacteria",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "其他",
          "v": "可发生肺不张、气胸、纵隔/皮下气肿；重症可脑病、肺动脉高压、呼吸衰竭。",
          "quote": "In some children, it may lead to the development of atelectasis, pneumothorax, mediastinal emphysema, subcutaneous emphysema",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_PR",
      "type": "Prevention",
      "name": "预防与随访",
      "summary": "按免疫规划接种 DTaP（3、4、5、18 月龄）；高危接触者药物预防；孕妇/家庭成员加强接种。",
      "attrs": [
        {
          "k": "儿童",
          "v": "3/4/5/18 月龄 DTaP，按免疫规划。"
        },
        {
          "k": "家庭",
          "v": "孕妇/照护者加强接种，减少婴儿暴露。"
        },
        {
          "k": "暴露后",
          "v": "高危接触者按医嘱药物预防。"
        },
        {
          "k": "隔离",
          "v": "有效抗菌 5 d 或痉咳 21 d 后评估。"
        }
      ],
      "details": [
        {
          "k": "DTaP",
          "v": "国内程序为 3、4、5、18 月龄共 4 剂 DTaP。",
          "quote": "According to the national immunization schedule, children are required to receive four doses of the DTaP vaccine at 3, 4, 5, and 18 months of age.",
          "src": "REF-PERTUSSIS2024"
        },
        {
          "k": "加强",
          "v": "疫苗保护力逐年下降，流行区建议对易感者加强接种。",
          "quote": "booster vaccination with the pertussis vaccine is suggested to strengthen immunity for all vulnerable individuals in areas where pertussis is epidemic.",
          "src": "REF-PERTUSSIS2024"
        }
      ]
    },
    {
      "id": "PERTUSSIS_S2",
      "type": "SymptomSign",
      "name": "不典型与婴儿表现",
      "summary": "学龄儿童/成人可仅慢性咳嗽；婴儿可仅呼吸暂停/发绀。",
      "attrs": [
        {
          "k": "学龄",
          "v": "轻症/慢性咳嗽，易漏诊。"
        },
        {
          "k": "婴儿",
          "v": "呼吸暂停、发绀、喂养困难。"
        },
        {
          "k": "痉咳",
          "v": "夜间、咳后呕吐。"
        },
        {
          "k": "预警",
          "v": "发绀、窒息、意识改变。"
        }
      ]
    },
    {
      "id": "PERTUSSIS_EXAM2",
      "type": "Exam",
      "name": "重症与耐药评估",
      "summary": "白细胞/淋巴细胞、血气、胸片和耐药基因用于重症/耐药判断。",
      "attrs": [
        {
          "k": "血象",
          "v": "WBC/淋巴细胞明显升高。"
        },
        {
          "k": "血气",
          "v": "低氧/呼吸衰竭。"
        },
        {
          "k": "胸片",
          "v": "肺炎/肺不张/气胸。"
        },
        {
          "k": "耐药",
          "v": "ERBP 基因/药敏。"
        }
      ]
    },
    {
      "id": "PERTUSSIS_NA2",
      "type": "NursingAssessment",
      "name": "家庭与隔离评估",
      "summary": "评估免疫史、家庭接触者、隔离条件和照护能力。",
      "attrs": [
        {
          "k": "免疫",
          "v": "DTaP 剂次/时间。"
        },
        {
          "k": "接触",
          "v": "家庭/学校/托幼。"
        },
        {
          "k": "隔离",
          "v": "单间/通风/口罩。"
        },
        {
          "k": "照护",
          "v": "能否观察呼吸暂停。"
        }
      ]
    },
    {
      "id": "PERTUSSIS_NM2",
      "type": "NursingMeasure",
      "name": "痉咳急救与家庭宣教",
      "summary": "痉咳时侧卧/头偏、吸痰、氧疗；家庭识别呼吸暂停和就医信号。",
      "attrs": [
        {
          "k": "体位",
          "v": "侧卧/头偏，防误吸。"
        },
        {
          "k": "吸引",
          "v": "口鼻分泌物，动作轻柔。"
        },
        {
          "k": "氧疗",
          "v": "低氧给氧。"
        },
        {
          "k": "宣教",
          "v": "疫苗、隔离、就医信号。"
        }
      ]
    },
    {
      "id": "PERTUSSIS_TX2",
      "type": "Treatment",
      "name": "耐药、重症与暴露后",
      "summary": "耐药/重症按共识选 TMP-SMX/哌拉西林等；高危接触者药物预防。",
      "attrs": [
        {
          "k": "耐药",
          "v": "TMP-SMX/哌拉西林/头孢哌酮舒巴坦。"
        },
        {
          "k": "重症",
          "v": "氧疗/通气/ECMO 按需。"
        },
        {
          "k": "暴露后",
          "v": "高危接触者预防。"
        },
        {
          "k": "隔离",
          "v": "有效抗菌 5 d 或痉咳 21 d。"
        }
      ]
    },
    {
      "id": "ANATOMY_UPPER",
      "type": "Anatomy",
      "name": "上呼吸道解剖特点",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。",
      "attrs": [
        {
          "k": "鼻咽与咽鼓管",
          "v": "鼻咽管短、平、直；咽鼓管宽、短，感染易波及中耳。"
        },
        {
          "k": "鼻腔",
          "v": "鼻腔短、无鼻毛，黏膜柔嫩、血管丰富，易充血肿胀导致鼻塞。"
        },
        {
          "k": "临床意义",
          "v": "上气道阻塞时以张口呼吸为主，易发生喂养困难。"
        },
        {
          "k": "来源",
          "v": "客户提供的结构参考；待《儿科护理学》/诸福棠原文核对。"
        }
      ],
      "styleType": "Anatomy",
      "shared": true
    },
    {
      "id": "ANATOMY_LOWER",
      "type": "Anatomy",
      "name": "下呼吸道解剖特点",
      "summary": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "气管支气管",
          "v": "气管支气管相对狭窄，软骨柔软，黏膜血管丰富，炎症时易肿胀狭窄。"
        },
        {
          "k": "纤毛与肺泡",
          "v": "纤毛运动差、清除能力弱；肺泡数量少、弹力组织发育差。"
        },
        {
          "k": "临床意义",
          "v": "分泌物易潴留，易发生气道阻塞、肺不张；代偿能力弱，病情变化快。"
        },
        {
          "k": "来源",
          "v": "客户提供的结构参考；待《儿科护理学》/诸福棠原文核对。"
        }
      ],
      "styleType": "Anatomy",
      "shared": true
    },
    {
      "id": "CAT_URI_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "发热、鼻塞流涕与咳嗽是最常见的三组表现；血常规只在需要与细菌感染鉴别时使用。",
      "attrs": [
        {
          "k": "发热",
          "v": "上呼吸道感染常伴发热；退热以患儿舒适为目标，首选对乙酰氨基酚或布洛芬。"
        },
        {
          "k": "鼻塞流涕",
          "v": "普通感冒常见鼻塞、流涕、打喷嚏；可用含伪麻黄碱制剂缓解，婴儿慎用局部减充血剂。"
        },
        {
          "k": "咳嗽",
          "v": "上呼吸道感染可引起急性咳嗽；儿童应少用镇咳药，多痰或肺淤血时禁用。"
        },
        {
          "k": "血常规",
          "v": "病毒性上感白细胞总数多不高或偏低；细菌感染时白细胞和中性粒细胞可增高。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_URI_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "普通感冒即急性鼻咽炎，是上呼吸道感染中最常见的类型，病程多在 7～10 天内减轻。",
      "attrs": [
        {
          "k": "普通感冒的定义与病程",
          "v": "普通感冒即急性鼻咽炎，是上呼吸道感染最常见的类型；症状多于 7～10 天内减轻。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_URI_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "以病毒为主，不应常规使用抗菌药物；反复感染需评估营养、免疫与气道因素。",
      "attrs": [
        {
          "k": "呼吸道病毒",
          "v": "鼻病毒、呼吸道合胞病毒、流感/副流感病毒、腺病毒等是急性上呼吸道感染的常见病原。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_URI_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿鼻咽管短而平直、鼻腔无鼻毛，感染后易鼻塞、喂养困难，并可波及中耳。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_URI_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "以退热、缓解鼻塞流涕、补液和休息为主；诊断不明时慎用解热镇痛药，不可滥用糖皮质激素退热。",
      "attrs": [
        {
          "k": "对症治疗",
          "v": "以退热、缓解鼻塞流涕、补液和休息为主；不常规使用抗菌药物。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_URI_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "护理重点是症状观察、退热与补液、鼻部护理、手卫生与交叉感染预防。",
      "attrs": [
        {
          "k": "症状与用药评估",
          "v": "评估发热程度、精神状态、补水与既往用药，避免多种退热药叠加或掩盖病情。"
        },
        {
          "k": "一般护理与补液边界",
          "v": "适当卧床休息、多饮水、清淡饮食，保持鼻咽口腔卫生；能口服者首选口服，避免盲目静脉补液。"
        },
        {
          "k": "手卫生与呼吸道隔离",
          "v": "养成卫生习惯、注意手卫生与咳嗽礼仪，减少家庭和托幼机构交叉感染。"
        },
        {
          "k": "营养与休息",
          "v": "注意营养、饮食习惯与增强体质，保证休息与恢复。"
        },
        {
          "k": "鼻塞用药护理",
          "v": "鼻塞流涕可用减充血剂缓解，但连续使用不宜超过 7 天；长期鼻腔用药需警惕药物性鼻炎和反跳性充血。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_URI_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "普通感冒症状可与多种传染病前驱期相似，需结合流行病学史与体征动态判断病情演变并排除其他疾病。",
      "attrs": [
        {
          "k": "病情演变与鉴别观察",
          "v": "普通感冒症状可与多种传染病前驱期相似，护理观察要结合流行病学史、接触史与体征，动态判断病情演变。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_URI_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "普通感冒可并发鼻窦炎、中耳炎、气管-支气管炎乃至肺炎。",
      "attrs": [
        {
          "k": "鼻窦炎、中耳炎与肺炎",
          "v": "普通感冒可波及邻近器官或向下蔓延，引起鼻窦炎、中耳炎、气管-支气管炎乃至肺炎。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_URI_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "手卫生、咳嗽礼仪、通风与避开呼吸道感染者；普通感冒尚无疫苗，流感疫苗对普通感冒无效。",
      "attrs": [
        {
          "k": "卫生习惯与交叉感染预防",
          "v": "手卫生、咳嗽礼仪、通风与避免接触呼吸道感染者。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_BRON_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "以咳嗽、咳痰为主诉，喘息可伴发；症状迅速加重或出现严重征象时须重新评估并考虑肺炎等替代诊断。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "主要表现，可为干咳或伴痰；儿童镇咳药应少用。"
        },
        {
          "k": "咳痰",
          "v": "痰液黏稠不易咳出时，祛痰药与雾化吸入有助于排痰。"
        },
        {
          "k": "喘息",
          "v": "部分急性支气管炎患儿伴喘息，雾化方案需与哮喘/毛细支气管炎鉴别。"
        },
        {
          "k": "诊断与再评估",
          "v": "以临床诊断为主；症状迅速加重或出现严重征象时须重新评估，并考虑肺炎等替代诊断。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_BRON_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "急性支气管炎是下呼吸道感染，气道暂时性炎症导致咳嗽与咳痰，最长可持续 3 周。",
      "attrs": [
        {
          "k": "急性支气管炎的定义",
          "v": "下呼吸道感染，气道暂时性炎症导致咳嗽、咳痰，病程最长约 3 周。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_BRON_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "多为病毒感染，也可为细菌感染；反复气管支气管炎多与致病微生物持续存在有关。",
      "attrs": [
        {
          "k": "呼吸道病原微生物",
          "v": "病毒、细菌、支原体等均可参与，需结合临床与病原学判断。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_BRON_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "气管支气管相对狭窄、纤毛清除能力弱、肺泡少，分泌物易潴留并可能发生肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_BRON_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "不常规使用抗菌药物（对整体病情无改善）；不推荐黏液溶解剂，也不常规使用支气管舒张剂或激素。",
      "attrs": [
        {
          "k": "抗菌药物与对症用药边界",
          "v": "不常规使用抗菌药物；不推荐黏液溶解剂，也不常规使用支气管舒张剂或糖皮质激素。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_BRON_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "评估痰液性状与排痰能力，做好雾化吸入与拍背排痰，并交代家庭自我照护。",
      "attrs": [
        {
          "k": "痰液性状与排痰能力",
          "v": "黏稠分泌物和黏液脓栓可阻塞气道，护理评估要关注痰液性状、咳出能力与气道阻塞风险。"
        },
        {
          "k": "雾化吸入",
          "v": "雾化前评估、体位与装置选择，雾化后拍背排痰并观察反应。"
        },
        {
          "k": "家庭自我照护指导",
          "v": "向家长说明急性咳嗽的自然病程与就医信号；可尝试蜂蜜等证据有限的自我照护措施，1 岁以上才可食用蜂蜜。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_BRON_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "急性咳嗽通常持续 3～4 周；症状迅速加重、3～4 周不改善或全身状况恶化时应就医。",
      "attrs": [
        {
          "k": "病程与就医信号",
          "v": "急性咳嗽通常持续 3–4 周；护理评估要交代自然病程，并识别症状迅速加重、迁延不愈或全身状况恶化等就医信号。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_BRON_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "需警惕心肺衰竭与脓毒症等严重转归；基础病、免疫抑制与早产儿属于高危人群。",
      "attrs": [
        {
          "k": "重症转归与高危人群",
          "v": "需警惕心肺衰竭与脓毒症等严重转归；基础病、免疫抑制与早产儿风险更高。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_BRON_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "及时处理鼻咽部病灶，避免反复上呼吸道感染治疗不当致病情向下蔓延，并养成良好卫生习惯。",
      "attrs": [
        {
          "k": "呼吸道感染预防",
          "v": "减少反复上呼吸道感染、及时处理鼻咽部病灶，避免病情向下蔓延。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_BCH_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "以咳嗽、喘息为主要表现，喂养困难与呼吸暂停是关键警示；诊断以临床评估为主。",
      "attrs": [
        {
          "k": "咳嗽",
          "v": "咳嗽可能持续约 3 周或更久，是家长最常问的残留症状。"
        },
        {
          "k": "喘息",
          "v": "婴幼儿首次喘息发作常为毛细支气管炎，而非哮喘。"
        },
        {
          "k": "诊断与病原判断",
          "v": "以临床评估与病毒感染判断为主；合并细菌感染极少，抗菌药物不常规使用。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_BCH_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "婴幼儿病毒性下呼吸道感染，毛细支气管炎 80% 以上由呼吸道合胞病毒引起。",
      "attrs": [
        {
          "k": "定义与疾病负担",
          "v": "婴幼儿病毒性下呼吸道感染；毛细支气管炎 80% 以上由呼吸道合胞病毒引起。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_BCH_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "呼吸道合胞病毒（RSV）是最常见病原，可导致婴幼儿下呼吸道疾病，包括毛细支气管炎。",
      "attrs": [
        {
          "k": "呼吸道合胞病毒",
          "v": "毛细支气管炎最常见病原，80% 以上由 RSV 引起。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_BCH_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿气道径窄、纤毛清除能力弱，感染后小气道阻塞与气体潴留明显，易出现喘息与喂养困难。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_BCH_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "以支持治疗为主（补液、氧疗、喂养与退热）；不常规用抗菌药物与支气管舒张剂，3% 高渗盐水雾化可缩短住院时间。",
      "attrs": [
        {
          "k": "支持治疗",
          "v": "无特效药；以喂养、补液、鼻腔清理和退热等支持治疗为主。"
        },
        {
          "k": "3% 高渗盐水雾化",
          "v": "可缩短住院时间、降低症状评分；轻症每日 3–4 次，重症按方案连续雾化后改为每日 3–4 次。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_BCH_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "呼吸费力与喂养脱水的评估、雾化与氧疗配合、喂养支持，以及家长解释与家庭安全信息。",
      "attrs": [
        {
          "k": "呼吸费力评估",
          "v": "观察呼吸做功：呻吟、鼻翼扇动、肋间凹陷、用腹部呼吸。"
        },
        {
          "k": "喂养与脱水评估",
          "v": "记录吃奶量、尿布次数与精神状态，识别脱水与疲劳。"
        },
        {
          "k": "家长解释与信心支持",
          "v": "向家长解释毛细支气管炎多为自限性、呼吸和喂养通常在 5 天内改善，可提高家庭照护信心。"
        },
        {
          "k": "喂养支持",
          "v": "少量多次喂养，保持鼻腔通畅；喂养困难加重时及时就医。"
        },
        {
          "k": "家庭观察与就医信号",
          "v": "向家长说明居家观察呼吸、喂养和精神反应；出现呼吸费力、呼吸暂停、发绀或拒食等危险信号时立即就医。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_BCH_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "病情可能快速恶化；呼吸暂停、发绀、反应差与极度疲惫是必须立即就医的危险信号。",
      "attrs": [
        {
          "k": "病情变化与就医信号",
          "v": "毛细支气管炎病情可能快速恶化，护理观察要能识别需要立即就医的信号。"
        },
        {
          "k": "呼吸暂停",
          "v": "呼吸暂停超过 10 秒是需要立即就医的危险信号。"
        },
        {
          "k": "发绀",
          "v": "口唇内侧或舌下发蓝提示缺氧，需立即就医。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_BCH_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "呼吸衰竭与呼吸暂停是危重转归，需紧急处理。",
      "attrs": [
        {
          "k": "呼吸衰竭与呼吸暂停",
          "v": "呼吸暂停、发绀、极度疲惫提示病情危重，需紧急处理。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_BCH_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "避免烟草烟雾暴露，减少病毒暴露机会（手卫生、减少人群接触）。",
      "attrs": [
        {
          "k": "避免烟草烟雾暴露",
          "v": "家中及车内不吸烟，避免二手烟/三手烟；烟雾会刺激气道、加重咳嗽和喘息。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_ASTHMA_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "反复喘息、咳嗽、气促为主，肺功能与支气管舒张试验是核心证据；夜间症状与吸入技术同样关键。",
      "attrs": [
        {
          "k": "喘息",
          "v": "反复发作的喘息，常在夜间和（或）清晨发作或加剧。"
        },
        {
          "k": "咳嗽",
          "v": "可为典型哮喘表现，也可为咳嗽变异性哮喘的唯一表现。"
        },
        {
          "k": "气促",
          "v": "发作时气促，可伴呼气相延长和哮鸣音。"
        },
        {
          "k": "肺功能",
          "v": "所有哮喘患者（除学龄前或危及生命发作外）均强烈建议做肺功能检查。"
        },
        {
          "k": "峰流速与支气管舒张试验",
          "v": "5 岁以上可测 PEF/FEV1，支气管舒张后上升 ≥15% 支持诊断。"
        },
        {
          "k": "过敏原检测",
          "v": "过敏原检测阳性可作为咳嗽变异性哮喘的辅助诊断依据。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_ASTHMA_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "以慢性气道炎症与气道高反应性为特征的异质性疾病，表现为反复发作的喘息、咳嗽、气促、胸闷。",
      "attrs": [
        {
          "k": "定义与疾病负担",
          "v": "以慢性气道炎症与气道高反应性为特征的异质性疾病，是儿童期最常见的慢性呼吸道疾病之一。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_ASTHMA_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "本病无单一致病病原；本类汇总诱因与暴露因素：变应原、冷空气、理化刺激、病毒感染、运动与烟草烟雾。",
      "attrs": [
        {
          "k": "诱因与过敏原",
          "v": "变应原、冷空气、理化刺激、病毒性呼吸道感染和运动均可诱发哮喘症状。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_ASTHMA_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "慢性气道炎症使气道高反应，气道重塑与阻塞性通气功能障碍是气流受限的解剖基础。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_ASTHMA_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "以含 ICS 的药物为基石，配合 SABA 缓解与必要的全身激素；低剂量联合方案兼顾疗效与生长发育。",
      "attrs": [
        {
          "k": "吸入糖皮质激素",
          "v": "含 ICS 的药物是所有哮喘严重度患者的治疗基石。"
        },
        {
          "k": "速效 β2 受体激动剂",
          "v": "哮喘/喘息急性发作的首选药物，常用沙丁胺醇、特布他林。"
        },
        {
          "k": "全身糖皮质激素",
          "v": "儿童危重哮喘的一线药物，应尽早使用；好转后改口服并逐渐减量。"
        },
        {
          "k": "氧疗",
          "v": "危重哮喘均有低氧血症，需湿化高浓度氧，维持 SpO2 ≥0.95。"
        },
        {
          "k": "白三烯受体拮抗剂",
          "v": "用于过敏原/运动诱发哮喘；与 ICS 联合可减少激素用量。"
        },
        {
          "k": "孟鲁司特",
          "v": "白三烯受体拮抗剂，可用于过敏原/运动诱发哮喘，与 ICS 联合可减少激素用量。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_ASTHMA_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "吸入技术训练、书面哮喘行动计划、诱因回避与自我管理教育是护理三条主线。",
      "attrs": [
        {
          "k": "吸入技术与依从性评估",
          "v": "每次随访检查吸入技术、依从性和诱因暴露。"
        },
        {
          "k": "触发因素暴露评估",
          "v": "评估变应原、病毒感染、污染物、烟草烟雾和药物等触发因素，结合过敏检测与家长观察寻找个体诱因。"
        },
        {
          "k": "依从性评估",
          "v": "评估用药依从性、吸入技术与副作用，是长期管理的一部分。"
        },
        {
          "k": "吸入技术训练",
          "v": "吸入技术决定药物是否真正到达气道，需反复示教与回示。"
        },
        {
          "k": "书面哮喘行动计划",
          "v": "让患儿/家长知道症状加重时如何识别、加药和求助。"
        },
        {
          "k": "诱因回避与教育",
          "v": "识别并回避变应原，减少症状触发。"
        },
        {
          "k": "哮喘教育与自我管理",
          "v": "教育内容覆盖诱因回避、发作先兆、家庭自我处理和行动计划，帮助家长和患儿逐步实现自我管理。"
        },
        {
          "k": "烟雾暴露回避",
          "v": "家庭与工作环境中的烟草烟雾是持续刺激，应主动询问并帮助回避。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_ASTHMA_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "按急性发作期、慢性持续期与临床缓解期分期，结合日间/夜间症状、憋醒、活动受限与缓解药使用频率评估控制水平。",
      "attrs": [
        {
          "k": "分期与控制评估",
          "v": "按临床表现和肺功能分为急性发作期、慢性持续期和临床缓解期，据此调整护理与用药。"
        },
        {
          "k": "夜间症状",
          "v": "夜间憋醒或清晨症状加重是哮喘控制评估的重要维度。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_ASTHMA_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "哮喘危重状态与呼吸衰竭是主要急性并发症。",
      "attrs": [
        {
          "k": "哮喘危重状态",
          "v": "常规缓解药后仍有严重或进行性呼吸困难，称哮喘危重状态，可危及生命。"
        },
        {
          "k": "呼吸衰竭",
          "v": "重症哮喘可合并呼吸性酸中毒、呼吸肌疲劳，甚至死亡。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_ASTHMA_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "定期评估与随访、流感疫苗接种、避免烟草烟雾与诱因暴露。",
      "attrs": [
        {
          "k": "定期评估与随访",
          "v": "定期评估、监测并调整治疗，是哮喘长期管理的一部分。"
        },
        {
          "k": "流感疫苗接种",
          "v": "每年接种流感疫苗可降低流感感染风险。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_CC_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "咳嗽超过 4 周即慢性咳嗽；先做系统评估、病史与体格检查，再按年龄排查病因，胸片与肺功能按指征安排。",
      "attrs": [
        {
          "k": "慢性咳嗽",
          "v": "儿童呼吸系统最常见的症状之一，也是慢性咳嗽就诊的主诉。"
        },
        {
          "k": "胸部 X 线",
          "v": "慢性咳嗽患儿需做胸 X 线片，排除结构性/感染性病变。"
        },
        {
          "k": "肺通气功能",
          "v": "年龄适宜的慢性咳嗽患儿应做肺通气功能检查。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_CC_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "咳嗽症状持续超过 4 周称为慢性咳嗽；儿童病因与成人不同，不同年龄病因也有差别。",
      "attrs": [
        {
          "k": "定义与病因谱",
          "v": "咳嗽症状持续超过 4 周称为慢性咳嗽；儿童病因与成人不同，不同年龄病因也有差别。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_CC_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "本类汇总慢性咳嗽的主要病因：上气道咳嗽综合征、咳嗽变异性哮喘、感染后咳嗽与胃食管反流性咳嗽。",
      "attrs": [
        {
          "k": "上气道咳嗽综合征",
          "v": "鼻炎、鼻窦炎、慢性咽炎、扁桃体炎、鼻息肉、腺样体肥大等上气道疾病可引起慢性咳嗽。"
        },
        {
          "k": "咳嗽变异性哮喘",
          "v": "以持续咳嗽为主要表现，夜间/清晨或运动、冷空气后加重，支气管舒张剂诊断性治疗可缓解。"
        },
        {
          "k": "感染后咳嗽",
          "v": "急性呼吸道感染后咳嗽持续超过 4 周，胸片和肺功能多正常，常自限。"
        },
        {
          "k": "胃食管反流性咳嗽",
          "v": "阵发性咳嗽、夜间多发，可伴喂养困难、上腹不适或胸骨后烧灼感。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_CC_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "鼻后部滴流、鼻咽部慢性炎症与胃食管反流是慢性咳嗽的常见解剖与生理通路。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_CC_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "明确病因、针对病因治疗：上气道咳嗽综合征用抗组胺药、白三烯受体拮抗剂与鼻用激素；咳嗽变异性哮喘按哮喘常规推荐治疗。",
      "attrs": [
        {
          "k": "病因导向治疗",
          "v": "上气道咳嗽综合征可用抗组胺药、白三烯受体拮抗剂、鼻用糖皮质激素等针对性治疗。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_CC_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "病史采集、鼻腔与体位饮食护理、环境与诱因管理、心理支持、疫苗与随访依从性管理。",
      "attrs": [
        {
          "k": "病史与体格检查",
          "v": "系统评估咳嗽性质、时间、诱因、伴随症状和既往治疗反应。"
        },
        {
          "k": "诱因与加重因素评估",
          "v": "慢性咳嗽护理评估要寻找诱发和加重因素，包括过敏原、受凉、烟雾及共病。"
        },
        {
          "k": "鼻腔与体位饮食护理",
          "v": "鼻窦炎可做鼻腔灌洗、选用减充血药；胃食管反流相关咳嗽可调整体位、食物性状和进餐方式。"
        },
        {
          "k": "心因性咳嗽心理支持",
          "v": "对心因性咳嗽可在排除器质性疾病后给予心理疗法。"
        },
        {
          "k": "疫苗接种与感染预防",
          "v": "及时接种疫苗，预防呼吸道传染病和呼吸道感染，减少咳嗽复发诱因。"
        },
        {
          "k": "环境与诱因管理",
          "v": "避免接触过敏原、受凉和烟雾环境，减少咳嗽诱发与加重因素。"
        },
        {
          "k": "随访与用药依从",
          "v": "强调治疗后随访和再评估，帮助家长按计划复诊与用药。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_CC_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "治疗后症状未缓解须重新评估病因；咳嗽超过 8 周应考虑其他诊断，而不是反复加用镇咳药。",
      "attrs": [
        {
          "k": "疗效与再评估",
          "v": "治疗后症状未缓解时，护理随访要推动重新评估病因，而不是反复加用镇咳药。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_CC_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "咯血或脓痰提示严重肺部感染、支气管扩张等需要警惕的并发疾病。",
      "attrs": [
        {
          "k": "需警惕的并发疾病",
          "v": "咯血或脓痰提示严重肺部感染、支气管扩张等需警惕的并发疾病。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_CC_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "复诊与再评估是预防慢性咳嗽迁延的关键；同步管理环境、饮食与呼吸道感染。",
      "attrs": [
        {
          "k": "复诊与再评估",
          "v": "咳嗽超过 8 周仍未缓解，应重新考虑其他诊断。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_BO_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "持续咳嗽、喘息、运动不耐受且病程 6 周以上；HRCT 马赛克灌注征与肺功能不可逆阻塞是主要证据。",
      "attrs": [
        {
          "k": "持续咳嗽",
          "v": "持续或反复咳嗽、喘息，病程常达 6 周以上。"
        },
        {
          "k": "喘息与湿啰音",
          "v": "双肺广泛哮鸣音和湿啰音是最常见体征。"
        },
        {
          "k": "运动不耐受",
          "v": "运动耐受力差是 BO 的常见表现，反映慢性气流受限。"
        },
        {
          "k": "胸部 HRCT",
          "v": "HRCT 可见马赛克灌注征、支气管扩张、支气管壁增厚，是 BO 的主要影像征象。"
        },
        {
          "k": "肺功能",
          "v": "BO 肺功能特异性地表现为不可逆的阻塞性通气功能障碍。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_BO_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "细支气管炎性损伤所致的慢性气流受限综合征，是病理概念，感染后 BO 最常见。",
      "attrs": [
        {
          "k": "定义与病理基础",
          "v": "细支气管炎性损伤所致的慢性气流受限综合征；感染后 BO 最常见。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_BO_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "感染是儿童 BO 首位发病因素，腺病毒最常见；麻疹病毒与肺炎支原体感染后 BO 也较多见。",
      "attrs": [
        {
          "k": "腺病毒等感染",
          "v": "感染是儿童 BO 首位发病因素，感染后 BO 最常见病原为腺病毒；麻疹、肺炎支原体等也较多见。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_BO_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "细支气管上皮与上皮下组织受损后纤维化、管腔闭塞，形成不可逆阻塞性通气功能障碍。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_BO_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "糖皮质激素抑制炎症与纤维化（口服总疗程不超过 3 个月）；大环内酯类具抗炎特性，可改善部分患儿肺功能。",
      "attrs": [
        {
          "k": "糖皮质激素",
          "v": "可抑制炎症反应和纤维化形成；轻症可吸入，病情较重可全身应用并定期评估。"
        },
        {
          "k": "大环内酯类",
          "v": "阿奇霉素、红霉素具有抗炎特性，可改善部分 BO 患儿肺功能，需监测肝肾功能。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_BO_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "氧疗与家庭氧疗指导、肺部理疗、营养支持，以及呼吸形态与感染加重的评估。",
      "attrs": [
        {
          "k": "呼吸形态评估",
          "v": "观察呼吸频率、呼吸动度、鼻扇、三凹征与肺部啰音。"
        },
        {
          "k": "营养与生长监测",
          "v": "BO 能量消耗增加，护理评估要关注热卡摄入、体重与生长发育，保证免疫功能、减少反复感染。"
        },
        {
          "k": "家庭氧疗指导",
          "v": "持续低氧血症患儿需氧疗，目标 SpO2 94% 以上；家庭可通过氧气泵提供氧疗。"
        },
        {
          "k": "氧疗护理",
          "v": "持续低氧血症患儿应氧疗，目标 SpO2 94% 以上；家庭可用氧气泵。"
        },
        {
          "k": "肺部理疗",
          "v": "肺部理疗可改善分泌物潴留、减少痰量、辅助肺不张复张和呼吸肌康复。"
        },
        {
          "k": "营养支持",
          "v": "BO 患儿能量消耗增加，需保证足够热卡与能量支持，维持生长发育与免疫功能。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_BO_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "呼吸道感染易使症状加重，出现发热、喘息加重与痰量增多时应及时评估。",
      "attrs": [
        {
          "k": "呼吸道感染加重评估",
          "v": "BO 患儿易反复呼吸道感染，感染会使咳嗽、喘息加重；护理要评估发热、痰量和喘息变化。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_BO_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "并发呼吸道感染并使症状加重；肺功能表现为不可逆的阻塞性通气功能障碍，低氧血症需要氧疗。",
      "attrs": [
        {
          "k": "并发感染与肺功能恶化",
          "v": "反复呼吸道感染使症状加重；肺功能表现为不可逆的阻塞性通气功能障碍，低氧血症需氧疗。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_BO_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "每 3～6 个月随访一次，择期复查肺 HRCT 与肺功能；减少烟雾暴露与呼吸道感染。",
      "attrs": [
        {
          "k": "定期随访与复查",
          "v": "建议每 3–6 个月评估一次，复查肺 HRCT 与肺功能，按病情调整治疗。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_SDB_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "打鼾、呼吸暂停与日间嗜睡提示 SDB；问卷初筛、脉氧监测与多导睡眠监测逐级确认。",
      "attrs": [
        {
          "k": "打鼾",
          "v": "打鼾是 SDB 最常见的家庭观察线索。"
        },
        {
          "k": "呼吸暂停与呼吸用力",
          "v": "睡眠视频/音频可见打鼾、阻塞性呼吸、呼吸用力增加和呼吸暂停。"
        },
        {
          "k": "日间嗜睡",
          "v": "部分患儿表现为日间过度嗜睡；若 SDB 已排除或有效治疗仍嗜睡，需考虑其他诊断。"
        },
        {
          "k": "行为与学习问题",
          "v": "SDB 可导致教育/认知损害和行为问题。"
        },
        {
          "k": "生长落后",
          "v": "有基础疾病的 SDB 患儿可表现为生长落后。"
        },
        {
          "k": "睡眠问卷",
          "v": "SRBD-PSQ ≥0.33 或 OSA-18 ≥0.60 可用于 2 岁以上无合并症儿童中重度 SDB 的诊断。"
        },
        {
          "k": "脉氧监测",
          "v": "疑似 SDB 可首选脉氧；ODI4 >4/小时或 ODI3 >7/小时支持诊断，但正常不能排除轻中度 SDB。"
        },
        {
          "k": "多导睡眠监测",
          "v": "PSG 提供睡眠结构与微觉醒信息，是诊断 SDB 的重要方法。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_SDB_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "睡眠中呼吸异常的一组疾病；无合并症儿童多与打鼾和上气道阻塞有关（OSA），影响 2%～11% 儿童。",
      "attrs": [
        {
          "k": "定义与影响范围",
          "v": "睡眠中呼吸异常的一组疾病；无合并症儿童多与打鼾和上气道阻塞有关（OSA）。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_SDB_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "本病无病原；本类汇总病因：上气道阻塞（打鼾、呼吸用力、胸部凹陷）与基础疾病带来的复杂呼吸异常。",
      "attrs": [
        {
          "k": "上气道阻塞",
          "v": "无合并症儿童的 SDB 主要与打鼾和上气道阻塞有关。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_SDB_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "腺样体与扁桃体肥大等上气道结构问题造成阻塞，是儿童 SDB 最常见的解剖原因。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_SDB_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "以解除上气道阻塞为主：腺样体/扁桃体切除术为一线，CPAP/BiPAP 用于需要正压通气者。",
      "attrs": [
        {
          "k": "腺样体/扁桃体切除术",
          "v": "对典型发育儿童 OSA 有效；轻度 OSA 不一定需要手术。"
        },
        {
          "k": "CPAP/BiPAP 正压通气",
          "v": "用于需要正压通气的患儿，治疗期间需定期监测脉氧与 CO2。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_SDB_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "睡眠史与家庭监测条件评估、术前准备与沟通、CPAP 监测、家庭监测培训与支持。",
      "attrs": [
        {
          "k": "睡眠史与问卷评估",
          "v": "问卷结合结构化临床评估可识别中重度 SDB，但 2 岁以下或疑轻度 SDB 不宜仅凭问卷。"
        },
        {
          "k": "家庭睡眠监测条件评估",
          "v": "选择家庭 CRSS/脉氧前，要评估患儿与照护者是否具备在家完成监测的条件与配合能力。"
        },
        {
          "k": "合并症与术前评估",
          "v": "肥胖、唐氏综合征、脑瘫、神经肌肉病等合并症会影响 SDB 诊断与围手术期风险，术前需评估。"
        },
        {
          "k": "腺样体扁桃体切除术前准备",
          "v": "2 岁以下患儿行腺样体/扁桃体切除术前应考虑睡眠监测，以便术前规划。"
        },
        {
          "k": "CPAP/BiPAP 监测",
          "v": "使用 CPAP/BiPAP 的患儿需定期监测，至少包括脉氧和 CO2。"
        },
        {
          "k": "家庭监测培训与支持",
          "v": "选择家庭监测的家庭应接受培训，用图文、视频或远程指导提高数据质量。"
        },
        {
          "k": "检查与治疗选择沟通",
          "v": "选择睡眠检查或治疗方式时，应向患儿与照护者说明各自的风险与获益，共同决策。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_SDB_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "夜间与日间症状清单是严重度判断基础：夜间不安与微觉醒、晨起疲倦、日间嗜睡与注意力下降。",
      "attrs": [
        {
          "k": "夜间与日间症状评估",
          "v": "系统询问打鼾、呼吸暂停、夜间憋醒、晨起头痛、日间嗜睡、注意力与行为问题及异常睡姿。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_SDB_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "长期可造成认知损害、教育困难与行为问题。",
      "attrs": [
        {
          "k": "认知与行为损害",
          "v": "SDB 可导致教育/认知损害和行为问题，影响学习与生活质量。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_SDB_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "长期随访与监测；CPAP/BiPAP 治疗期间至少监测脉氧与 CO2。",
      "attrs": [
        {
          "k": "长期随访与监测",
          "v": "按治疗方式定期随访；CPAP/BiPAP 治疗期间至少监测脉氧与 CO2。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_LARYNGOMALACIA_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "清醒喉镜见吸气期声门上结构塌陷、Narcy 征阳性；必要时评估吞咽、睡眠、反流和合并气道畸形。；按轻/中/重度分级，结合喉镜、吞咽、睡眠、pH 和心脏/气道评估制定方案。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "清醒喉镜见吸气期声门上结构塌陷、Narcy 征阳性；必要时评估吞咽、睡眠、反流和合并气道畸形。"
        },
        {
          "k": "分度与合并症评估",
          "v": "按轻/中/重度分级，结合喉镜、吞咽、睡眠、pH 和心脏/气道评估制定方案。"
        },
        {
          "k": "症状与危险信号",
          "v": "以吸气性喉鸣为主，哭闹、进食、仰卧或呼吸道感染时加重；重症出现呼吸困难、发绀、喂养困难和生长停滞。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_LARYNGOMALACIA_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "喉软化症是婴幼儿最常见的先天性喉部畸形，以吸气性喉鸣和上气道梗阻为主要表现。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "喉软化症是婴幼儿最常见的先天性喉部畸形，以吸气性喉鸣和上气道梗阻为主要表现。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_LARYNGOMALACIA_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "与喉软骨解剖形态异常、神经肌肉发育不成熟及胃食管/喉咽反流有关；反流又会加重声门上黏膜水肿。",
      "attrs": [
        {
          "k": "病因与加重因素",
          "v": "与喉软骨解剖形态异常、神经肌肉发育不成熟及胃食管/喉咽反流有关；反流又会加重声门上黏膜水肿。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_LARYNGOMALACIA_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_LARYNGOMALACIA_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "轻中度保守治疗；重度喉鸣、呼吸困难、生长受阻或反复肺部感染时考虑声门上成形术。；中重度梗阻或不适合手术可 CPAP；术后症状持续需评估声门上狭窄、多水平气道阻塞。",
      "attrs": [
        {
          "k": "保守治疗与声门上成形术",
          "v": "轻中度保守治疗；重度喉鸣、呼吸困难、生长受阻或反复肺部感染时考虑声门上成形术。"
        },
        {
          "k": "CPAP 与手术失败处理",
          "v": "中重度梗阻或不适合手术可 CPAP；术后症状持续需评估声门上狭窄、多水平气道阻塞。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_LARYNGOMALACIA_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "重点观察呼吸做功、喉鸣变化、喂养与体重增长，识别重度梗阻、反流和睡眠呼吸暂停。；轻中度以立位喂奶、侧卧睡眠、反流管理和感染预防为主；呛咳明显或生长受阻时按医嘱鼻饲。",
      "attrs": [
        {
          "k": "呼吸、喂养与生长评估",
          "v": "重点观察呼吸做功、喉鸣变化、喂养与体重增长，识别重度梗阻、反流和睡眠呼吸暂停。"
        },
        {
          "k": "体位、喂养与反流护理",
          "v": "轻中度以立位喂奶、侧卧睡眠、反流管理和感染预防为主；呛咳明显或生长受阻时按医嘱鼻饲。"
        },
        {
          "k": "术后与鼻饲护理",
          "v": "术后重点气道、出血/水肿、鼻饲和吞咽训练；拔管/拔鼻饲前逐步试饮。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_LARYNGOMALACIA_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估家长能否识别呼吸窘迫、执行体位喂养和反流管理，以及随访距离。；迟发型喉软化可在大龄儿童出现睡眠/运动后喉鸣；合并先心、神经疾病或气道畸形时症状更重。",
      "attrs": [
        {
          "k": "家庭照护能力评估",
          "v": "评估家长能否识别呼吸窘迫、执行体位喂养和反流管理，以及随访距离。"
        },
        {
          "k": "迟发型与合并畸形",
          "v": "迟发型喉软化可在大龄儿童出现睡眠/运动后喉鸣；合并先心、神经疾病或气道畸形时症状更重。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_LARYNGOMALACIA_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "重症可窒息、肺心病；术后可出血、水肿、感染、声门上狭窄或误吸。",
      "attrs": [
        {
          "k": "并发症",
          "v": "重症可窒息、肺心病；术后可出血、水肿、感染、声门上狭窄或误吸。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_LARYNGOMALACIA_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "按 1、3、6 个月随访呼吸、吞咽与生长；预防呼吸道感染和反流，重度术后继续评估。",
      "attrs": [
        {
          "k": "随访与预防",
          "v": "按 1、3、6 个月随访呼吸、吞咽与生长；预防呼吸道感染和反流，重度术后继续评估。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_VIRAL_PN_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "血常规/CRP、病原学核酸或抗原、胸部影像；单份血清 IgM 不能单独诊断病毒感染。；胸片按指征，CT 不常规；血气、血氧和呼吸频率用于分层。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "血常规/CRP、病原学核酸或抗原、胸部影像；单份血清 IgM 不能单独诊断病毒感染。"
        },
        {
          "k": "影像与严重度评估",
          "v": "胸片按指征，CT 不常规；血气、血氧和呼吸频率用于分层。"
        },
        {
          "k": "症状与危险信号",
          "v": "发热、咳嗽、喘息、呼吸增快；重症出现呼吸困难、发绀、拒食和意识改变。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_VIRAL_PN_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "病毒侵犯肺实质/肺间质引起的肺炎，多见于婴幼儿，常有季节性、流行或聚集性发病。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "病毒侵犯肺实质/肺间质引起的肺炎，多见于婴幼儿，常有季节性、流行或聚集性发病。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_VIRAL_PN_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "RSV、流感病毒、腺病毒、副流感病毒、鼻病毒、偏肺病毒、博卡病毒和冠状病毒等均可引起。",
      "attrs": [
        {
          "k": "常见病毒",
          "v": "RSV、流感病毒、腺病毒、副流感病毒、鼻病毒、偏肺病毒、博卡病毒和冠状病毒等均可引起。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_VIRAL_PN_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_VIRAL_PN_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "以对症支持为主；单纯病毒性肺炎无抗菌药物指征。流感可抗病毒，RSV 以支持治疗为主。；流感肺炎尽早抗病毒；重症给予氧疗/呼吸支持，不因病毒诊断滥用抗菌药物。",
      "attrs": [
        {
          "k": "治疗与用药",
          "v": "以对症支持为主；单纯病毒性肺炎无抗菌药物指征。流感可抗病毒，RSV 以支持治疗为主。"
        },
        {
          "k": "流感与重症支持",
          "v": "流感肺炎尽早抗病毒；重症给予氧疗/呼吸支持，不因病毒诊断滥用抗菌药物。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_VIRAL_PN_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "所有肺炎患儿监测脉搏血氧饱和度；观察呼吸频率、三凹征、发绀、意识和喂养。；按指征氧疗；喘息时按医嘱雾化支气管舒张剂；保证液体/营养，做好隔离与手卫生。",
      "attrs": [
        {
          "k": "呼吸与氧合评估",
          "v": "所有肺炎患儿监测脉搏血氧饱和度；观察呼吸频率、三凹征、发绀、意识和喂养。"
        },
        {
          "k": "氧疗、雾化与支持护理",
          "v": "按指征氧疗；喘息时按医嘱雾化支气管舒张剂；保证液体/营养，做好隔离与手卫生。"
        },
        {
          "k": "家庭氧疗与复诊宣教",
          "v": "低氧患儿按医嘱家庭氧疗；指导复诊信号和避免烟雾/感染。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_VIRAL_PN_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估家庭能否隔离、观察呼吸和保证液体摄入，避免交叉感染。；≤6 月龄、早产、先心/免疫缺陷患儿更易重症；呼吸暂停、拒食、发绀是危险信号。",
      "attrs": [
        {
          "k": "家庭隔离与照护评估",
          "v": "评估家庭能否隔离、观察呼吸和保证液体摄入，避免交叉感染。"
        },
        {
          "k": "特殊人群与重症信号",
          "v": "≤6 月龄、早产、先心/免疫缺陷患儿更易重症；呼吸暂停、拒食、发绀是危险信号。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_VIRAL_PN_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "重症可出现呼吸衰竭、中毒性脑病、ARDS；腺病毒和流感重症风险更高。",
      "attrs": [
        {
          "k": "并发症",
          "v": "重症可出现呼吸衰竭、中毒性脑病、ARDS；腺病毒和流感重症风险更高。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_VIRAL_PN_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "口罩、手卫生、通风、避免接触呼吸道感染者；按免疫规划接种流感、肺炎链球菌等疫苗。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "口罩、手卫生、通风、避免接触呼吸道感染者；按免疫规划接种流感、肺炎链球菌等疫苗。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_LARYNGITIS_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "以临床表现诊断；实验室和影像非常规，怀疑其他诊断时才做；评估气道梗阻严重度。；按安静时喉鸣/三凹征/发绀分层；反复发作查解剖/基础病。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "以临床表现诊断；实验室和影像非常规，怀疑其他诊断时才做；评估气道梗阻严重度。"
        },
        {
          "k": "严重度与复发评估",
          "v": "按安静时喉鸣/三凹征/发绀分层；反复发作查解剖/基础病。"
        },
        {
          "k": "症状与危险信号",
          "v": "犬吠样咳嗽、声嘶、吸气性喉鸣，常有低热；安静时喉鸣、三凹征、发绀提示重症。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_LARYNGITIS_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "喉、气管、支气管黏膜肿胀导致上气道梗阻，典型表现为犬吠样咳嗽、声嘶和吸气性喉鸣。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "喉、气管、支气管黏膜肿胀导致上气道梗阻，典型表现为犬吠样咳嗽、声嘶和吸气性喉鸣。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_LARYNGITIS_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "以病毒为主，副流感病毒最常见；也可由 RSV、流感、腺病毒等引起。",
      "attrs": [
        {
          "k": "病原",
          "v": "以病毒为主，副流感病毒最常见；也可由 RSV、流感、腺病毒等引起。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_LARYNGITIS_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_LARYNGITIS_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "所有严重度均可单次地塞米松 0.6 mg/kg（最大 12 mg）；中重度加雾化肾上腺素。；中重度雾化肾上腺素+激素；重症气道支持；反复查因。",
      "attrs": [
        {
          "k": "激素与雾化治疗",
          "v": "所有严重度均可单次地塞米松 0.6 mg/kg（最大 12 mg）；中重度加雾化肾上腺素。"
        },
        {
          "k": "重症与复发处理",
          "v": "中重度雾化肾上腺素+激素；重症气道支持；反复查因。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_LARYNGITIS_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "保持安静，评估喉鸣、三凹征、发绀、呼吸频率、血氧和喂养；避免哭闹加重梗阻。；保持安静和舒适体位；按医嘱雾化肾上腺素/激素；氧疗；避免压舌板刺激和哭闹。",
      "attrs": [
        {
          "k": "呼吸与气道评估",
          "v": "保持安静，评估喉鸣、三凹征、发绀、呼吸频率、血氧和喂养；避免哭闹加重梗阻。"
        },
        {
          "k": "气道护理与雾化配合",
          "v": "保持安静和舒适体位；按医嘱雾化肾上腺素/激素；氧疗；避免压舌板刺激和哭闹。"
        },
        {
          "k": "雾化后观察",
          "v": "雾化肾上腺素后 1–2 h 复评，警惕症状反弹和心率增快。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_LARYNGITIS_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "保持安静，评估家长安抚能力、转运距离和呼吸循环。；安静时喉鸣、三凹征、发绀、流涎/吞咽困难提示重症或会厌炎。",
      "attrs": [
        {
          "k": "家庭与转运评估",
          "v": "保持安静，评估家长安抚能力、转运距离和呼吸循环。"
        },
        {
          "k": "重症与鉴别信号",
          "v": "安静时喉鸣、三凹征、发绀、流涎/吞咽困难提示重症或会厌炎。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_LARYNGITIS_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "重症可呼吸衰竭/骤停；需警惕会厌炎、细菌性气管炎、咽后脓肿和气道异物。",
      "attrs": [
        {
          "k": "并发症与鉴别",
          "v": "重症可呼吸衰竭/骤停；需警惕会厌炎、细菌性气管炎、咽后脓肿和气道异物。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_LARYNGITIS_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "手卫生、避免呼吸道感染接触；反复发作需评估气道解剖或基础病。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "手卫生、避免呼吸道感染接触；反复发作需评估气道解剖或基础病。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_BACTERIAL_PN_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "血常规/CRP、血培养/病原学、胸部影像；CRP 明显升高支持细菌感染，但需结合临床。；血培养、胸腔积液/脓液培养和超声/CT 用于重症或并发症。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "血常规/CRP、血培养/病原学、胸部影像；CRP 明显升高支持细菌感染，但需结合临床。"
        },
        {
          "k": "病原与并发症评估",
          "v": "血培养、胸腔积液/脓液培养和超声/CT 用于重症或并发症。"
        },
        {
          "k": "症状与危险信号",
          "v": "高热、咳嗽、呼吸增快、胸壁凹陷、局灶湿啰音；重症出现中毒症状、发绀和意识改变。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_BACTERIAL_PN_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "细菌感染引起的肺实质炎症，可伴胸腔积液、脓胸、坏死性肺炎等并发症。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "细菌感染引起的肺实质炎症，可伴胸腔积液、脓胸、坏死性肺炎等并发症。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_BACTERIAL_PN_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "肺炎链球菌是各年龄段最重要的细菌病原；金黄色葡萄球菌、流感嗜血杆菌、卡他莫拉菌等也常见。",
      "attrs": [
        {
          "k": "常见细菌",
          "v": "肺炎链球菌是各年龄段最重要的细菌病原；金黄色葡萄球菌、流感嗜血杆菌、卡他莫拉菌等也常见。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_BACTERIAL_PN_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_BACTERIAL_PN_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "轻症口服，4 月龄–5 岁无基础病首选阿莫西林；重症静脉给药，按病原和药敏调整。；重症/耐药风险按当地指南升级，覆盖 SP/SA/革兰阴性菌，必要时联合。",
      "attrs": [
        {
          "k": "抗菌治疗",
          "v": "轻症口服，4 月龄–5 岁无基础病首选阿莫西林；重症静脉给药，按病原和药敏调整。"
        },
        {
          "k": "耐药与重症升级",
          "v": "重症/耐药风险按当地指南升级，覆盖 SP/SA/革兰阴性菌，必要时联合。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_BACTERIAL_PN_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "监测血氧、呼吸频率、三凹征、意识、尿量和灌注；抗菌治疗 48–72 h 复评。；按指征氧疗；不能进食者按医嘱补液；静脉抗菌药物按时、按浓度输注，观察不良反应。",
      "attrs": [
        {
          "k": "呼吸与循环评估",
          "v": "监测血氧、呼吸频率、三凹征、意识、尿量和灌注；抗菌治疗 48–72 h 复评。"
        },
        {
          "k": "氧疗、补液与用药护理",
          "v": "按指征氧疗；不能进食者按医嘱补液；静脉抗菌药物按时、按浓度输注，观察不良反应。"
        },
        {
          "k": "出院宣教与复诊",
          "v": "出院前确认疗程、复诊时间和并发症警示；指导疫苗和营养。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_BACTERIAL_PN_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估服药、复诊、基础病和家庭观察能力，避免疗程不足。；<5 岁可无高热/局灶体征，表现为精神差、拒食、腹痛或呼吸增快。",
      "attrs": [
        {
          "k": "家庭与依从性评估",
          "v": "评估服药、复诊、基础病和家庭观察能力，避免疗程不足。"
        },
        {
          "k": "婴幼儿不典型表现",
          "v": "<5 岁可无高热/局灶体征，表现为精神差、拒食、腹痛或呼吸增快。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_BACTERIAL_PN_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "胸腔积液/脓胸、脓气胸、肺脓肿、坏死性肺炎、肺不张、呼吸衰竭；远期支气管扩张。",
      "attrs": [
        {
          "k": "并发症",
          "v": "胸腔积液/脓胸、脓气胸、肺脓肿、坏死性肺炎、肺不张、呼吸衰竭；远期支气管扩张。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_BACTERIAL_PN_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "按免疫规划接种肺炎链球菌、Hib、流感等疫苗；一般预防同呼吸道感染；出院后复评并发症。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "按免疫规划接种肺炎链球菌、Hib、流感等疫苗；一般预防同呼吸道感染；出院后复评并发症。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_ATYPICAL_PN_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "病原学核酸/抗体、血常规、胸部影像；颗粒凝集抗体 ≥1:160 提示近期或现症感染。；重症/耐药风险查核酸、耐药基因、影像和肺功能随访。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "病原学核酸/抗体、血常规、胸部影像；颗粒凝集抗体 ≥1:160 提示近期或现症感染。"
        },
        {
          "k": "耐药与重症评估",
          "v": "重症/耐药风险查核酸、耐药基因、影像和肺功能随访。"
        },
        {
          "k": "症状与危险信号",
          "v": "发热、阵发性干咳、咽痛、头痛；肺部体征可不明显，重症出现呼吸困难和低氧。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_ATYPICAL_PN_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "由肺炎支原体或肺炎衣原体引起的非典型肺炎；MP 肺炎症状相对显著，而肺部体征不明显。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "由肺炎支原体或肺炎衣原体引起的非典型肺炎；MP 肺炎症状相对显著，而肺部体征不明显。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_ATYPICAL_PN_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "肺炎支原体是我国主要肺炎病原之一，对大环内酯类耐药率高；肺炎衣原体多见于 5 岁以上。",
      "attrs": [
        {
          "k": "病原与耐药",
          "v": "肺炎支原体是我国主要肺炎病原之一，对大环内酯类耐药率高；肺炎衣原体多见于 5 岁以上。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_ATYPICAL_PN_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_ATYPICAL_PN_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "5 岁以上首选大环内酯类口服；重症或合并 CP 可联合头孢曲松/头孢噻肟；阿奇霉素序贯一般不超过 10 d。；耐药/重症由专科评估替代或联合方案；不常规使用喹诺酮/四环素。",
      "attrs": [
        {
          "k": "治疗与用药",
          "v": "5 岁以上首选大环内酯类口服；重症或合并 CP 可联合头孢曲松/头孢噻肟；阿奇霉素序贯一般不超过 10 d。"
        },
        {
          "k": "耐药与重症处理",
          "v": "耐药/重症由专科评估替代或联合方案；不常规使用喹诺酮/四环素。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_ATYPICAL_PN_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "监测血氧、呼吸频率、咳嗽程度和肺外症状；观察大环内酯/替代药物的胃肠道和心脏不良反应。；氧疗、补液、退热、雾化按需；大环内酯按时给药，观察胃肠道反应和疗效。",
      "attrs": [
        {
          "k": "呼吸与用药评估",
          "v": "监测血氧、呼吸频率、咳嗽程度和肺外症状；观察大环内酯/替代药物的胃肠道和心脏不良反应。"
        },
        {
          "k": "支持护理与用药配合",
          "v": "氧疗、补液、退热、雾化按需；大环内酯按时给药，观察胃肠道反应和疗效。"
        },
        {
          "k": "用药宣教与观察",
          "v": "大环内酯按时给药，观察胃肠道和 QT 风险；不自行停药。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_ATYPICAL_PN_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估大环内酯疗程、胃肠道反应、复诊和肺外症状。；MP 感染可出现皮疹、心肌损伤、脑炎、溶血等肺外表现。",
      "attrs": [
        {
          "k": "家庭用药与随访",
          "v": "评估大环内酯疗程、胃肠道反应、复诊和肺外症状。"
        },
        {
          "k": "肺外表现",
          "v": "MP 感染可出现皮疹、心肌损伤、脑炎、溶血等肺外表现。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_ATYPICAL_PN_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "胸腔积液、肺不张、坏死性肺炎、肺栓塞；肺外可有皮疹、心肌损伤、脑炎等。",
      "attrs": [
        {
          "k": "并发症",
          "v": "胸腔积液、肺不张、坏死性肺炎、肺栓塞；肺外可有皮疹、心肌损伤、脑炎等。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_ATYPICAL_PN_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "无特异性疫苗；一般呼吸道预防、手卫生、通风；咳嗽持续或复发需复评。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "无特异性疫苗；一般呼吸道预防、手卫生、通风；咳嗽持续或复发需复评。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_FUNGAL_PN_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "胸部 CT、半乳甘露聚糖（GM）、真菌培养/病理；GM 连续检测在 BAL 中价值较高，β-D-葡聚糖儿童 cutoff 不清。；GM、真菌培养/病理和 CT 需重复评估；PCR 不常规。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "胸部 CT、半乳甘露聚糖（GM）、真菌培养/病理；GM 连续检测在 BAL 中价值较高，β-D-葡聚糖儿童 cutoff 不清。"
        },
        {
          "k": "真菌学随访",
          "v": "GM、真菌培养/病理和 CT 需重复评估；PCR 不常规。"
        },
        {
          "k": "症状与危险信号",
          "v": "持续发热、咳嗽、咳痰、呼吸困难、胸痛、咯血；高危患儿发热对抗生素无反应需警惕。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_FUNGAL_PN_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "条件致病真菌引起的肺部感染，常见于免疫抑制宿主；侵袭性肺曲霉病是儿童最重要的类型之一。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "条件致病真菌引起的肺部感染，常见于免疫抑制宿主；侵袭性肺曲霉病是儿童最重要的类型之一。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_FUNGAL_PN_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "曲霉广泛存在于环境，免疫受损时侵入肺部；血液肿瘤、器官移植和其他免疫缺陷是主要危险因素。",
      "attrs": [
        {
          "k": "病原与高危宿主",
          "v": "曲霉广泛存在于环境，免疫受损时侵入肺部；血液肿瘤、器官移植和其他免疫缺陷是主要危险因素。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_FUNGAL_PN_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_FUNGAL_PN_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": ">2 岁首选伏立康唑；年幼或不耐受者用脂质体两性霉素 B；疗程个体化，需监测血药浓度。；难治/不耐受时换类、联合或手术；疗程个体化。",
      "attrs": [
        {
          "k": "抗真菌治疗",
          "v": ">2 岁首选伏立康唑；年幼或不耐受者用脂质体两性霉素 B；疗程个体化，需监测血药浓度。"
        },
        {
          "k": "难治与补救方案",
          "v": "难治/不耐受时换类、联合或手术；疗程个体化。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_FUNGAL_PN_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "识别长期中性粒细胞减少、移植、激素/免疫抑制治疗患儿；监测体温、呼吸、血氧、咯血和意识。；保护性隔离/环境控制；抗真菌药按时输注，监测肝肾功能、视觉/神经和电解质；咯血时保持气道。",
      "attrs": [
        {
          "k": "高危识别与病情观察",
          "v": "识别长期中性粒细胞减少、移植、激素/免疫抑制治疗患儿；监测体温、呼吸、血氧、咯血和意识。"
        },
        {
          "k": "保护性护理与用药观察",
          "v": "保护性隔离/环境控制；抗真菌药按时输注，监测肝肾功能、视觉/神经和电解质；咯血时保持气道。"
        },
        {
          "k": "抗真菌药护理",
          "v": "伏立康唑/两性霉素 B 按时输注，监测肝肾、电解质、视觉和神经症状。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_FUNGAL_PN_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估霉变/装修/园艺暴露，必要时保护性隔离和口罩。；咯血、胸痛提示血管侵犯；意识改变/抽搐提示 CNS 播散。",
      "attrs": [
        {
          "k": "环境与保护性护理",
          "v": "评估霉变/装修/园艺暴露，必要时保护性隔离和口罩。"
        },
        {
          "k": "咯血与播散信号",
          "v": "咯血、胸痛提示血管侵犯；意识改变/抽搐提示 CNS 播散。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_FUNGAL_PN_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "中枢神经系统播散可达 30%；重症可呼吸衰竭、咯血、脓毒症和高病死率。",
      "attrs": [
        {
          "k": "并发症",
          "v": "中枢神经系统播散可达 30%；重症可呼吸衰竭、咯血、脓毒症和高病死率。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_FUNGAL_PN_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "高危患者环境/药物预防；控制基础病、减少不必要广谱抗菌药物和免疫抑制；出院后继续随访。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "高危患者环境/药物预防；控制基础病、减少不必要广谱抗菌药物和免疫抑制；出院后继续随访。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_TB_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "快速分子检测是首选初筛；Xpert Ultra 可用于疑似儿童结核及粪便标本；IGRA/TST 用于感染判断。；药敏、Xpert Ultra、TST/IGRA 和家庭/学校接触者筛查。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "快速分子检测是首选初筛；Xpert Ultra 可用于疑似儿童结核及粪便标本；IGRA/TST 用于感染判断。"
        },
        {
          "k": "耐药与接触者筛查",
          "v": "药敏、Xpert Ultra、TST/IGRA 和家庭/学校接触者筛查。"
        },
        {
          "k": "症状与危险信号",
          "v": "慢性咳嗽、低热、盗汗、乏力、体重下降；婴幼儿可表现不典型，甚至无症状。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_TB_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "结核分枝杆菌引起的慢性感染，最常累及肺部；通过咳嗽、打喷嚏或吐痰产生的飞沫传播。",
      "attrs": [
        {
          "k": "定义与传播",
          "v": "结核分枝杆菌引起的慢性感染，最常累及肺部；通过咳嗽、打喷嚏或吐痰产生的飞沫传播。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_TB_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "结核分枝杆菌；婴幼儿和儿童感染后更易发展为结核病，HIV、营养不良、免疫抑制是危险因素。",
      "attrs": [
        {
          "k": "病原与易感人群",
          "v": "结核分枝杆菌；婴幼儿和儿童感染后更易发展为结核病，HIV、营养不良、免疫抑制是危险因素。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_TB_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_TB_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "常用异烟肼、利福平、吡嗪酰胺、乙胺丁醇，每日服用 4–6 个月；耐药结核按 WHO 方案调整。；敏感结核 4–6 个月；耐药/短程方案按 WHO/专科，不能自行减药。",
      "attrs": [
        {
          "k": "抗结核治疗",
          "v": "常用异烟肼、利福平、吡嗪酰胺、乙胺丁醇，每日服用 4–6 个月；耐药结核按 WHO 方案调整。"
        },
        {
          "k": "耐药与短程方案",
          "v": "敏感结核 4–6 个月；耐药/短程方案按 WHO/专科，不能自行减药。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_TB_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "评估传染源、呼吸道隔离、营养状态、体重和服药依从性；观察药物性肝损伤和视神经毒性。；规范全程服药，不自行停药；咳嗽礼仪、口罩、通风；观察肝毒性、皮疹和视神经症状。",
      "attrs": [
        {
          "k": "隔离、营养与服药评估",
          "v": "评估传染源、呼吸道隔离、营养状态、体重和服药依从性；观察药物性肝损伤和视神经毒性。"
        },
        {
          "k": "隔离、服药与家庭宣教",
          "v": "规范全程服药，不自行停药；咳嗽礼仪、口罩、通风；观察肝毒性、皮疹和视神经症状。"
        },
        {
          "k": "隔离、营养与宣教",
          "v": "通风、口罩、咳嗽礼仪；营养支持；完成全疗程。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_TB_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估 DOT/提醒、漏服、药物不良反应和家庭传染源。；儿童结核可表现为淋巴结、胸膜、脑膜、骨关节或播散性；婴幼儿可仅喂养困难/生长迟缓。",
      "attrs": [
        {
          "k": "家庭服药督导",
          "v": "评估 DOT/提醒、漏服、药物不良反应和家庭传染源。"
        },
        {
          "k": "肺外与婴幼儿不典型",
          "v": "儿童结核可表现为淋巴结、胸膜、脑膜、骨关节或播散性；婴幼儿可仅喂养困难/生长迟缓。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_TB_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "胸腔积液、淋巴结炎、脑膜炎、播散性结核；不规范治疗可致耐药和死亡。",
      "attrs": [
        {
          "k": "并发症",
          "v": "胸腔积液、淋巴结炎、脑膜炎、播散性结核；不规范治疗可致耐药和死亡。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_TB_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "BCG 可预防儿童重症结核；高危接触者筛查和结核预防治疗；控制家庭传染源。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "BCG 可预防儿童重症结核；高危接触者筛查和结核预防治疗；控制家庭传染源。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_LUNG_ABSCESS_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "胸部 X 线、超声和增强 CT；CT 可区分坏死性肺炎、肺大疱、脓胸和先天畸形，并指导引流。；痰/BAL/脓液培养、超声/CT 评估脓腔和可引流性。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "胸部 X 线、超声和增强 CT；CT 可区分坏死性肺炎、肺大疱、脓胸和先天畸形，并指导引流。"
        },
        {
          "k": "病原与引流评估",
          "v": "痰/BAL/脓液培养、超声/CT 评估脓腔和可引流性。"
        },
        {
          "k": "症状与危险信号",
          "v": "发热、咳嗽、咳脓痰、呼吸困难、胸痛；可有中毒症状和体重下降。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_LUNG_ABSCESS_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "肺脓肿是严重的肺部感染导致组织破坏和坏死，形成空洞；按原因分为原发性和继发性。",
      "attrs": [
        {
          "k": "定义与分类",
          "v": "肺脓肿是严重的肺部感染导致组织破坏和坏死，形成空洞；按原因分为原发性和继发性。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_LUNG_ABSCESS_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "原发性肺脓肿常见肺炎链球菌、金黄色葡萄球菌、革兰阴性杆菌、厌氧菌和真菌；继发性与基础病相关。",
      "attrs": [
        {
          "k": "常见病原",
          "v": "原发性肺脓肿常见肺炎链球菌、金黄色葡萄球菌、革兰阴性杆菌、厌氧菌和真菌；继发性与基础病相关。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_LUNG_ABSCESS_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_LUNG_ABSCESS_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "以抗生素为主，总疗程 4–6 周（先静脉 2–4 周，后口服）；约 90% 可吸收，失败时经皮引流或手术。；抗生素失败/大脓腔/并发症行经皮引流；失败再 VATS/手术。",
      "attrs": [
        {
          "k": "抗生素与引流",
          "v": "以抗生素为主，总疗程 4–6 周（先静脉 2–4 周，后口服）；约 90% 可吸收，失败时经皮引流或手术。"
        },
        {
          "k": "引流与手术边界",
          "v": "抗生素失败/大脓腔/并发症行经皮引流；失败再 VATS/手术。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_LUNG_ABSCESS_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "监测体温、呼吸、血氧、痰液性状和胸痛；评估营养、脱水和基础病。；指导有效咳嗽/体位引流；保证营养和液体；静脉抗生素按时输注，观察胃肠道和过敏反应。",
      "attrs": [
        {
          "k": "发热、呼吸与营养评估",
          "v": "监测体温、呼吸、血氧、痰液性状和胸痛；评估营养、脱水和基础病。"
        },
        {
          "k": "气道、营养与用药护理",
          "v": "指导有效咳嗽/体位引流；保证营养和液体；静脉抗生素按时输注，观察胃肠道和过敏反应。"
        },
        {
          "k": "引流管与术后护理",
          "v": "固定引流管、观察引流量/性状/漏气；术后气道、出血和感染监测。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_LUNG_ABSCESS_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "肺脓肿消耗大，评估体重、进食、免疫和基础病。；持续高热、咯血、胸痛、呼吸困难提示脓胸/脓气胸/大咯血。",
      "attrs": [
        {
          "k": "营养与基础病评估",
          "v": "肺脓肿消耗大，评估体重、进食、免疫和基础病。"
        },
        {
          "k": "并发症危险信号",
          "v": "持续高热、咯血、胸痛、呼吸困难提示脓胸/脓气胸/大咯血。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_LUNG_ABSCESS_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "脓胸、脓气胸、气胸、支气管胸膜瘘、败血症；延误治疗可增加死亡风险。",
      "attrs": [
        {
          "k": "并发症",
          "v": "脓胸、脓气胸、气胸、支气管胸膜瘘、败血症；延误治疗可增加死亡风险。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_LUNG_ABSCESS_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "及时治疗肺炎、处理吸入风险、控制基础病；出院后影像随访至空洞缩小/吸收。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "及时治疗肺炎、处理吸入风险、控制基础病；出院后影像随访至空洞缩小/吸收。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_PNEUMOTHORAX_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "胸部 X 线/床旁超声确认；CT 不常规；评估生命体征、血氧和张力性气胸。；复发/双侧/基础肺病需 CT 和专科评估；不常规横断面成像。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "胸部 X 线/床旁超声确认；CT 不常规；评估生命体征、血氧和张力性气胸。"
        },
        {
          "k": "复发与基础病评估",
          "v": "复发/双侧/基础肺病需 CT 和专科评估；不常规横断面成像。"
        },
        {
          "k": "症状与危险信号",
          "v": "突发胸痛、呼吸困难、患侧呼吸音减弱；张力性气胸可有发绀、低血压和意识改变。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_PNEUMOTHORAX_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "气体进入胸膜腔使肺组织部分或完全萎陷；分为自发性、创伤性和医源性，张力性气胸危及生命。",
      "attrs": [
        {
          "k": "定义与分类",
          "v": "气体进入胸膜腔使肺组织部分或完全萎陷；分为自发性、创伤性和医源性，张力性气胸危及生命。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_PNEUMOTHORAX_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "儿童可继发于肺炎、哮喘、异物、先天性肺病变或机械通气；青少年原发性气胸常与肺尖肺大疱有关。",
      "attrs": [
        {
          "k": "病因与诱因",
          "v": "儿童可继发于肺炎、哮喘、异物、先天性肺病变或机械通气；青少年原发性气胸常与肺尖肺大疱有关。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_PNEUMOTHORAX_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_PNEUMOTHORAX_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "少量/稳定可观察吸氧；中大量或症状明显行抽吸/胸腔置管；持续漏气 24–48 h 考虑 VATS。；复发/持续漏气/双侧考虑 VATS 胸膜固定；不常规对侧预防。",
      "attrs": [
        {
          "k": "观察、抽吸与手术",
          "v": "少量/稳定可观察吸氧；中大量或症状明显行抽吸/胸腔置管；持续漏气 24–48 h 考虑 VATS。"
        },
        {
          "k": "复发、双侧与手术",
          "v": "复发/持续漏气/双侧考虑 VATS 胸膜固定；不常规对侧预防。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_PNEUMOTHORAX_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "监测呼吸频率、血氧、血压、意识、胸痛和患侧呼吸音；张力性气胸立即报告并准备减压。；按指征氧疗；保持安静、半卧位；胸腔闭式引流时固定管路、观察水柱波动和漏气。",
      "attrs": [
        {
          "k": "呼吸循环评估",
          "v": "监测呼吸频率、血氧、血压、意识、胸痛和患侧呼吸音；张力性气胸立即报告并准备减压。"
        },
        {
          "k": "氧疗、体位与胸腔引流护理",
          "v": "按指征氧疗；保持安静、半卧位；胸腔闭式引流时固定管路、观察水柱波动和漏气。"
        },
        {
          "k": "胸腔引流护理",
          "v": "固定管路、观察水柱/气泡/引流量，防感染和复张性肺水肿。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_PNEUMOTHORAX_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "院前保持气道/氧疗，评估呼吸循环，快速转运。；突发呼吸困难、低血压、颈静脉怒张、气管移位提示张力性气胸。",
      "attrs": [
        {
          "k": "院前与急诊评估",
          "v": "院前保持气道/氧疗，评估呼吸循环，快速转运。"
        },
        {
          "k": "张力性气胸识别",
          "v": "突发呼吸困难、低血压、颈静脉怒张、气管移位提示张力性气胸。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_PNEUMOTHORAX_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "复发、张力性气胸、血胸、脓胸、呼吸衰竭；儿童非手术治疗复发率约 32%，手术约 18%。",
      "attrs": [
        {
          "k": "并发症",
          "v": "复发、张力性气胸、血胸、脓胸、呼吸衰竭；儿童非手术治疗复发率约 32%，手术约 18%。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_PNEUMOTHORAX_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "治疗基础肺病、避免诱发；复发者评估手术；不推荐常规对侧预防性处理。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "治疗基础肺病、避免诱发；复发者评估手术；不推荐常规对侧预防性处理。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_BRONCHIECTASIS_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "HRCT 是确诊依据；肺功能、痰培养、免疫学/纤毛功能评估寻找基础病。；痰培养、肺功能、免疫/纤毛功能评估；HRCT 确诊。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "HRCT 是确诊依据；肺功能、痰培养、免疫学/纤毛功能评估寻找基础病。"
        },
        {
          "k": "病因与随访检查",
          "v": "痰培养、肺功能、免疫/纤毛功能评估；HRCT 确诊。"
        },
        {
          "k": "症状与危险信号",
          "v": "慢性湿咳、大量脓痰、反复感染、运动不耐受；可有杵状指和生长发育落后。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_BRONCHIECTASIS_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "支气管壁慢性炎症和破坏导致不可逆扩张；儿童非囊性纤维化支气管扩张仍常被低估。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "支气管壁慢性炎症和破坏导致不可逆扩张；儿童非囊性纤维化支气管扩张仍常被低估。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_BRONCHIECTASIS_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "感染后损伤、先天性气道/免疫缺陷、吸入等；流感嗜血杆菌是最常见的下气道细菌。",
      "attrs": [
        {
          "k": "病因与常见病原",
          "v": "感染后损伤、先天性气道/免疫缺陷、吸入等；流感嗜血杆菌是最常见的下气道细菌。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_BRONCHIECTASIS_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_BRONCHIECTASIS_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "急性加重按痰培养选择抗生素；长期大环内酯可减少加重但需关注耐药；疫苗、营养和手术按指征。；长期大环内酯/吸入抗生素按指征；手术仅局限病变/难治。",
      "attrs": [
        {
          "k": "抗感染与长期管理",
          "v": "急性加重按痰培养选择抗生素；长期大环内酯可减少加重但需关注耐药；疫苗、营养和手术按指征。"
        },
        {
          "k": "长期与手术边界",
          "v": "长期大环内酯/吸入抗生素按指征；手术仅局限病变/难治。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_BRONCHIECTASIS_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "记录咳嗽/痰量/痰色、活动耐量、体重和急性加重信号；评估气道廓清执行情况。；个体化气道廓清技术（ACBT、自主引流、体位引流/器械），按年龄选择并每半年复评；雾化/祛痰按医嘱。",
      "attrs": [
        {
          "k": "咳嗽、痰液与营养评估",
          "v": "记录咳嗽/痰量/痰色、活动耐量、体重和急性加重信号；评估气道廓清执行情况。"
        },
        {
          "k": "气道廓清与家庭管理",
          "v": "个体化气道廓清技术（ACBT、自主引流、体位引流/器械），按年龄选择并每半年复评；雾化/祛痰按医嘱。"
        },
        {
          "k": "急性加重家庭计划",
          "v": "加重时增加 ACT、按医嘱抗生素、复诊；记录痰和呼吸。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_BRONCHIECTASIS_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估 ACT 技术、频次、设备、家长执行和学校配合。；痰量/脓性增加、发热、气促、咯血提示急性加重。",
      "attrs": [
        {
          "k": "家庭气道廓清依从性",
          "v": "评估 ACT 技术、频次、设备、家长执行和学校配合。"
        },
        {
          "k": "急性加重识别",
          "v": "痰量/脓性增加、发热、气促、咯血提示急性加重。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_BRONCHIECTASIS_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "反复加重、肺功能下降、咯血、气胸、呼吸衰竭；儿童生长发育受影响。",
      "attrs": [
        {
          "k": "并发症",
          "v": "反复加重、肺功能下降、咯血、气胸、呼吸衰竭；儿童生长发育受影响。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_BRONCHIECTASIS_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "肺炎链球菌/流感疫苗、气道廓清、营养和运动；定期肺功能/痰培养，早期处理加重。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "肺炎链球菌/流感疫苗、气道廓清、营养和运动；定期肺功能/痰培养，早期处理加重。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_PBB_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "以临床诊断为主，通常不需常规仪器检查；咳嗽持续/有特异性指针时做支气管镜、CT、免疫评估。；特异性指针做 CT、支气管镜、免疫/纤毛评估；不常规全套。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "以临床诊断为主，通常不需常规仪器检查；咳嗽持续/有特异性指针时做支气管镜、CT、免疫评估。"
        },
        {
          "k": "鉴别检查",
          "v": "特异性指针做 CT、支气管镜、免疫/纤毛评估；不常规全套。"
        },
        {
          "k": "症状与危险信号",
          "v": "持续湿咳、咳痰，通常无高热；反复发作影响睡眠和活动；出现杵状指、咯血、生长落后需排查其他病。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_PBB_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "持续 >4 周的慢性湿咳，常见于学龄前儿童，无其他特异性病因，规范抗生素治疗后可缓解。",
      "attrs": [
        {
          "k": "定义与临床特征",
          "v": "持续 >4 周的慢性湿咳，常见于学龄前儿童，无其他特异性病因，规范抗生素治疗后可缓解。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_PBB_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "流感嗜血杆菌、肺炎链球菌、卡他莫拉菌是最常见下气道细菌；病毒作用尚不明确。",
      "attrs": [
        {
          "k": "常见病原",
          "v": "流感嗜血杆菌、肺炎链球菌、卡他莫拉菌是最常见下气道细菌；病毒作用尚不明确。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_PBB_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_PBB_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "规范口服抗生素（常用阿莫西林克拉维酸）2 周，必要时延长；4 周无改善需进一步查因。；复发/无效延长抗生素并查因；反复 PBB 评估支扩风险。",
      "attrs": [
        {
          "k": "抗菌治疗与复评",
          "v": "规范口服抗生素（常用阿莫西林克拉维酸）2 周，必要时延长；4 周无改善需进一步查因。"
        },
        {
          "k": "复发与延长疗程",
          "v": "复发/无效延长抗生素并查因；反复 PBB 评估支扩风险。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_PBB_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "记录咳嗽频率/湿干、痰量/颜色、夜间影响、抗生素疗程和依从性；评估吸入技术和环境暴露。；指导有效咳嗽、拍背/体位引流；按医嘱足疗程抗生素，不因咳嗽好转自行停药；避免误诊为哮喘。",
      "attrs": [
        {
          "k": "咳嗽、痰液与依从性评估",
          "v": "记录咳嗽频率/湿干、痰量/颜色、夜间影响、抗生素疗程和依从性；评估吸入技术和环境暴露。"
        },
        {
          "k": "气道廓清与用药护理",
          "v": "指导有效咳嗽、拍背/体位引流；按医嘱足疗程抗生素，不因咳嗽好转自行停药；避免误诊为哮喘。"
        },
        {
          "k": "家庭排痰与复诊",
          "v": "拍背/体位引流、有效咳嗽；2–4 周复诊评估咳嗽。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_PBB_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估烟雾、过敏原、托幼交叉感染和吸入技术。；>3 次/年、杵状指、咯血、生长落后提示需排查支气管扩张。",
      "attrs": [
        {
          "k": "吸入与环境评估",
          "v": "评估烟雾、过敏原、托幼交叉感染和吸入技术。"
        },
        {
          "k": "反复与支扩警示",
          "v": ">3 次/年、杵状指、咯血、生长落后提示需排查支气管扩张。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_PBB_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "反复 PBB 和流感嗜血杆菌感染是支气管扩张的危险因素；长期咳嗽影响睡眠、学习和生长。",
      "attrs": [
        {
          "k": "并发症与远期风险",
          "v": "反复 PBB 和流感嗜血杆菌感染是支气管扩张的危险因素；长期咳嗽影响睡眠、学习和生长。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_PBB_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "避免烟雾/感染、按免疫规划接种；规范治疗首次发作，反复发作需查基础病并随访肺功能/影像。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "避免烟雾/感染、按免疫规划接种；规范治疗首次发作，反复发作需查基础病并随访肺功能/影像。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_FOREIGN_BODY_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "详细询问呛咳史、体格检查、胸片/透视；胸片可正常，不能排除异物；必要时支气管镜。；胸片正常不能排除；CT/透视按需；高度怀疑直接硬镜。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "详细询问呛咳史、体格检查、胸片/透视；胸片可正常，不能排除异物；必要时支气管镜。"
        },
        {
          "k": "影像与镜检选择",
          "v": "胸片正常不能排除；CT/透视按需；高度怀疑直接硬镜。"
        },
        {
          "k": "症状与危险信号",
          "v": "突发呛咳、喘息、呼吸困难、单侧呼吸音减弱；完全阻塞可迅速窒息。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_FOREIGN_BODY_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "异物进入喉、气管或支气管造成部分或完全阻塞；3 岁以下最常见，属危及生命的急症。",
      "attrs": [
        {
          "k": "定义与高危年龄",
          "v": "异物进入喉、气管或支气管造成部分或完全阻塞；3 岁以下最常见，属危及生命的急症。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_FOREIGN_BODY_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "幼儿用口探索、咀嚼不充分、进食时哭闹/跑跳；成人喂食坚果/瓜子等高风险食物。",
      "attrs": [
        {
          "k": "高危因素",
          "v": "幼儿用口探索、咀嚼不充分、进食时哭闹/跑跳；成人喂食坚果/瓜子等高风险食物。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_FOREIGN_BODY_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_FOREIGN_BODY_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "疑似或确诊气道异物均应支气管镜；高度怀疑用硬质支气管镜；无法取出时手术。；硬镜为主；失败/穿孔/大出血手术；ECMO 仅极端病例。",
      "attrs": [
        {
          "k": "支气管镜取出",
          "v": "疑似或确诊气道异物均应支气管镜；高度怀疑用硬质支气管镜；无法取出时手术。"
        },
        {
          "k": "复杂异物与手术",
          "v": "硬镜为主；失败/穿孔/大出血手术；ECMO 仅极端病例。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_FOREIGN_BODY_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "立即评估气道是否完全阻塞、呼吸做功、血氧和意识；详细记录呛咳史和异物信息。；完全阻塞按儿科基础生命支持流程；不完全阻塞保持安静、氧疗、禁食，准备支气管镜。",
      "attrs": [
        {
          "k": "气道与呼吸评估",
          "v": "立即评估气道是否完全阻塞、呼吸做功、血氧和意识；详细记录呛咳史和异物信息。"
        },
        {
          "k": "急救配合与术前护理",
          "v": "完全阻塞按儿科基础生命支持流程；不完全阻塞保持安静、氧疗、禁食，准备支气管镜。"
        },
        {
          "k": "术后观察与宣教",
          "v": "术后观察喉水肿、感染、气胸；宣教高风险食物/物品。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_FOREIGN_BODY_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估气道完全/不完全阻塞、呼吸循环，准备转运和禁食。；反复肺炎、同一部位感染、持续喘鸣/肺不张提示陈旧异物。",
      "attrs": [
        {
          "k": "院前与转运评估",
          "v": "评估气道完全/不完全阻塞、呼吸循环，准备转运和禁食。"
        },
        {
          "k": "延迟诊断表现",
          "v": "反复肺炎、同一部位感染、持续喘鸣/肺不张提示陈旧异物。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_FOREIGN_BODY_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "肺炎、肺不张、肺脓肿、气胸、窒息；延迟诊断增加并发症风险。",
      "attrs": [
        {
          "k": "并发症",
          "v": "肺炎、肺不张、肺脓肿、气胸、窒息；延迟诊断增加并发症风险。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_FOREIGN_BODY_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "3 岁以下避免坚果/瓜子/果冻、小零件、磁力珠和纽扣电池；进食时不跑跳/哭闹；家长学习急救。",
      "attrs": [
        {
          "k": "预防与宣教",
          "v": "3 岁以下避免坚果/瓜子/果冻、小零件、磁力珠和纽扣电池；进食时不跑跳/哭闹；家长学习急救。"
        }
      ],
      "styleType": "Prevention"
    },
    {
      "id": "CAT_PERTUSSIS_DIAGNOSIS",
      "type": "Category",
      "name": "诊断",
      "summary": "鼻咽拭子 qPCR/培养、PT-IgG 抗体、血常规；白细胞和淋巴细胞明显升高支持诊断。；白细胞/淋巴细胞、血气、胸片和耐药基因用于重症/耐药判断。",
      "attrs": [
        {
          "k": "诊断与评估",
          "v": "鼻咽拭子 qPCR/培养、PT-IgG 抗体、血常规；白细胞和淋巴细胞明显升高支持诊断。"
        },
        {
          "k": "重症与耐药评估",
          "v": "白细胞/淋巴细胞、血气、胸片和耐药基因用于重症/耐药判断。"
        },
        {
          "k": "症状与危险信号",
          "v": "阵发性痉挛性咳嗽、鸡鸣样回声、咳后呕吐；婴儿可仅表现为呼吸暂停、发绀、心动过缓。"
        }
      ],
      "styleType": "Exam"
    },
    {
      "id": "CAT_PERTUSSIS_DEF",
      "type": "Category",
      "name": "定义",
      "summary": "百日咳鲍特菌引起的高传染性呼吸道感染，典型病程分卡他期、痉咳期和恢复期，持续约 6–12 周。",
      "attrs": [
        {
          "k": "定义与病程",
          "v": "百日咳鲍特菌引起的高传染性呼吸道感染，典型病程分卡他期、痉咳期和恢复期，持续约 6–12 周。"
        }
      ],
      "styleType": "Definition"
    },
    {
      "id": "CAT_PERTUSSIS_PATHOGEN",
      "type": "Category",
      "name": "病原体",
      "summary": "百日咳鲍特菌；近年国内外报告增加，学龄儿童/成人成为婴儿感染的重要传染源，国内大环内酯耐药常见。",
      "attrs": [
        {
          "k": "病原与流行病学",
          "v": "百日咳鲍特菌；近年国内外报告增加，学龄儿童/成人成为婴儿感染的重要传染源，国内大环内酯耐药常见。"
        }
      ],
      "styleType": "Pathogen"
    },
    {
      "id": "CAT_PERTUSSIS_ANATOMY",
      "type": "Category",
      "name": "呼吸系统解剖",
      "summary": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。；气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。",
      "attrs": [
        {
          "k": "上呼吸道解剖特点",
          "v": "婴幼儿上呼吸道短、窄、柔嫩，感染后容易鼻塞、喂养困难，并波及中耳。"
        },
        {
          "k": "下呼吸道解剖特点",
          "v": "气管支气管相对狭窄、纤毛清除弱、肺泡少，感染后易发生分泌物潴留和肺不张。"
        }
      ],
      "styleType": "Anatomy"
    },
    {
      "id": "CAT_PERTUSSIS_DRUG",
      "type": "Category",
      "name": "用药指导",
      "summary": "敏感株可用大环内酯；>2 月龄国内首选口服 TMP-SMX；<2 月龄/重症/磺胺过敏用哌拉西林或头孢哌酮舒巴坦。；耐药/重症按共识选 TMP-SMX/哌拉西林等；高危接触者药物预防。",
      "attrs": [
        {
          "k": "抗菌治疗与重症支持",
          "v": "敏感株可用大环内酯；>2 月龄国内首选口服 TMP-SMX；<2 月龄/重症/磺胺过敏用哌拉西林或头孢哌酮舒巴坦。"
        },
        {
          "k": "耐药、重症与暴露后",
          "v": "耐药/重症按共识选 TMP-SMX/哌拉西林等；高危接触者药物预防。"
        }
      ],
      "styleType": "Drug"
    },
    {
      "id": "CAT_PERTUSSIS_NURSING",
      "type": "Category",
      "name": "护理",
      "summary": "监测痉咳频率/发绀/呼吸暂停、血氧、喂养和体重；识别≤3 月龄、未接种、早产等重症高危。；呼吸道隔离至有效抗菌 5 天或痉咳 21 天；低氧及时氧疗；婴儿可鼻饲防误吸，痉咳时侧卧/头偏。",
      "attrs": [
        {
          "k": "痉咳、氧合与高危评估",
          "v": "监测痉咳频率/发绀/呼吸暂停、血氧、喂养和体重；识别≤3 月龄、未接种、早产等重症高危。"
        },
        {
          "k": "隔离、氧疗与喂养护理",
          "v": "呼吸道隔离至有效抗菌 5 天或痉咳 21 天；低氧及时氧疗；婴儿可鼻饲防误吸，痉咳时侧卧/头偏。"
        },
        {
          "k": "痉咳急救与家庭宣教",
          "v": "痉咳时侧卧/头偏、吸痰、氧疗；家庭识别呼吸暂停和就医信号。"
        }
      ],
      "styleType": "NursingMeasure"
    },
    {
      "id": "CAT_PERTUSSIS_SEVERITY",
      "type": "Category",
      "name": "病情评估",
      "summary": "评估免疫史、家庭接触者、隔离条件和照护能力。；学龄儿童/成人可仅慢性咳嗽；婴儿可仅呼吸暂停/发绀。",
      "attrs": [
        {
          "k": "家庭与隔离评估",
          "v": "评估免疫史、家庭接触者、隔离条件和照护能力。"
        },
        {
          "k": "不典型与婴儿表现",
          "v": "学龄儿童/成人可仅慢性咳嗽；婴儿可仅呼吸暂停/发绀。"
        }
      ],
      "styleType": "NursingAssessment"
    },
    {
      "id": "CAT_PERTUSSIS_COMPLICATION",
      "type": "Category",
      "name": "并发症",
      "summary": "肺炎最常见；婴儿可呼吸暂停、窒息、肺不张、气胸、肺动脉高压、脑病甚至死亡。",
      "attrs": [
        {
          "k": "并发症",
          "v": "肺炎最常见；婴儿可呼吸暂停、窒息、肺不张、气胸、肺动脉高压、脑病甚至死亡。"
        }
      ],
      "styleType": "Complication"
    },
    {
      "id": "CAT_PERTUSSIS_PREVENTION",
      "type": "Category",
      "name": "预防",
      "summary": "按免疫规划接种 DTaP（3、4、5、18 月龄）；高危接触者药物预防；孕妇/家庭成员加强接种。",
      "attrs": [
        {
          "k": "预防与随访",
          "v": "按免疫规划接种 DTaP（3、4、5、18 月龄）；高危接触者药物预防；孕妇/家庭成员加强接种。"
        }
      ],
      "styleType": "Prevention"
    }
  ],
  "edges": [
    {
      "source": "D_CAP",
      "target": "P_SP",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_MP",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_CT",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "S_FEVER",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_CAP",
      "target": "S_COUGH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_CAP",
      "target": "S_TACHYPNEA",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_CAP",
      "target": "S_RETRACTION",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_CAP",
      "target": "S_CRACKLES",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_CAP",
      "target": "S_RESTLESS",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_CAP",
      "target": "E_LAB",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_CAP",
      "target": "E_PATH",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_CAP",
      "target": "E_CXR",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_CAP",
      "target": "E_SPO2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_CAP",
      "target": "T_ABX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_CAP",
      "target": "T_ANTIPY",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "T_ABX",
      "target": "M_AMOX",
      "type": "USES",
      "label": "使用"
    },
    {
      "source": "T_ABX",
      "target": "M_AZITHRO",
      "type": "USES",
      "label": "使用"
    },
    {
      "source": "T_ANTIPY",
      "target": "M_PARA",
      "type": "USES",
      "label": "使用"
    },
    {
      "source": "T_ANTIPY",
      "target": "M_IBU",
      "type": "USES",
      "label": "使用"
    },
    {
      "source": "D_CAP",
      "target": "NA_RESP",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_CAP",
      "target": "NA_TEMP",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_CAP",
      "target": "NA_FAMILY",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_CAP",
      "target": "NM_O2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CAP",
      "target": "NM_FEVER",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CAP",
      "target": "NM_FLUID",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CAP",
      "target": "NM_CHESTPT",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CAP",
      "target": "C_EFFUSION",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_CAP",
      "target": "C_ATELECTASIS",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_CAP",
      "target": "PR_VACCINE",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_CAP",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_CAP",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_SP",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_SP",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_MP",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_MP",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_CT",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_FEVER",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_COUGH",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_TACHYPNEA",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_RETRACTION",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_CRACKLES",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_RESTLESS",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_LAB",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_PATH",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_CXR",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_SPO2",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NA_RESP",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NA_TEMP",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NA_FAMILY",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_O2",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_FEVER",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_FLUID",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_CHESTPT",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "T_ABX",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "T_ANTIPY",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "T_ANTIPY",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "M_AMOX",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "M_AZITHRO",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "M_PARA",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "M_IBU",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_EFFUSION",
      "target": "REF-IDSA-US",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_EFFUSION",
      "target": "REF-IDSA-DRAIN",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_EFFUSION",
      "target": "REF-IDSA-FIBRIN",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_EFFUSION",
      "target": "REF-IDSA-TUBE",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_EFFUSION",
      "target": "REF-IDSA-DEBRID",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_ATELECTASIS",
      "target": "REF-CAP2007A",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PR_VACCINE",
      "target": "REF-CAP2007B",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_CAP",
      "target": "NA_SEVERITY",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_CAP",
      "target": "NM_SYMPTOM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CAP",
      "target": "NM_NUTRITION",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CAP",
      "target": "CAP_C_COINFECTION",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "CAP_PR_GENERAL",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_CAP",
      "target": "P_RSV",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_ADV",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_IFV",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_RHINO",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_SA",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_HI",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_CP",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "P_BP",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_CAP",
      "target": "CAP_C_HIGH_RISK",
      "type": "HIGH_RISK",
      "label": "高危因素"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_DIAGNOSIS",
      "target": "E_LAB",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DIAGNOSIS",
      "target": "E_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DIAGNOSIS",
      "target": "E_CXR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DIAGNOSIS",
      "target": "E_SPO2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DIAGNOSIS",
      "target": "S_FEVER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DIAGNOSIS",
      "target": "S_COUGH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DIAGNOSIS",
      "target": "S_CRACKLES",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_SP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_MP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_CT",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_RSV",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_ADV",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_IFV",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_RHINO",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_SA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_HI",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_CP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "P_BP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PATHOGEN",
      "target": "CAP_C_COINFECTION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "T_ABX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "T_ANTIPY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "M_AMOX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "M_AZITHRO",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "M_PARA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "M_IBU",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "CAP_M_MUCOLYTIC",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "CAP_M_BRONCHODILATOR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "CAP_M_STEROID",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DRUG",
      "target": "CAP_M_ANTIHISTAMINE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NA_RESP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NA_TEMP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NA_FAMILY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NM_O2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NM_FEVER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NM_FLUID",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NM_CHESTPT",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NM_SYMPTOM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_NURSING",
      "target": "NM_NUTRITION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_SEVERITY",
      "target": "NA_SEVERITY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_SEVERITY",
      "target": "CAP_C_HIGH_RISK",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_SEVERITY",
      "target": "S_TACHYPNEA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_SEVERITY",
      "target": "S_RETRACTION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_SEVERITY",
      "target": "S_RESTLESS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_SEVERITY",
      "target": "E_SPO2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_COMPLICATION",
      "target": "C_EFFUSION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_COMPLICATION",
      "target": "C_ATELECTASIS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "CAT_CAP_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CAP_PREVENTION",
      "target": "PR_VACCINE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_PREVENTION",
      "target": "CAP_PR_GENERAL",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CAP_DEF",
      "target": "CAP_DEFINITION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "URI_P_VIRUS",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_URI",
      "target": "URI_E_LAB",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_URI",
      "target": "URI_C_COMPLICATIONS",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_URI",
      "target": "URI_S_FEVER",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_URI",
      "target": "URI_S_NASAL",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_URI",
      "target": "URI_S_COUGH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_URI",
      "target": "URI_NA_SYMPTOM",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_URI",
      "target": "URI_NA_COURSE",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_URI",
      "target": "URI_NM_HYGIENE",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_URI",
      "target": "URI_NM_NUTRITION",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_URI",
      "target": "URI_NM_GENERAL",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_URI",
      "target": "URI_NM_NASAL",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_URI",
      "target": "URI_T_SYMPTOM",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_URI",
      "target": "URI_PR_HYGIENE",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_URI",
      "target": "URI_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_BRON",
      "target": "BRON_P_MICROBE",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_BRON",
      "target": "BRON_S_COUGH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BRON",
      "target": "BRON_S_SPUTUM",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BRON",
      "target": "BRON_S_WHEEZE",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BRON",
      "target": "BRON_NA_COURSE",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BRON",
      "target": "BRON_NA_SPUTUM",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BRON",
      "target": "BRON_NM_NEB",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BRON",
      "target": "BRON_NM_SELFCARE",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BRON",
      "target": "BRON_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BRON",
      "target": "BRON_PR_HYGIENE",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_BRON",
      "target": "BRON_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_BRON",
      "target": "BRON_E",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_BRON",
      "target": "BRON_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_BCH",
      "target": "BCH_P_RSV",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_BCH",
      "target": "BCH_S_WHEEZE",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BCH",
      "target": "BCH_S_COUGH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BCH",
      "target": "BCH_S_FEEDING",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BCH",
      "target": "BCH_S_APNEA",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BCH",
      "target": "BCH_S_CYANOSIS",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BCH",
      "target": "BCH_NA_RESP",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BCH",
      "target": "BCH_NA_FEEDING",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BCH",
      "target": "BCH_NA_TREND",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BCH",
      "target": "BCH_NM_FEEDING",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BCH",
      "target": "BCH_NM_SAFETY",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BCH",
      "target": "BCH_NM_EDUCATION",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BCH",
      "target": "BCH_T_SUPPORTIVE",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BCH",
      "target": "BCH_T_HTS",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BCH",
      "target": "BCH_PR_SMOKE",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_BCH",
      "target": "BCH_C_RESP_FAILURE",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_BCH",
      "target": "BCH_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_BCH",
      "target": "BCH_E",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_C_TRIGGER",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_S_WHEEZE",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_S_COUGH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_S_DYSPNEA",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_S_NIGHT",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_E_SPIRO",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_E_PEF",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_E_ALLERGY",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NA_CONTROL",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NA_INHALER",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NA_ADHERENCE",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NA_TRIGGER",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NM_INHALER",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NM_ACTION",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NM_TRIGGER",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NM_SMOKE",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_NM_EDUCATION",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_T_ICS",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_T_SABA",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_T_OCS",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_T_O2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_T_LTRA",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_C_EXACERBATION",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_C_RESP_FAILURE",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_PR_FOLLOWUP",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTH_PR_VACCINE",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_ASTHMA",
      "target": "ASTHMA_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "ASTH_T_LTRA",
      "target": "ASTH_M_MONTELUKAST",
      "type": "USES",
      "label": "使用"
    },
    {
      "source": "D_CC",
      "target": "CC_C_UACS",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_CC",
      "target": "CC_C_CVA",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_CC",
      "target": "CC_C_PIC",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_CC",
      "target": "CC_C_GERC",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_CC",
      "target": "CC_S_COUGH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_CC",
      "target": "CC_E_CXR",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_CC",
      "target": "CC_E_PFT",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_CC",
      "target": "CC_NA_HISTORY",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_CC",
      "target": "CC_NA_REASSESS",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_CC",
      "target": "CC_NA_TRIGGER",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_CC",
      "target": "CC_NM_ENV",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CC",
      "target": "CC_NM_ADHERENCE",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CC",
      "target": "CC_NM_AIRWAY",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CC",
      "target": "CC_NM_PSYCH",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CC",
      "target": "CC_NM_VACCINE",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_CC",
      "target": "CC_T_CAUSE",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_CC",
      "target": "CC_PR_FOLLOWUP",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_CC",
      "target": "CC_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_CC",
      "target": "CC_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_BO",
      "target": "BO_P_ADENOVIRUS",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_BO",
      "target": "BO_S_COUGH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BO",
      "target": "BO_S_WHEEZE",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BO",
      "target": "BO_S_EXERCISE",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BO",
      "target": "BO_E_HRCT",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_BO",
      "target": "BO_E_PFT",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_BO",
      "target": "BO_NA_RESP",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BO",
      "target": "BO_NA_NUTRITION",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BO",
      "target": "BO_NA_INFECTION",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BO",
      "target": "BO_NM_O2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BO",
      "target": "BO_NM_CHESTPT",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BO",
      "target": "BO_NM_NUTRITION",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BO",
      "target": "BO_NM_HOME_O2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BO",
      "target": "BO_T_STEROID",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BO",
      "target": "BO_T_MACROLIDE",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BO",
      "target": "BO_PR_FOLLOWUP",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_BO",
      "target": "BO_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_BO",
      "target": "BO_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_SDB",
      "target": "SDB_C_UPPER_AIRWAY",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_SDB",
      "target": "SDB_S_SNORING",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_SDB",
      "target": "SDB_S_APNEA",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_SDB",
      "target": "SDB_S_DAYTIME",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_SDB",
      "target": "SDB_S_BEHAVIOR",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_SDB",
      "target": "SDB_S_GROWTH",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_SDB",
      "target": "SDB_E_QUESTIONNAIRE",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_SDB",
      "target": "SDB_E_OXIMETRY",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_SDB",
      "target": "SDB_E_PSG",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NA_SLEEP",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NA_HOME",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NA_SYMPTOMS",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NA_COMORBID",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NM_CPAP",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NM_TRAINING",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NM_SHARED",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_SDB",
      "target": "SDB_NM_PERIOP",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_SDB",
      "target": "SDB_T_ADENOTONSILLECTOMY",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_SDB",
      "target": "SDB_T_CPAP",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_SDB",
      "target": "SDB_C_COGNITIVE",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_SDB",
      "target": "SDB_PR_MONITOR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_SDB",
      "target": "SDB_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_CAUSE",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "LARYNGOMALACIA_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "VIRAL_PN_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "LARYNGITIS_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "BACTERIAL_PN_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "ATYPICAL_PN_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "FUNGAL_PN_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_TB",
      "target": "TB_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_TB",
      "target": "TB_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_TB",
      "target": "TB_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_TB",
      "target": "TB_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_TB",
      "target": "TB_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_TB",
      "target": "TB_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_TB",
      "target": "TB_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_TB",
      "target": "TB_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_TB",
      "target": "TB_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_TB",
      "target": "TB_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_TB",
      "target": "TB_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_TB",
      "target": "TB_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_TB",
      "target": "TB_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_TB",
      "target": "TB_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "LUNG_ABSCESS_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_CAUSE",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "PNEUMOTHORAX_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_CAUSE",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "BRONCHIECTASIS_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_PBB",
      "target": "PBB_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_PBB",
      "target": "PBB_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_PBB",
      "target": "PBB_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_PBB",
      "target": "PBB_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_PBB",
      "target": "PBB_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_PBB",
      "target": "PBB_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_PBB",
      "target": "PBB_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_PBB",
      "target": "PBB_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_PBB",
      "target": "PBB_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_PBB",
      "target": "PBB_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_PBB",
      "target": "PBB_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_PBB",
      "target": "PBB_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_PBB",
      "target": "PBB_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_PBB",
      "target": "PBB_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_CAUSE",
      "type": "CAUSED_BY",
      "label": "病因"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "FOREIGN_BODY_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_DEF",
      "type": "DEFINED_BY",
      "label": "定义"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_PATH",
      "type": "CAUSED_BY",
      "label": "常见病原"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_S",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_S2",
      "type": "PRESENTS",
      "label": "表现为"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_EXAM",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_EXAM2",
      "type": "DIAGNOSED_BY",
      "label": "诊断依据"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_NA",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_NA2",
      "type": "ASSESSED_BY",
      "label": "评估"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_NM",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_NM2",
      "type": "NURSED_BY",
      "label": "护理"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_TX",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_TX2",
      "type": "TREATED_BY",
      "label": "治疗"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_C",
      "type": "COMPLICATES",
      "label": "并发症"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "PERTUSSIS_PR",
      "type": "PREVENTED_BY",
      "label": "预防"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_DIAGNOSIS",
      "target": "URI_S_FEVER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_DIAGNOSIS",
      "target": "URI_S_NASAL",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_DIAGNOSIS",
      "target": "URI_S_COUGH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_DIAGNOSIS",
      "target": "URI_E_LAB",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_DEF",
      "target": "URI_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_PATHOGEN",
      "target": "URI_P_VIRUS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_DRUG",
      "target": "URI_T_SYMPTOM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_NURSING",
      "target": "URI_NA_SYMPTOM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_NURSING",
      "target": "URI_NM_GENERAL",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_NURSING",
      "target": "URI_NM_HYGIENE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_NURSING",
      "target": "URI_NM_NUTRITION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_URI_NURSING",
      "target": "URI_NM_NASAL",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_SEVERITY",
      "target": "URI_NA_COURSE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_COMPLICATION",
      "target": "URI_C_COMPLICATIONS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_URI",
      "target": "CAT_URI_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_URI_PREVENTION",
      "target": "URI_PR_HYGIENE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_DIAGNOSIS",
      "target": "BRON_S_COUGH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRON_DIAGNOSIS",
      "target": "BRON_S_SPUTUM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRON_DIAGNOSIS",
      "target": "BRON_S_WHEEZE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRON_DIAGNOSIS",
      "target": "BRON_E",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_DEF",
      "target": "BRON_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_PATHOGEN",
      "target": "BRON_P_MICROBE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRON_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_DRUG",
      "target": "BRON_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_NURSING",
      "target": "BRON_NA_SPUTUM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRON_NURSING",
      "target": "BRON_NM_NEB",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRON_NURSING",
      "target": "BRON_NM_SELFCARE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_SEVERITY",
      "target": "BRON_NA_COURSE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_COMPLICATION",
      "target": "BRON_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRON",
      "target": "CAT_BRON_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRON_PREVENTION",
      "target": "BRON_PR_HYGIENE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_DIAGNOSIS",
      "target": "BCH_S_COUGH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_DIAGNOSIS",
      "target": "BCH_S_WHEEZE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_DIAGNOSIS",
      "target": "BCH_E",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_DEF",
      "target": "BCH_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_PATHOGEN",
      "target": "BCH_P_RSV",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_DRUG",
      "target": "BCH_T_SUPPORTIVE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_DRUG",
      "target": "BCH_T_HTS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_NURSING",
      "target": "BCH_NA_RESP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_NURSING",
      "target": "BCH_NA_FEEDING",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_NURSING",
      "target": "BCH_NM_EDUCATION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_NURSING",
      "target": "BCH_NM_FEEDING",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_NURSING",
      "target": "BCH_NM_SAFETY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_SEVERITY",
      "target": "BCH_NA_TREND",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_SEVERITY",
      "target": "BCH_S_APNEA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BCH_SEVERITY",
      "target": "BCH_S_CYANOSIS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_COMPLICATION",
      "target": "BCH_C_RESP_FAILURE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BCH",
      "target": "CAT_BCH_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BCH_PREVENTION",
      "target": "BCH_PR_SMOKE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_DIAGNOSIS",
      "target": "ASTH_S_WHEEZE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DIAGNOSIS",
      "target": "ASTH_S_COUGH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DIAGNOSIS",
      "target": "ASTH_S_DYSPNEA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DIAGNOSIS",
      "target": "ASTH_E_SPIRO",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DIAGNOSIS",
      "target": "ASTH_E_PEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DIAGNOSIS",
      "target": "ASTH_E_ALLERGY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_DEF",
      "target": "ASTHMA_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_PATHOGEN",
      "target": "ASTH_C_TRIGGER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_DRUG",
      "target": "ASTH_T_ICS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DRUG",
      "target": "ASTH_T_SABA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DRUG",
      "target": "ASTH_T_OCS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DRUG",
      "target": "ASTH_T_O2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DRUG",
      "target": "ASTH_T_LTRA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_DRUG",
      "target": "ASTH_M_MONTELUKAST",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NA_INHALER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NA_TRIGGER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NA_ADHERENCE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NM_INHALER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NM_ACTION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NM_TRIGGER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NM_EDUCATION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_NURSING",
      "target": "ASTH_NM_SMOKE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_SEVERITY",
      "target": "ASTH_NA_CONTROL",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_SEVERITY",
      "target": "ASTH_S_NIGHT",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_COMPLICATION",
      "target": "ASTH_C_EXACERBATION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_COMPLICATION",
      "target": "ASTH_C_RESP_FAILURE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ASTHMA",
      "target": "CAT_ASTHMA_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ASTHMA_PREVENTION",
      "target": "ASTH_PR_FOLLOWUP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ASTHMA_PREVENTION",
      "target": "ASTH_PR_VACCINE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_DIAGNOSIS",
      "target": "CC_S_COUGH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_DIAGNOSIS",
      "target": "CC_E_CXR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_DIAGNOSIS",
      "target": "CC_E_PFT",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_DEF",
      "target": "CC_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_PATHOGEN",
      "target": "CC_C_UACS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_PATHOGEN",
      "target": "CC_C_CVA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_PATHOGEN",
      "target": "CC_C_PIC",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_PATHOGEN",
      "target": "CC_C_GERC",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_DRUG",
      "target": "CC_T_CAUSE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_NURSING",
      "target": "CC_NA_HISTORY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_NURSING",
      "target": "CC_NA_TRIGGER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_NURSING",
      "target": "CC_NM_AIRWAY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_NURSING",
      "target": "CC_NM_PSYCH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_NURSING",
      "target": "CC_NM_VACCINE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_NURSING",
      "target": "CC_NM_ENV",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_CC_NURSING",
      "target": "CC_NM_ADHERENCE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_SEVERITY",
      "target": "CC_NA_REASSESS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_COMPLICATION",
      "target": "CC_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CC",
      "target": "CAT_CC_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_CC_PREVENTION",
      "target": "CC_PR_FOLLOWUP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_DIAGNOSIS",
      "target": "BO_S_COUGH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_DIAGNOSIS",
      "target": "BO_S_WHEEZE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_DIAGNOSIS",
      "target": "BO_S_EXERCISE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_DIAGNOSIS",
      "target": "BO_E_HRCT",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_DIAGNOSIS",
      "target": "BO_E_PFT",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_DEF",
      "target": "BO_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_PATHOGEN",
      "target": "BO_P_ADENOVIRUS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_DRUG",
      "target": "BO_T_STEROID",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_DRUG",
      "target": "BO_T_MACROLIDE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_NURSING",
      "target": "BO_NA_RESP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_NURSING",
      "target": "BO_NA_NUTRITION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_NURSING",
      "target": "BO_NM_HOME_O2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_NURSING",
      "target": "BO_NM_O2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_NURSING",
      "target": "BO_NM_CHESTPT",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BO_NURSING",
      "target": "BO_NM_NUTRITION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_SEVERITY",
      "target": "BO_NA_INFECTION",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_COMPLICATION",
      "target": "BO_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BO",
      "target": "CAT_BO_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BO_PREVENTION",
      "target": "BO_PR_FOLLOWUP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_S_SNORING",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_S_APNEA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_S_DAYTIME",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_S_BEHAVIOR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_S_GROWTH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_E_QUESTIONNAIRE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_E_OXIMETRY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DIAGNOSIS",
      "target": "SDB_E_PSG",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_DEF",
      "target": "SDB_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_PATHOGEN",
      "target": "SDB_C_UPPER_AIRWAY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_DRUG",
      "target": "SDB_T_ADENOTONSILLECTOMY",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_DRUG",
      "target": "SDB_T_CPAP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_NURSING",
      "target": "SDB_NA_SLEEP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_NURSING",
      "target": "SDB_NA_HOME",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_NURSING",
      "target": "SDB_NA_COMORBID",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_NURSING",
      "target": "SDB_NM_PERIOP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_NURSING",
      "target": "SDB_NM_CPAP",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_NURSING",
      "target": "SDB_NM_TRAINING",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_SDB_NURSING",
      "target": "SDB_NM_SHARED",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_SEVERITY",
      "target": "SDB_NA_SYMPTOMS",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_COMPLICATION",
      "target": "SDB_C_COGNITIVE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_SDB",
      "target": "CAT_SDB_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_SDB_PREVENTION",
      "target": "SDB_PR_MONITOR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_DIAGNOSIS",
      "target": "LARYNGOMALACIA_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGOMALACIA_DIAGNOSIS",
      "target": "LARYNGOMALACIA_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGOMALACIA_DIAGNOSIS",
      "target": "LARYNGOMALACIA_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_DEF",
      "target": "LARYNGOMALACIA_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_PATHOGEN",
      "target": "LARYNGOMALACIA_CAUSE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGOMALACIA_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_DRUG",
      "target": "LARYNGOMALACIA_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGOMALACIA_DRUG",
      "target": "LARYNGOMALACIA_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_NURSING",
      "target": "LARYNGOMALACIA_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGOMALACIA_NURSING",
      "target": "LARYNGOMALACIA_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGOMALACIA_NURSING",
      "target": "LARYNGOMALACIA_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_SEVERITY",
      "target": "LARYNGOMALACIA_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGOMALACIA_SEVERITY",
      "target": "LARYNGOMALACIA_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_COMPLICATION",
      "target": "LARYNGOMALACIA_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGOMALACIA",
      "target": "CAT_LARYNGOMALACIA_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGOMALACIA_PREVENTION",
      "target": "LARYNGOMALACIA_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_DIAGNOSIS",
      "target": "VIRAL_PN_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_VIRAL_PN_DIAGNOSIS",
      "target": "VIRAL_PN_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_VIRAL_PN_DIAGNOSIS",
      "target": "VIRAL_PN_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_DEF",
      "target": "VIRAL_PN_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_PATHOGEN",
      "target": "VIRAL_PN_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_VIRAL_PN_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_DRUG",
      "target": "VIRAL_PN_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_VIRAL_PN_DRUG",
      "target": "VIRAL_PN_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_NURSING",
      "target": "VIRAL_PN_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_VIRAL_PN_NURSING",
      "target": "VIRAL_PN_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_VIRAL_PN_NURSING",
      "target": "VIRAL_PN_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_SEVERITY",
      "target": "VIRAL_PN_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_VIRAL_PN_SEVERITY",
      "target": "VIRAL_PN_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_COMPLICATION",
      "target": "VIRAL_PN_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_VIRAL_PN",
      "target": "CAT_VIRAL_PN_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_VIRAL_PN_PREVENTION",
      "target": "VIRAL_PN_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_DIAGNOSIS",
      "target": "LARYNGITIS_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGITIS_DIAGNOSIS",
      "target": "LARYNGITIS_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGITIS_DIAGNOSIS",
      "target": "LARYNGITIS_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_DEF",
      "target": "LARYNGITIS_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_PATHOGEN",
      "target": "LARYNGITIS_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGITIS_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_DRUG",
      "target": "LARYNGITIS_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGITIS_DRUG",
      "target": "LARYNGITIS_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_NURSING",
      "target": "LARYNGITIS_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGITIS_NURSING",
      "target": "LARYNGITIS_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGITIS_NURSING",
      "target": "LARYNGITIS_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_SEVERITY",
      "target": "LARYNGITIS_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LARYNGITIS_SEVERITY",
      "target": "LARYNGITIS_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_COMPLICATION",
      "target": "LARYNGITIS_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LARYNGITIS",
      "target": "CAT_LARYNGITIS_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LARYNGITIS_PREVENTION",
      "target": "LARYNGITIS_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_DIAGNOSIS",
      "target": "BACTERIAL_PN_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BACTERIAL_PN_DIAGNOSIS",
      "target": "BACTERIAL_PN_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BACTERIAL_PN_DIAGNOSIS",
      "target": "BACTERIAL_PN_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_DEF",
      "target": "BACTERIAL_PN_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_PATHOGEN",
      "target": "BACTERIAL_PN_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BACTERIAL_PN_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_DRUG",
      "target": "BACTERIAL_PN_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BACTERIAL_PN_DRUG",
      "target": "BACTERIAL_PN_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_NURSING",
      "target": "BACTERIAL_PN_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BACTERIAL_PN_NURSING",
      "target": "BACTERIAL_PN_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BACTERIAL_PN_NURSING",
      "target": "BACTERIAL_PN_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_SEVERITY",
      "target": "BACTERIAL_PN_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BACTERIAL_PN_SEVERITY",
      "target": "BACTERIAL_PN_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_COMPLICATION",
      "target": "BACTERIAL_PN_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BACTERIAL_PN",
      "target": "CAT_BACTERIAL_PN_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BACTERIAL_PN_PREVENTION",
      "target": "BACTERIAL_PN_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_DIAGNOSIS",
      "target": "ATYPICAL_PN_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ATYPICAL_PN_DIAGNOSIS",
      "target": "ATYPICAL_PN_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ATYPICAL_PN_DIAGNOSIS",
      "target": "ATYPICAL_PN_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_DEF",
      "target": "ATYPICAL_PN_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_PATHOGEN",
      "target": "ATYPICAL_PN_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ATYPICAL_PN_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_DRUG",
      "target": "ATYPICAL_PN_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ATYPICAL_PN_DRUG",
      "target": "ATYPICAL_PN_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_NURSING",
      "target": "ATYPICAL_PN_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ATYPICAL_PN_NURSING",
      "target": "ATYPICAL_PN_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ATYPICAL_PN_NURSING",
      "target": "ATYPICAL_PN_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_SEVERITY",
      "target": "ATYPICAL_PN_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_ATYPICAL_PN_SEVERITY",
      "target": "ATYPICAL_PN_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_COMPLICATION",
      "target": "ATYPICAL_PN_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_ATYPICAL_PN",
      "target": "CAT_ATYPICAL_PN_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_ATYPICAL_PN_PREVENTION",
      "target": "ATYPICAL_PN_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_DIAGNOSIS",
      "target": "FUNGAL_PN_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FUNGAL_PN_DIAGNOSIS",
      "target": "FUNGAL_PN_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FUNGAL_PN_DIAGNOSIS",
      "target": "FUNGAL_PN_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_DEF",
      "target": "FUNGAL_PN_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_PATHOGEN",
      "target": "FUNGAL_PN_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FUNGAL_PN_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_DRUG",
      "target": "FUNGAL_PN_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FUNGAL_PN_DRUG",
      "target": "FUNGAL_PN_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_NURSING",
      "target": "FUNGAL_PN_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FUNGAL_PN_NURSING",
      "target": "FUNGAL_PN_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FUNGAL_PN_NURSING",
      "target": "FUNGAL_PN_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_SEVERITY",
      "target": "FUNGAL_PN_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FUNGAL_PN_SEVERITY",
      "target": "FUNGAL_PN_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_COMPLICATION",
      "target": "FUNGAL_PN_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FUNGAL_PN",
      "target": "CAT_FUNGAL_PN_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FUNGAL_PN_PREVENTION",
      "target": "FUNGAL_PN_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_DIAGNOSIS",
      "target": "TB_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_TB_DIAGNOSIS",
      "target": "TB_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_TB_DIAGNOSIS",
      "target": "TB_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_DEF",
      "target": "TB_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_PATHOGEN",
      "target": "TB_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_TB_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_DRUG",
      "target": "TB_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_TB_DRUG",
      "target": "TB_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_NURSING",
      "target": "TB_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_TB_NURSING",
      "target": "TB_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_TB_NURSING",
      "target": "TB_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_SEVERITY",
      "target": "TB_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_TB_SEVERITY",
      "target": "TB_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_COMPLICATION",
      "target": "TB_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_TB",
      "target": "CAT_TB_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_TB_PREVENTION",
      "target": "TB_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_DIAGNOSIS",
      "target": "LUNG_ABSCESS_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LUNG_ABSCESS_DIAGNOSIS",
      "target": "LUNG_ABSCESS_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LUNG_ABSCESS_DIAGNOSIS",
      "target": "LUNG_ABSCESS_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_DEF",
      "target": "LUNG_ABSCESS_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_PATHOGEN",
      "target": "LUNG_ABSCESS_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LUNG_ABSCESS_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_DRUG",
      "target": "LUNG_ABSCESS_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LUNG_ABSCESS_DRUG",
      "target": "LUNG_ABSCESS_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_NURSING",
      "target": "LUNG_ABSCESS_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LUNG_ABSCESS_NURSING",
      "target": "LUNG_ABSCESS_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LUNG_ABSCESS_NURSING",
      "target": "LUNG_ABSCESS_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_SEVERITY",
      "target": "LUNG_ABSCESS_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_LUNG_ABSCESS_SEVERITY",
      "target": "LUNG_ABSCESS_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_COMPLICATION",
      "target": "LUNG_ABSCESS_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_LUNG_ABSCESS",
      "target": "CAT_LUNG_ABSCESS_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_LUNG_ABSCESS_PREVENTION",
      "target": "LUNG_ABSCESS_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_DIAGNOSIS",
      "target": "PNEUMOTHORAX_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PNEUMOTHORAX_DIAGNOSIS",
      "target": "PNEUMOTHORAX_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PNEUMOTHORAX_DIAGNOSIS",
      "target": "PNEUMOTHORAX_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_DEF",
      "target": "PNEUMOTHORAX_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_PATHOGEN",
      "target": "PNEUMOTHORAX_CAUSE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PNEUMOTHORAX_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_DRUG",
      "target": "PNEUMOTHORAX_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PNEUMOTHORAX_DRUG",
      "target": "PNEUMOTHORAX_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_NURSING",
      "target": "PNEUMOTHORAX_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PNEUMOTHORAX_NURSING",
      "target": "PNEUMOTHORAX_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PNEUMOTHORAX_NURSING",
      "target": "PNEUMOTHORAX_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_SEVERITY",
      "target": "PNEUMOTHORAX_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PNEUMOTHORAX_SEVERITY",
      "target": "PNEUMOTHORAX_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_COMPLICATION",
      "target": "PNEUMOTHORAX_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PNEUMOTHORAX",
      "target": "CAT_PNEUMOTHORAX_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PNEUMOTHORAX_PREVENTION",
      "target": "PNEUMOTHORAX_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_DIAGNOSIS",
      "target": "BRONCHIECTASIS_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRONCHIECTASIS_DIAGNOSIS",
      "target": "BRONCHIECTASIS_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRONCHIECTASIS_DIAGNOSIS",
      "target": "BRONCHIECTASIS_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_DEF",
      "target": "BRONCHIECTASIS_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_PATHOGEN",
      "target": "BRONCHIECTASIS_CAUSE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRONCHIECTASIS_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_DRUG",
      "target": "BRONCHIECTASIS_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRONCHIECTASIS_DRUG",
      "target": "BRONCHIECTASIS_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_NURSING",
      "target": "BRONCHIECTASIS_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRONCHIECTASIS_NURSING",
      "target": "BRONCHIECTASIS_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRONCHIECTASIS_NURSING",
      "target": "BRONCHIECTASIS_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_SEVERITY",
      "target": "BRONCHIECTASIS_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_BRONCHIECTASIS_SEVERITY",
      "target": "BRONCHIECTASIS_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_COMPLICATION",
      "target": "BRONCHIECTASIS_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_BRONCHIECTASIS",
      "target": "CAT_BRONCHIECTASIS_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_BRONCHIECTASIS_PREVENTION",
      "target": "BRONCHIECTASIS_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_DIAGNOSIS",
      "target": "PBB_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PBB_DIAGNOSIS",
      "target": "PBB_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PBB_DIAGNOSIS",
      "target": "PBB_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_DEF",
      "target": "PBB_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_PATHOGEN",
      "target": "PBB_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PBB_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_DRUG",
      "target": "PBB_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PBB_DRUG",
      "target": "PBB_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_NURSING",
      "target": "PBB_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PBB_NURSING",
      "target": "PBB_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PBB_NURSING",
      "target": "PBB_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_SEVERITY",
      "target": "PBB_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PBB_SEVERITY",
      "target": "PBB_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_COMPLICATION",
      "target": "PBB_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PBB",
      "target": "CAT_PBB_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PBB_PREVENTION",
      "target": "PBB_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_DIAGNOSIS",
      "target": "FOREIGN_BODY_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FOREIGN_BODY_DIAGNOSIS",
      "target": "FOREIGN_BODY_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FOREIGN_BODY_DIAGNOSIS",
      "target": "FOREIGN_BODY_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_DEF",
      "target": "FOREIGN_BODY_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_PATHOGEN",
      "target": "FOREIGN_BODY_CAUSE",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FOREIGN_BODY_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_DRUG",
      "target": "FOREIGN_BODY_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FOREIGN_BODY_DRUG",
      "target": "FOREIGN_BODY_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_NURSING",
      "target": "FOREIGN_BODY_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FOREIGN_BODY_NURSING",
      "target": "FOREIGN_BODY_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FOREIGN_BODY_NURSING",
      "target": "FOREIGN_BODY_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_SEVERITY",
      "target": "FOREIGN_BODY_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_FOREIGN_BODY_SEVERITY",
      "target": "FOREIGN_BODY_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_COMPLICATION",
      "target": "FOREIGN_BODY_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_FOREIGN_BODY",
      "target": "CAT_FOREIGN_BODY_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_FOREIGN_BODY_PREVENTION",
      "target": "FOREIGN_BODY_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_DIAGNOSIS",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_DIAGNOSIS",
      "target": "PERTUSSIS_EXAM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PERTUSSIS_DIAGNOSIS",
      "target": "PERTUSSIS_EXAM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PERTUSSIS_DIAGNOSIS",
      "target": "PERTUSSIS_S",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_DEF",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_DEF",
      "target": "PERTUSSIS_DEF",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_PATHOGEN",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_PATHOGEN",
      "target": "PERTUSSIS_PATH",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_ANATOMY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_ANATOMY",
      "target": "ANATOMY_UPPER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PERTUSSIS_ANATOMY",
      "target": "ANATOMY_LOWER",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_DRUG",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_DRUG",
      "target": "PERTUSSIS_TX",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PERTUSSIS_DRUG",
      "target": "PERTUSSIS_TX2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_NURSING",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_NURSING",
      "target": "PERTUSSIS_NA",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PERTUSSIS_NURSING",
      "target": "PERTUSSIS_NM",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PERTUSSIS_NURSING",
      "target": "PERTUSSIS_NM2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_SEVERITY",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_SEVERITY",
      "target": "PERTUSSIS_NA2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "CAT_PERTUSSIS_SEVERITY",
      "target": "PERTUSSIS_S2",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_COMPLICATION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_COMPLICATION",
      "target": "PERTUSSIS_C",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_PERTUSSIS",
      "target": "CAT_PERTUSSIS_PREVENTION",
      "type": "HAS_CATEGORY",
      "label": "大类"
    },
    {
      "source": "CAT_PERTUSSIS_PREVENTION",
      "target": "PERTUSSIS_PR",
      "type": "CATEGORY_ITEM",
      "label": "包含"
    },
    {
      "source": "D_CAP",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_SP",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_MP",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_CT",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_FEVER",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_COUGH",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_TACHYPNEA",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_RETRACTION",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_CRACKLES",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "S_RESTLESS",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_LAB",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_PATH",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_CXR",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "E_SPO2",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NA_TEMP",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NA_FAMILY",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_O2",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_FLUID",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "T_ABX",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "M_AMOX",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "M_AZITHRO",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_EFFUSION",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "C_ATELECTASIS",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PR_VACCINE",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NA_SEVERITY",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_SYMPTOM",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_SYMPTOM",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "NM_NUTRITION",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_C_COINFECTION",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_PR_GENERAL",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_RSV",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_ADV",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_IFV",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_RHINO",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_SA",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_HI",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_CP",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "P_BP",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_C_HIGH_RISK",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_M_MUCOLYTIC",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_M_BRONCHODILATOR",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_M_STEROID",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_M_ANTIHISTAMINE",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CAP_DEFINITION",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_URI",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_URI",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_URI",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_P_VIRUS",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_P_VIRUS",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_S_FEVER",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_S_NASAL",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_S_NASAL",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_S_COUGH",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_E_LAB",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_C_COMPLICATIONS",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NA_SYMPTOM",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NA_SYMPTOM",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NA_COURSE",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NM_GENERAL",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NM_HYGIENE",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NM_HYGIENE",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_T_SYMPTOM",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_T_SYMPTOM",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NM_NUTRITION",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NM_NUTRITION",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NM_NUTRITION",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_NM_NASAL",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_PR_HYGIENE",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_PR_HYGIENE",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "URI_DEF",
      "target": "REF-URI2013",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_BRON",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_BRON",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_BRON",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_P_MICROBE",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_P_MICROBE",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_S_COUGH",
      "target": "REF-ANTIPY",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_S_COUGH",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_S_SPUTUM",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_S_WHEEZE",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_NA_SPUTUM",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_NA_COURSE",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_NM_NEB",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_NM_NEB",
      "target": "REF-NEB-STEROID2014",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_NM_SELFCARE",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_PR_HYGIENE",
      "target": "REF-RRTI2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_DEF",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_E",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_TX",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRON_C",
      "target": "REF-NICE-NG120",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_BCH",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_P_RSV",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_P_RSV",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_S_WHEEZE",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_S_COUGH",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_S_FEEDING",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_S_APNEA",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_S_CYANOSIS",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_NA_RESP",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_NA_FEEDING",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_NA_TREND",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_NM_EDUCATION",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_NM_FEEDING",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_NM_SAFETY",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_T_SUPPORTIVE",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_T_SUPPORTIVE",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_T_HTS",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_PR_SMOKE",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_C_RESP_FAILURE",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_DEF",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_DEF",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_DEF",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BCH_E",
      "target": "REF-NICE-QS122",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_ASTHMA",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_ASTHMA",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_ASTHMA",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_C_TRIGGER",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_C_TRIGGER",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_WHEEZE",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_WHEEZE",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_WHEEZE",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_COUGH",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_COUGH",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_DYSPNEA",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_DYSPNEA",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_SPIRO",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_SPIRO",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_SPIRO",
      "target": "REF-PFT2014",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_PEF",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_PEF",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_ALLERGY",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_ALLERGY",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_E_ALLERGY",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NA_CONTROL",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NA_CONTROL",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NA_CONTROL",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NA_INHALER",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NA_TRIGGER",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_INHALER",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_INHALER",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_ACTION",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_ACTION",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_TRIGGER",
      "target": "REF-ASTHMA-INTL2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_TRIGGER",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_TRIGGER",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_ICS",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_ICS",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_SABA",
      "target": "REF-NEB2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_SABA",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_OCS",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_OCS",
      "target": "REF-ASTHMA-SEVERE2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_OCS",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_O2",
      "target": "REF-ASTHMA-SEVERE2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_O2",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_LTRA",
      "target": "REF-ASTHMA-SEVERE2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_T_LTRA",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_M_MONTELUKAST",
      "target": "REF-ASTHMA-SEVERE2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_C_EXACERBATION",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_C_EXACERBATION",
      "target": "REF-ASTHMA-SEVERE2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_PR_FOLLOWUP",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_PR_FOLLOWUP",
      "target": "REF-ASTHMA-INTL2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_PR_FOLLOWUP",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_NIGHT",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_S_NIGHT",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_EDUCATION",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NA_ADHERENCE",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NA_ADHERENCE",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_SMOKE",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_NM_SMOKE",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_C_RESP_FAILURE",
      "target": "REF-ASTHMA-SEVERE2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_C_RESP_FAILURE",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTH_PR_VACCINE",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTHMA_DEF",
      "target": "REF-ASTHMA2004",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ASTHMA_DEF",
      "target": "REF-ASTHMA2025",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_CC",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_C_UACS",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_C_CVA",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_C_CVA",
      "target": "REF-GINA2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_C_PIC",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_C_GERC",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_S_COUGH",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_E_CXR",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_E_PFT",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NA_HISTORY",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NA_REASSESS",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NA_TRIGGER",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NM_AIRWAY",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NM_PSYCH",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NM_VACCINE",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_T_CAUSE",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NM_ENV",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_NM_ADHERENCE",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_PR_FOLLOWUP",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_DEF",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "CC_C",
      "target": "REF-CC2008",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_BO",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_P_ADENOVIRUS",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_S_COUGH",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_S_WHEEZE",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_S_EXERCISE",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_E_HRCT",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_E_PFT",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_NA_RESP",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_NA_NUTRITION",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_NA_INFECTION",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_NM_HOME_O2",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_NM_O2",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_NM_CHESTPT",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_T_STEROID",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_T_MACROLIDE",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_NM_NUTRITION",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_PR_FOLLOWUP",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_DEF",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BO_C",
      "target": "REF-BO2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "D_SDB",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_C_UPPER_AIRWAY",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_S_SNORING",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_S_APNEA",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_S_DAYTIME",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_S_BEHAVIOR",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_S_GROWTH",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_E_QUESTIONNAIRE",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_E_OXIMETRY",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_E_PSG",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NA_SLEEP",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NA_HOME",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NA_SYMPTOMS",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NA_COMORBID",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NM_PERIOP",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NM_CPAP",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NM_TRAINING",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_NM_SHARED",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_T_ADENOTONSILLECTOMY",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_T_CPAP",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_PR_MONITOR",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_C_COGNITIVE",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "SDB_DEF",
      "target": "REF-BTS-SDB2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_DEF",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_CAUSE",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_S",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_EXAM",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_NA",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_NM",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_TX",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_C",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGOMALACIA_PR",
      "target": "REF-LARYNGO2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_DEF",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_PATH",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_S",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_EXAM",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_NA",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_NM",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_TX",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_C",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "VIRAL_PN_PR",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_DEF",
      "target": "REF-CROUP2018",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_PATH",
      "target": "REF-CROUP2014",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_S",
      "target": "REF-CROUP2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_EXAM",
      "target": "REF-CROUP2018",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_NA",
      "target": "REF-CROUP2014",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_NM",
      "target": "REF-CROUP2018",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_TX",
      "target": "REF-CROUP2018",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_TX",
      "target": "REF-CROUP2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_TX",
      "target": "REF-CROUP-COCHRANE2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_C",
      "target": "REF-CROUP2014",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LARYNGITIS_PR",
      "target": "REF-CROUP2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_DEF",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_PATH",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_S",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_EXAM",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_NA",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_NM",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_TX",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_C",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BACTERIAL_PN_PR",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_DEF",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_PATH",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_S",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_EXAM",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_NA",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_NM",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_TX",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_C",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "ATYPICAL_PN_PR",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_DEF",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_PATH",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_S",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_EXAM",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_NA",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_NM",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_TX",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_C",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FUNGAL_PN_PR",
      "target": "REF-FUNGAL2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_DEF",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_PATH",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_S",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_EXAM",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_EXAM",
      "target": "REF-TB-REVIEW2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_NA",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_NM",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_TX",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_TX",
      "target": "REF-TB-REVIEW2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_C",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "TB_PR",
      "target": "REF-TB-WHO2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LUNG_ABSCESS_DEF",
      "target": "REF-LUNG-ABSCESS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LUNG_ABSCESS_PATH",
      "target": "REF-LUNG-ABSCESS2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LUNG_ABSCESS_S",
      "target": "REF-LUNG-ABSCESS2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LUNG_ABSCESS_EXAM",
      "target": "REF-LUNG-ABSCESS2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LUNG_ABSCESS_TX",
      "target": "REF-LUNG-ABSCESS2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LUNG_ABSCESS_C",
      "target": "REF-LUNG-ABSCESS2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "LUNG_ABSCESS_PR",
      "target": "REF-LUNG-ABSCESS2026",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PNEUMOTHORAX_DEF",
      "target": "REF-PNEUMOTHORAX2012",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PNEUMOTHORAX_EXAM",
      "target": "REF-PNEUMOTHORAX2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PNEUMOTHORAX_NA",
      "target": "REF-PNEUMOTHORAX2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PNEUMOTHORAX_TX",
      "target": "REF-PNEUMOTHORAX2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PNEUMOTHORAX_C",
      "target": "REF-PNEUMOTHORAX2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PNEUMOTHORAX_PR",
      "target": "REF-PNEUMOTHORAX2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_DEF",
      "target": "REF-BRONCHIECTASIS-LANCET2018",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_CAUSE",
      "target": "REF-BRONCHIECTASIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_S",
      "target": "REF-BRONCHIECTASIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_EXAM",
      "target": "REF-BRONCHIECTASIS-LANCET2018",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_NA",
      "target": "REF-BRONCHIECTASIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_NM",
      "target": "REF-BRONCHIECTASIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_TX",
      "target": "REF-BRONCHIECTASIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_TX",
      "target": "REF-BRONCHIECTASIS2021",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_C",
      "target": "REF-BRONCHIECTASIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "BRONCHIECTASIS_PR",
      "target": "REF-BRONCHIECTASIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_DEF",
      "target": "REF-PBB2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_PATH",
      "target": "REF-PBB2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_S",
      "target": "REF-PBB2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_EXAM",
      "target": "REF-PBB2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_EXAM",
      "target": "REF-PBB2017",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_NM",
      "target": "REF-PBB2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_TX",
      "target": "REF-PBB2017",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_C",
      "target": "REF-PBB2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PBB_PR",
      "target": "REF-PBB2020",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FOREIGN_BODY_DEF",
      "target": "REF-FOREIGN-BODY2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FOREIGN_BODY_S",
      "target": "REF-FOREIGN-BODY2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FOREIGN_BODY_EXAM",
      "target": "REF-FOREIGN-BODY2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FOREIGN_BODY_NA",
      "target": "REF-FOREIGN-BODY2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FOREIGN_BODY_TX",
      "target": "REF-FOREIGN-BODY2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FOREIGN_BODY_C",
      "target": "REF-FOREIGN-BODY2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "FOREIGN_BODY_PR",
      "target": "REF-FOREIGN-BODY2023",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_DEF",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_PATH",
      "target": "REF-CAP2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_PATH",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_S",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_EXAM",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_NA",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_NM",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_TX",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_C",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    },
    {
      "source": "PERTUSSIS_PR",
      "target": "REF-PERTUSSIS2024",
      "type": "SUPPORTED_BY",
      "label": "依据"
    }
  ]
};
