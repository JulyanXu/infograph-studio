/* The picker describes a production request. Its diagram is deliberately a schematic. */
(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const style = byId("design-style");
  const form = byId("design-form");
  const customRatio = byId("custom-ratio");
  const large = byId("design-large");
  const command = byId("design-command");
  const status = byId("design-copy-status");
  const copy = byId("copy-design");
  const viewer = byId("viewer");
  const cards = new Map([...document.querySelectorAll(".specimen")].map(card => [card.id, card]));
  const sample = card => card.querySelector(".sample");
  const baseLabel = "保留预设";
  const options = {
    layout: {
      "保留预设": "按所选风格的原有构图组织信息。",
      "焦点标注": "围绕主图分布短注，用引线连接到对应部位。",
      "步骤流程": "依次排列动作，每一步有可识别的顺序和结果。",
      "时间轴": "沿同一时间方向排列事件，在已知的时间节点标注日期。",
      "并排对照": "为多个对象使用相同的对照维度和对齐的阅读顺序。",
      "分组网格": "按类别分块，每格只承载一组相关要点。",
      "层级树": "从根主题展开父子分支，用缩进和连线标明归属。",
      "定量图表": "使用原始数值、单位及统计口径。缺少数据时先向我索取，再绘制带标签和刻度的图表。",
      "决策路径": "以问题和条件组织分支，让每条路径通向明确的结果。"
    },
    ratio: Object.fromEntries(["原比例","1:1","4:5","3:4","9:16","16:9","3:2","A4竖版","自定义"].map(label => [label, label])),
    audience: {
      "通用读者": "先讲核心信息，为必要术语补简短说明。",
      "儿童共读": "用熟悉的实物做例子，短句表达，为共读讲解留出停顿。",
      "初学者": "从直观例子入手，术语首次出现时给出简释。",
      "专业同行": "保留必要术语、单位与方法细节，明确依据和适用范围。",
      "决策者": "先给结论，再呈现证据、取舍和行动条件。"
    },
    palette: {
      "按预设": "沿用风格样图的既有配色。",
      "冷色": "以蓝绿与冰灰建立层次，深墨色承载正文。",
      "暖色": "以陶土红与暖砂色组织重点，深褐色承载正文。",
      "黑白": "使用明暗、轮廓与纹理区分类别。",
      "高对比蓝橙": "深蓝与橙色形成重点对比，同时用形状或标签区分类别。"
    },
    density: {
      "按内容": "按文案长短分配信息块，保证完整可读。",
      "精简": "优先保留主结论和必要标签，减少次要说明。",
      "常规": "每个要点配简短说明，主次分开排列。",
      "详细": "为定义、依据和限定条件设置独立说明区，内容过多时建议分图。"
    }
  };
  const controls = {};
  for (const [key, entries] of Object.entries(options)) {
    const select = byId("design-" + key);
    for (const label of Object.keys(entries)) select.add(new Option(label, label));
    controls[key] = select;
  }
  for (const [id, card] of cards) style.add(new Option(sample(card).dataset.name, id));

  const scenes = {
    classroom: {layout:"焦点标注", ratio:"4:5", audience:"儿童共读", palette:"暖色", density:"精简", large:true},
    mobile: {layout:"分组网格", ratio:"9:16", audience:"通用读者", palette:"冷色", density:"常规", large:false},
    meeting: {layout:"并排对照", ratio:"16:9", audience:"决策者", palette:"按预设", density:"精简", large:true},
    reference: {layout:"分组网格", ratio:"A4竖版", audience:"专业同行", palette:"黑白", density:"详细", large:false}
  };
  const sceneUse = {
    classroom: "供儿童与讲解者共同观察，标注紧邻对应物件。",
    mobile: "供手机纵向阅读，把并列要点分成自上而下的独立信息块。",
    meeting: "供会议投影远读，在同一屏内对齐要比较的对象。",
    reference: "供黑白打印后随手查询与现场勾对，按类别对齐条目，为需要核对的事项预留勾选位置。"
  };
  let chosenScene = "";
  const defaultLayouts = {
    "clay-diorama":"分组网格","studio-flatlay":"分组网格","blueprint":"焦点标注","risograph":"分组网格",
    "pixel-quest":"焦点标注","paper-relief":"焦点标注","macro-lens":"分组网格","transit-map":"步骤流程",
    "adventure-comic":"步骤流程","axonometric":"层级树","swiss-editorial":"分组网格","gradient-mesh":"分组网格",
    "classroom-chalk":"焦点标注","pictogram-guide":"分组网格","wooden-blocks":"焦点标注",
    "archive-letterpress":"焦点标注","e-paper":"分组网格","contact-sheet":"分组网格"
  };
  const readOptions = () => Object.fromEntries(Object.entries(controls).map(([key, node]) => [key, node.value]));
  function ratioFor(value) {
    if (value === "原比例") return {label:"原比例（样图 1:1）", w:1, h:1};
    if (value === "A4竖版") return {label:"A4 竖版（210:297）", w:210, h:297};
    const input = value === "自定义" ? customRatio.value.trim() : value;
    const match = /^(\d+(?:\.\d+)?)\s*[:：/]\s*(\d+(?:\.\d+)?)$/.exec(input);
    if (!match) return null;
    const [w,h] = match.slice(1).map(Number);
    if (!Number.isFinite(w / h) || !Number.isFinite(h / w) || w <= 0 || h <= 0) return null;
    return {label:w + ":" + h, w, h};
  }
  const largeAdvice = "扩大正文字号与留白，提高文字对比，用图形与标签共同表达，并保留逐图文稿。";
  function promptFor(card, values, ratio, request) {
    const problem = request.errors[0]?.[1] || (request.includeDesign && !ratio ? "请填写有效的自定义宽高比。" : "");
    if (problem) return {text:"", problem};
    const lines = [request.heading, ...request.instructions];
    if (!request.includeDesign) return {text:lines.join("\n"), problem:""};
    const theme = window.infographTheme?.prompt?.();
    const paletteAdvice = values.palette === "按预设" && theme ? "采用本次主题颜色。" : options.palette[values.palette];
    lines.push(
      "基础风格：" + card.dataset.recipe,
      theme,
      "以下选项优先于基础风格中的相应设置。",
      chosenScene ? "使用场景：" + sceneUse[chosenScene] : "",
      "版式：" + values.layout + "。" + options.layout[values.layout],
      "画幅：" + ratio.label + "。依照实际画幅重新安排标题、图形与文案，保持内容完整。",
      "受众：" + values.audience + "。" + options.audience[values.audience],
      "配色：" + values.palette + "。" + paletteAdvice,
      "信息密度：" + values.density + "。" + options.density[values.density],
      large.checked ? "大字易读：" + largeAdvice : ""
    );
    return {text:lines.filter(Boolean).join("\n"), problem:""};
  }

  const swatches = {
    "冷色":["#e8f1f2","#165e71","#478694"], "暖色":["#f9e9d7","#8b3827","#bd7046"],
    "黑白":["#fafafa","#212121","#727272"], "高对比蓝橙":["#faf5e8","#0b365c","#be4a13"]
  };
  function drawWire(card, values, ratio) {
    const svg = byId("design-wire");
    svg.replaceChildren();
    if (!ratio) return;
    const r = ratio.w / ratio.h;
    const width = r < 1 ? 300 * r : 300;
    const height = r < 1 ? 300 : 300 / r;
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.style.width = "min(100%, " + Math.min(300 * r, 780) + "px)";
    svg.style.aspectRatio = ratio.w + " / " + ratio.h;
    const colors = swatches[values.palette] || window.infographTheme?.swatches?.() ||
      [...card.querySelectorAll(".palette i")].map(el => el.style.backgroundColor);
    const [base,accent,second] = colors;
    // Coordinates use percentages of the page. Stroke widths and letters use
    // the short edge, which keeps typography in proportion across page shapes.
    const x = percent => width * percent / 100;
    const y = percent => height * percent / 100;
    const unit = Math.min(width, height) / 100;

    function element(tag, attributes, content) {
      const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [key, value] of Object.entries(attributes)) {
        node.setAttribute(key, value);
      }
      if (content !== undefined) node.textContent = content;
      svg.append(node);
    }
    function box(left, top, w, h, color) {
      element("rect", {x: x(left), y: y(top), width: x(w), height: y(h), fill: color});
    }
    function line(left, top, right, bottom, color = "#59625a") {
      element("line", {
        x1: x(left), y1: y(top), x2: x(right), y2: y(bottom),
        stroke: color, "stroke-width": unit * 0.8
      });
    }
    function polygon(vertices, fill, stroke = "none") {
      const points = vertices.map(([left, top]) => x(left) + "," + y(top)).join(" ");
      element("polygon", {points, fill, stroke, "stroke-width": unit});
    }
    function textAt(left, top, content, size, align = "start") {
      element("text", {
        x: x(left), y: y(top), fill: "#182219", "font-family": "Microsoft YaHei, sans-serif",
        "font-weight": 600, "font-size": size * unit, "text-anchor": align
      }, content);
    }
    function cardBlock(left, top, w, h, label) {
      box(left, top, w, h, "#fffef9");
      box(left, top, 1.4, h, accent);
      textAt(left + w / 2, top + h * 0.61, label, large.checked ? 5.6 : 4.7, "middle");
    }
    function dot(left, top, size, color) {
      element("circle", {cx: x(left), cy: y(top), r: unit * size, fill: color});
    }

    const name = values.layout === baseLabel ? defaultLayouts[card.id] || "焦点标注" : values.layout;
    element("title", {id: "wire-title"}, name + "构图，画幅 " + ratio.label);
    box(0, 0, 100, 100, "#f9f8f1");
    element("rect", {x: 0, y: 0, width, height, fill: base, opacity: 0.18});
    textAt(6, large.checked ? 17 : 15, "主题标题", large.checked ? 11 : 8.6);
    line(6, 21, 94, 21, accent);

    if (name === "焦点标注") {
      box(7, 34, 45, 42, base);
      polygon([[8,74], [23,47], [32,59], [39,51], [52,75]], accent);
      dot(42, 43, 3.1, second);
      ["要点甲", "要点乙", "要点丙"].forEach((label, index) => {
        const top = 32 + index * 19;
        line(40, 46 + index * 8, 62, top + 7);
        cardBlock(61, top, 32, 13, label);
      });
    } else if (name === "时间轴") {
      if (r > 1.2) {
        line(14, 55, 85, 55, accent);
        ["起点", "经过", "结果"].forEach((label, index) => {
          const left = 14 + index * 35;
          dot(left, 55, 2.5, accent);
          textAt(left, index === 1 ? 43 : 72, label, 5.6, "middle");
        });
      } else {
        line(17, 31, 17, 80, accent);
        ["起点", "经过", "结果"].forEach((label, index) => {
          const top = 29 + index * 20;
          dot(17, top + 6, 2.8, accent);
          cardBlock(26, top, 65, 13, label);
        });
      }
    } else if (name === "步骤流程") {
      ["步骤一", "步骤二", "步骤三"].forEach((label, index) => {
        const left = 12 + index * 8;
        const top = 29 + index * 20;
        cardBlock(left, top, 58, 13, label);
        if (index < 2) {
          line(left + 26, top + 13, left + 26, top + 17);
          line(left + 26, top + 17, left + 33, top + 17);
          line(left + 33, top + 17, left + 33, top + 20);
        }
      });
    } else if (name === "分组网格") {
      const indexStyle = values.layout === baseLabel && ["pictogram-guide", "e-paper"].includes(card.id);
      if (r < 0.72 || (indexStyle && r <= 1.25)) {
        ["主题甲", "主题乙", "主题丙"].forEach((label, index) => {
          cardBlock(7, 28 + index * 18, 86, 15, label);
        });
      } else {
        ["主题甲", "主题乙", "主题丙", "主题丁"].forEach((label, index) => {
          const left = 7 + (index % 2) * 45;
          const top = 29 + Math.floor(index / 2) * 26;
          cardBlock(left, top, 40, 21, label);
        });
      }
    } else if (name === "并排对照") {
      ["对象甲", "对象乙"].forEach((label, index) => {
        const left = index === 0 ? 7 : 53;
        cardBlock(left, 29, 40, 45, label);
        box(left, 29, 40, 3, index === 0 ? accent : second);
        line(left + 5, 63, left + 35, 63);
        line(left + 5, 68, left + 27, 68);
      });
    } else if (name === "层级树" || name === "决策路径") {
      const decision = name === "决策路径";
      line(50, 48, 50, 54);
      line(25, 54, 75, 54);
      line(25, 54, 25, 65);
      line(75, 54, 75, 65);
      if (decision) {
        polygon([[50,25], [70,38], [50,51], [30,38]], "#fffef9", accent);
        textAt(50, 40, "条件", 5.2, "middle");
      } else {
        cardBlock(31, 31, 38, 16, "主类");
      }
      cardBlock(8, 65, 34, 13, decision ? "符合" : "子类甲");
      cardBlock(58, 65, 34, 13, decision ? "不符合" : "子类乙");
    } else if (name === "定量图表") {
      line(22, 28, 22, 79);
      line(22, 79, 92, 79);
      const barWidths = [44, 62, 30];
      ["甲", "乙", "丙"].forEach((label, index) => {
        textAt(12, 39 + index * 14, label, 5);
        box(23, 31 + index * 14, barWidths[index], 9, index === 1 ? second : accent);
      });
    }
    const rows = {"精简": 1, "常规": 2, "详细": 3, "按内容": 2}[values.density];
    for (let row = 0; row < rows; row++) {
      box(7, 86 + row * 3, 70 - row * 13, 0.8, "#6c746a");
    }
  }

  function refresh() {
    const card = cards.get(style.value);
    const values = readOptions();
    const ratio = ratioFor(values.ratio);
    const link = sample(card);
    byId("style-thumb").src = link.querySelector("img").src;
    byId("style-image-link").href = link.href;
    byId("style-image-link").setAttribute("aria-label","查看「"+link.dataset.name+"」固定 PNG 样图");
    byId("custom-ratio-row").hidden = values.ratio !== "自定义";
    customRatio.setAttribute("aria-invalid", String(!ratio));
    byId("ratio-error").textContent = ratio ? "" : "请输入大于零的宽和高，例如 5:4。";
    byId("wire-ratio").textContent = ratio ? ratio.label : "待填写宽高比";
    drawWire(card,values,ratio);
    const advice = byId("design-advice");
    const recommendations = [options.layout[values.layout], options.audience[values.audience], options.density[values.density]];
    if (chosenScene) recommendations.unshift(sceneUse[chosenScene]);
    if (large.checked) recommendations.push(largeAdvice);
    advice.textContent = ratio ? recommendations.join("") : "请先填写有效宽高比，以查看构图和完整指令。";
    window.infographProduction.showFields();
    const request = window.infographProduction.read(card);
    window.infographProduction.report(request);
    const result = promptFor(card,values,ratio,request);
    command.value = result.text;
    copy.disabled = Boolean(result.problem);
    status.textContent = result.problem;
    if (viewer.open && previewedCard) updateViewer(previewedCard);
    for (const button of form.querySelectorAll("[data-scene]")) {
      button.setAttribute("aria-pressed", String(button.dataset.scene === chosenScene));
    }
  }
  for (const button of form.querySelectorAll("[data-scene]")) {
    button.addEventListener("click", () => {
      chosenScene = button.dataset.scene;
      const next = scenes[chosenScene];
      for (const [key, select] of Object.entries(controls)) select.value = next[key];
      large.checked = next.large;
      refresh();
    });
  }
  form.addEventListener("input", event => {
    if (Object.values(controls).includes(event.target) || event.target === large || event.target === customRatio) chosenScene = "";
    refresh();
  });
  document.addEventListener("infograph-theme-change", refresh);
  form.addEventListener("submit",event=>event.preventDefault());
  copy.addEventListener("click",()=>copyFromField(command,status));

  let previewedCard;
  function updateViewer(card) {
    const values = readOptions();
    const ratio = ratioFor(values.ratio);
    const previewCommand = byId("preset-prompt");
    const result = promptFor(card, values, ratio, window.infographProduction.read(card));
    previewCommand.value = result.text || result.problem;
    viewer.querySelector(".copy").disabled = Boolean(result.problem);
  }
  viewer.addEventListener("preset-preview",event=>{
    previewedCard = event.detail;
    updateViewer(previewedCard);
  });
  viewer.querySelector(".configure-style").addEventListener("click",()=>{
    if (!previewedCard) return;
    style.value = previewedCard.id;
    refresh();
    viewer.close();
    byId("designer").scrollIntoView({block:"start"});
    style.focus({preventScroll:true});
  });
  refresh();
  for (const node of document.querySelectorAll("[data-design-only]")) node.hidden=false;
})();

