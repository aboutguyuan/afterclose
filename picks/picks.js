const rows = Array.from(document.querySelectorAll("section details"));
const search = document.getElementById("search");
const toggle = document.getElementById("toggle");
const reset = document.getElementById("reset");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
document.querySelector(".tools").hidden = false;

function update() {
  const key = search.value.trim().toLowerCase();
  for (const row of rows) row.hidden = !row.querySelector(".company").textContent.toLowerCase().includes(key);
  const visible = rows.filter(row => !row.hidden);
  count.textContent = key ? "匹配 " + visible.length + " / " + rows.length + " 只" : "按综合分排序";
  empty.hidden = visible.length > 0;
  toggle.disabled = !visible.length;
  toggle.textContent = visible.length && visible.every(row => row.open) ? "全部收起" : "全部展开";
}

function showLinkedStock() {
  const stock = rows.find(row => row.id === location.hash.slice(1).toUpperCase());
  if (!stock) return;
  search.value = "";
  stock.open = true;
  update();
  stock.scrollIntoView({block: "start"});
}

search.addEventListener("input", update);
reset.addEventListener("click", () => {
  search.value = "";
  update();
  search.focus();
});
toggle.addEventListener("click", () => {
  const expand = rows.some(row => !row.hidden && !row.open);
  for (const row of rows) if (!row.hidden) row.open = expand;
  update();
});
for (const row of rows) {
  row.addEventListener("toggle", update);
  row.querySelector("summary").addEventListener("click", () => {
    const url = new URL(location.href);
    if (!row.open) url.hash = row.id;
    else if (url.hash.toUpperCase() === "#" + row.id) url.hash = "";
    history.replaceState(history.state, "", url);
  });
}
window.addEventListener("hashchange", showLinkedStock);
window.addEventListener("pageshow", update);
update();
showLinkedStock();
