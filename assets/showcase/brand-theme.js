"use strict";

(() => {
  const panel = document.getElementById("theme-panel");
  const choice = panel.querySelector("#theme-choice");
  const editor = panel.querySelector("#theme-editor");
  const picker = panel.querySelector("#theme-file");
  const message = panel.querySelector("#theme-message");
  const palette = document.getElementById("design-palette");
  const specimen = panel.querySelector("#theme-specimen");
  const field = key => panel.querySelector("#theme-" + key);
  const format = "infograph-studio/theme@1";
  const colorRoles = ["background", "text", "accent"];
  const fontRoles = ["heading", "body"];

  function theme(name, background, text, accent, heading, body) {
    return {format, name, colors: {background, text, accent}, fonts: {heading, body}};
  }

  const themes = {
    harbor: theme("港口标识", "#f2f3e9", "#193348", "#b54c28", "思源黑体", "微软雅黑"),
    botanical: theme("植物标本", "#f5efdf", "#283e35", "#7d472a", "思源宋体", "思源黑体"),
    stage: theme("剧场节目单", "#241f2c", "#f0eada", "#ed9d5a", "思源宋体", "微软雅黑"),
    custom: theme("我的主题", "#fbf8ef", "#20251e", "#ac3820", "思源黑体", "思源黑体")
  };

  function getTheme() {
    return theme(field("name").value.trim() || "我的主题", ...colorRoles.map(key => field(key).value),
      ...fontRoles.map(key => field(key).value.trim() || "无衬线黑体"));
  }

  function loadFields(value) {
    field("name").value = value.name;
    for (const key of colorRoles) field(key).value = value.colors[key];
    for (const key of fontRoles) field(key).value = value.fonts[key];
  }

  function luminance(hex) {
    const linear = hex.slice(1).match(/../g).map(channel => {
      const value = parseInt(channel, 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  }

  function fontFamily(name) {
    const fallback = /宋|serif/i.test(name) && !/sans/i.test(name) ? '"SimSun", serif' : '"Microsoft YaHei", sans-serif';
    return JSON.stringify(name) + ", " + fallback;
  }

  function updatePreview() {
    editor.hidden = !choice.value;
    if (choice.value) {
      const {colors, fonts} = getTheme();
      for (const key of colorRoles) {
        panel.querySelector('output[for="theme-' + key + '"]').textContent = colors[key].toUpperCase();
      }
      specimen.style.backgroundColor = colors.background;
      specimen.style.color = colors.text;
      specimen.style.borderColor = colors.accent;
      specimen.querySelector("strong").style.fontFamily = fontFamily(fonts.heading);
      specimen.querySelector("span").style.fontFamily = fontFamily(fonts.body);
      const a = luminance(colors.background);
      const b = luminance(colors.text);
      const contrast = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const note = contrast < 4.5 ? "建议拉开字色与底色明暗。" : "";
      const override = palette.value && palette.value !== "按预设" ? "当前方案另选了配色，仅沿用主题字体。" : "";
      field("contrast").textContent = "主题文字与纯色底的对比度 " + contrast.toFixed(2) + ":1。" + note + override;
    }
  }

  function apply() {
    updatePreview();
    document.dispatchEvent(new Event("infograph-theme-change"));
  }

  function themePrompt() {
    if (!choice.value) return "";
    const {name, colors, fonts} = getTheme();
    const roles = palette.value === "按预设"
      ? "底色 " + colors.background + "，文字色 " + colors.text + "，强调色 " + colors.accent + "。"
      : "用本次显式选择的配色。";
    return "品牌主题「" + name + "」：" + roles + "标题字体 " + fonts.heading + "，正文字体 " + fonts.body +
      "。宿主或模型无法精确再现时，采用相近的中文字体层级并说明差异。";
  }

  window.infographTheme = {
    prompt: themePrompt,
    swatches() {
      if (!choice.value) return null;
      const {colors} = getTheme();
      return colorRoles.map(key => colors[key]);
    }
  };

  loadFields(themes.custom);
  choice.addEventListener("change", () => {
    if (choice.value && choice.value !== "custom") loadFields(themes[choice.value]);
    message.textContent = "";
    apply();
  });
  editor.addEventListener("input", () => {
    choice.value = "custom";
    message.textContent = "";
    apply();
  });
  palette.addEventListener("input", updatePreview);
  document.querySelector("#design-form").addEventListener("click", event => {
    if (event.target.closest("[data-scene]")) updatePreview();
  });

  function validLabel(value) {
    return typeof value === "string" && value.trim().length > 0 && value.length <= 80 && !/[\u0000-\u001f]/.test(value);
  }

  function isTheme(data) {
    return data?.format === format && validLabel(data.name)
      && colorRoles.every(key => typeof data.colors?.[key] === "string" && /^#[0-9a-f]{6}$/i.test(data.colors[key]))
      && fontRoles.every(key => validLabel(data.fonts?.[key]));
  }

  panel.querySelector("#theme-import").addEventListener("click", () => picker.click());
  picker.addEventListener("change", async () => {
    const file = picker.files[0];
    if (!file) return;
    try {
      const value = JSON.parse(await file.text());
      if (!isTheme(value)) throw new Error("格式不匹配。");
      loadFields(value);
      choice.value = "custom";
      apply();
      message.textContent = "已导入主题「" + value.name + "」。";
    } catch {
      message.textContent = "导入失败。请选择工作台导出的主题 JSON，或检查名称、三种十六进制颜色和两项字体。";
    } finally {
      picker.value = "";
    }
  });

  panel.querySelector("#theme-export").addEventListener("click", () => {
    const value = getTheme();
    const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], {type: "application/json"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "infograph-theme.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
