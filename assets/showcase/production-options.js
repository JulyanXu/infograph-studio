/* Production settings build a text request. The page does not open reference files. */
(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const mode = byId("production-mode");
  const count = byId("production-count");
  const alternative = byId("variant-style");
  const multi = new Set(["series", "cards", "variants"]);
  const modeNames = Object.fromEntries([...mode.options].map(option => [option.value, option.text]));
  const styleNames = new Map([...document.querySelectorAll(".specimen")].map(card =>
    [card.id, card.querySelector(".sample").dataset.name]
  ));
  for (const [id, name] of styleNames) alternative.add(new Option(name, id));

  const refs = byId("reference-inputs");
  let lastReference = 0;
  function appendReference() {
    const number = ++lastReference;
    const group = document.createElement("fieldset");
    group.dataset.reference = number;
    group.innerHTML = '<legend>参考 ' + number + '</legend>' +
      '<label for="ref-name-' + number + '">文件名或素材名称</label>' +
      '<input type="text" id="ref-name-' + number + '" placeholder="例如，版式参考.png">' +
      '<label for="ref-role-' + number + '">参考用途</label><select id="ref-role-' + number + '"></select>' +
      '<label for="ref-scope-' + number + '">使用范围（可选）</label>' +
      '<input type="text" id="ref-scope-' + number + '" placeholder="例如，只参考左侧栏的留白">';
    refs.append(group);
    const role = byId("ref-role-" + number);
    for (const label of ["风格", "构图", "主体外观", "配色", "材质", "文字层级"]) {
      role.add(new Option(label, label));
    }
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "reference-action";
    remove.textContent = "移除此参考";
    remove.setAttribute("aria-label", "移除参考 " + number);
    remove.addEventListener("click", () => {
      group.remove();
      refs.dispatchEvent(new Event("input", {bubbles: true}));
      byId("add-reference").focus();
    });
    group.append(remove);
    return byId("ref-name-" + number);
  }
  appendReference();
  byId("add-reference").addEventListener("click", () => appendReference().focus());

  function showFields() {
    byId("production-count-row").hidden = !multi.has(mode.value);
    byId("variant-fields").hidden = mode.value !== "variants";
    byId("revision-fields").hidden = mode.value !== "edit";
    byId("production-overview").textContent = modeNames[mode.value];
  }

  // The same validation and request builder serves the workbench and gallery modal.
  function read(card) {
    const kind = mode.value;
    const styleName = styleNames.get(card.id);
    const errors = [];
    const instructions = [];
    let heading = "";

    if (kind === "edit") {
      const target = byId("revision-target").value.trim();
      const change = byId("revision-change").value.trim();
      const keep = byId("revision-keep").value.trim();
      if (!target) errors.push([byId("revision-target"), "请填写要返修的图号或原文件名。"]);
      if (!change) errors.push([byId("revision-change"), "请填写具体的修改要求。"]);
      heading = "请单张返修「" + target + "」。以我提供的原图为编辑对象，先确认图号对应的文件。";
      instructions.push("修改要求：" + change);
      if (keep) instructions.push("必须保留：" + keep);
      instructions.push("仅修改指定部分，原有文案、构图、比例和主体细节均以未要求改动的原图为准。保留原文件，将结果另存为新的 PNG 版本。");
      instructions.push("若原图尚未附上或当前 Agent 无法编辑已有图片，请说明缺少的文件或能力，将这张图标为待返修。");
    } else if (kind === "conversation") {
      heading = "请用「" + styleName + "」预设为我的文案制作信息图。沿用对话中已确定的成品形式与张数。";
      instructions.push("形式未定时先确认；张数未定时随逐图提纲推荐，让我调整。");
    } else if (kind === "single") {
      heading = "请用「" + styleName + "」预设，为这份内容制作 1 张完整的信息图。";
      instructions.push("先给出这张图的内容提纲与布局。");
    } else {
      const entered = count.value.trim().normalize("NFKC");
      const quantity = entered.replace(/^0+(?=\d)/, "");
      if (entered && (!/^\d+$/.test(quantity) || quantity === "0" || quantity === "1")) {
        errors.push([count, "多图张数须为至少 2 的整数，也可留空。"]);
      }
      const countDescription = entered ? "共 " + quantity + " 张" : "随提纲建议张数，供我调整";
      heading = "请制作「" + modeNames[kind] + "」，" + countDescription + "。";
      if (kind === "series" || kind === "cards") {
        instructions.push("全组沿用「" + styleName + "」及已选配色、字形层级和插画语言。");
        if (kind === "series") {
          instructions.push("先提交按阅读顺序展开的逐图提纲。通常选首张作为视觉参考；若封面的设计有别于内页，则选择有代表性的内页。该图通过校对后，后续各张分别引用同一张参考图，统一视觉语言。");
          instructions.push("若宿主无法使用选定的图像作为参考，请标明视觉参考待处理，并与我确定是否仅沿用文字配方。");
        } else {
          instructions.push("先提交逐卡提纲。每张卡有自己的标题、必要背景和一个完整要点，可以独立发布。");
        }
      } else {
        const alt = alternative.value;
        const differences = byId("variant-notes").value.trim();
        if (alt === card.id && !differences) {
          errors.push([byId("variant-notes"), "沿用同一画风时，请写明各版要比较的差异，例如两栏与单列。"]);
        }
        instructions.push("各版本沿用同一份定稿文案与信息范围，分别提出设计方案，再按确认的差异出图。");
        instructions.push("第一版采用「" + styleName + "」。" + (alt ? "备选版本采用「" + styleNames.get(alt) + "」。" : "由 Agent 提议其他有明显区别的画风或排版。"));
        if (alt && alt !== card.id) instructions.push("备选版本的视觉配方：" + byId(alt).dataset.recipe);
        if (differences) instructions.push("各版区别：" + differences);
        instructions.push("下列基础配方用于第一版；其余版本按各自选定的风格、配色或排版呈现。");
      }
    }

    const referenceLines = [];
    for (const group of refs.querySelectorAll("fieldset[data-reference]")) {
      const number = group.dataset.reference;
      const input = byId("ref-name-" + number);
      const name = input.value.trim();
      const role = byId("ref-role-" + number).value;
      const scope = byId("ref-scope-" + number).value.trim();
      if (!name) {
        if (scope) errors.push([input, "参考 " + number + " 已有限定条件，请补上素材名称。"]);
        continue;
      }
      const restriction = scope ? "。使用范围：" + scope : "";
      referenceLines.push("参考 " + number + "「" + name + "」用于" + role + restriction + "。");
    }
    if (referenceLines.length) {
      instructions.push(...referenceLines);
      instructions.push("参考名称是待在 Agent 中另附的素材。实际收到并可读取相应附件后，仅按上述用途使用。图中文字采用本次文案；若缺少附件或宿主不支持参考图，请告知我并把相关参考要求标为待处理。");
    }
    return {heading, instructions, errors, includeDesign: kind !== "edit" || byId("revision-design").checked};
  }

  function report(request) {
    for (const field of byId("production-panel").querySelectorAll('[aria-invalid="true"]')) {
      field.removeAttribute("aria-invalid");
    }
    for (const [field] of request.errors) field.setAttribute("aria-invalid", "true");
    byId("production-error").textContent = request.errors.map(([,message]) => message).join(" ");
  }

  window.infographProduction = {showFields, read, report};
})();

