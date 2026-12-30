const categories = [...new Set(entries.map(item=>item.category))];
const terms = entries;
const shortNames = {"Foundational AI and machine learning":"AI & machine learning","Agents and agentic systems":"Agentic systems","Agentic capabilities":"Agentic capabilities","Evaluation, validation, and governance":"Evaluation & governance","Emerging and conceptual AI terminology":"Emerging concepts"};
const labels = categories.map(name=>shortNames[name] || name);
let activeCategory = "all";
let activeLetter = "all";

const searchInput = document.querySelector("#search-input");
const categoryFilters = document.querySelector("#category-filters");
const letterFilters = document.querySelector("#letter-filters");
const results = document.querySelector("#results");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");

function button(label, value, group, active, disabled = false) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = group === "category" ? "filter-button" : "letter-button";
  el.textContent = label;
  el.dataset.value = value;
  el.setAttribute("aria-pressed", String(active));
  el.disabled = disabled;
  return el;
}

function renderControls() {
  categoryFilters.replaceChildren(button("All terms", "all", "category", activeCategory === "all"));
  categories.forEach((category, index) => categoryFilters.append(button(labels[index], category, "category", activeCategory === category)));
  const initials = new Set(terms.map(({ term }) => term[0].toUpperCase()));
  letterFilters.replaceChildren(button("All", "all", "letter", activeLetter === "all"));
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => letterFilters.append(button(letter, letter, "letter", activeLetter === letter, !initials.has(letter))));
}

const perPage = 12;
const pages = document.querySelector('#pages');
function render(requestedPage = 1) {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = terms.filter(item => {
    const matchesQuery = !query || `${item.term} ${item.definition} ${item.application}`.toLocaleLowerCase().includes(query);
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesLetter = activeLetter === "all" || item.term.toUpperCase().startsWith(activeLetter);
    return matchesQuery && matchesCategory && matchesLetter;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const page = Math.max(1, Math.min(totalPages, requestedPage));
  const start = (page-1)*perPage;
  const shown = filtered.slice(start,start+perPage);
  results.replaceChildren(...shown.map(item => {
    const row = document.createElement("article");
    row.className = "term-row";
    const heading = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item.term;
    const category = document.createElement("div");
    category.className = "category";
    category.textContent = item.category;
    heading.append(title, category);
    const copy = document.createElement("div");
    const definition = document.createElement("p");
    definition.className = "definition";
    definition.textContent = item.definition;
    const why = document.createElement("p");
    why.className = "why";
    const strong = document.createElement("strong");
    strong.textContent = "In practice  ";
    why.append(strong, item.application);
    const refs = document.createElement('div');
    refs.className = 'references';
    for (const [kind, name, url] of item.refs) {
      const line = document.createElement('div');
      const link = document.createElement('a');
      link.href = url;
      link.textContent = name;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      line.append(kind + ' · ', link);
      refs.append(line);
    }
    copy.append(definition, refs);
    row.append(heading, copy, why);
    return row;
  }));

  emptyState.hidden = filtered.length !== 0;
  resultCount.textContent = filtered.length ? `Showing ${start+1}–${start+shown.length} of ${filtered.length} terms` : '0 matching terms';
  pages.replaceChildren();
  pages.hidden = totalPages < 2;
  function pageButton(label, number, disabled, current = false) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.disabled = disabled;
    if (typeof label === 'number') {
      el.className = 'page-index';
      el.setAttribute('aria-label', 'Page '+number+' of '+totalPages);
    }
    if(current) el.setAttribute('aria-current','page');
    el.onclick = () => {
      render(number);
      resultCount.focus({preventScroll:true});
      resultCount.scrollIntoView({block:'start',behavior:'instant'});
    };
    pages.append(el);
  }
  if (totalPages > 1) {
    pageButton('Previous',page-1,page===1);
    for(let n=1;n<=totalPages;n++) pageButton(n,n,false,n===page);
    pageButton('Next',page+1,page===totalPages);
  }
  document.querySelector("#reset").hidden = !query && activeCategory === "all" && activeLetter === "all";
  renderControls();
}

categoryFilters.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  activeCategory = target.dataset.value;
  render();
});
letterFilters.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  activeLetter = target.dataset.value;
  render();
});
searchInput.addEventListener("input", () => render());
document.addEventListener("keydown", event => {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

render();

document.querySelector("#reset").onclick = () => {
  searchInput.value = "";
  activeCategory = activeLetter = "all";
  render();
  searchInput.focus();
};