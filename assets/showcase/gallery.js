"use strict";

// On the public site, open the rendered documentation. Local copies keep their offline links.
if (location.hostname === "julyanxu.github.io") {
  for (const link of document.querySelectorAll('a[href^="references/"][href$=".md"]')) {
    link.href = "https://github.com/JulyanXu/infograph-studio/blob/main/" + link.getAttribute("href");
  }
}

const specimens = Array.from(document.querySelectorAll(".specimen"));
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const search = document.querySelector("#style-search");
const count = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");
const normalize = (text) => text.normalize("NFKC").toLowerCase().trim();
const familyNames = new Map(filterButtons.map(button => [button.dataset.filter, button.textContent]));
const searchable = specimens.map(card => ({
  card,
  text: normalize([card.id, familyNames.get(card.dataset.family), card.textContent, card.dataset.keywords, card.dataset.recipe].join(" "))
}));
let selectedFamily = "all";

function applyFilters() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const {card, text} of searchable) {
    const inFamily = selectedFamily === "all" || selectedFamily === card.dataset.family;
    const visible = inFamily && terms.every(term => text.includes(term));
    card.hidden = !visible;
    if (visible) matches++;
  }
  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === selectedFamily));
  }
  count.textContent = familyNames.get(selectedFamily) + " · " + matches + " 款";
  noResults.hidden = matches > 0;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    selectedFamily = button.dataset.filter;
    applyFilters();
  });
}
search.addEventListener("input", applyFilters);
document.querySelector("#clear-filters").addEventListener("click", () => {
  selectedFamily = "all";
  search.value = "";
  applyFilters();
  search.focus();
});
document.querySelector(".filter-controls").hidden = false;
count.hidden = false;
applyFilters();

const viewer = document.querySelector("#viewer");
const image = document.querySelector("#viewer-image");
const promptField = document.querySelector("#preset-prompt");
const copyStatus = document.querySelector(".copy-status");

for (const link of document.querySelectorAll(".sample")) {
  link.addEventListener("click", (event) => {
    if (typeof viewer.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const name = link.dataset.name;
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    document.querySelector("#viewer-title").textContent = name;
    document.querySelector("#viewer-en").textContent = link.dataset.en;
    document.querySelector("#viewer-description").textContent = link.closest("article").querySelector("p").textContent;
    const recipe = link.closest("article").dataset.recipe;
    document.querySelector("#viewer-recipe").textContent = recipe;
    promptField.value = "请用「" + name + "」预设为我的文案制作信息图，先给出逐图提纲和建议张数。\n\n风格要求：" + recipe;
    document.querySelector(".original").href = link.href;
    copyStatus.textContent = "";
    viewer.dispatchEvent(new CustomEvent("preset-preview", {detail: link.closest("article")}));
    viewer.showModal();
  });
}

document.querySelector(".close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});
async function copyFromField(field, status) {
  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = "已复制，可粘贴到 Agent 对话中。";
  } catch {
    const details = field.closest("details");
    if (details) details.open = true;
    field.focus();
    field.select();
    status.textContent = "已选中指令，请使用系统复制操作。";
  }
}
document.querySelector(".copy").addEventListener("click", () => copyFromField(promptField, copyStatus));
