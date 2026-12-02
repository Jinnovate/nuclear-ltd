const tour = document.querySelector("[data-tour]");
const tabList = tour.querySelector("[data-tour-tabs]");
const tabs = [...tabList.querySelectorAll("[data-tour-tab]")];
const panels = [...tour.querySelectorAll("[data-tour-panel]")];

tabList.setAttribute("role", "tablist");
tabList.setAttribute("aria-label", "Stages of the station tour");

tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;
  tab.addEventListener("click", () => selectTab(index));
});

function selectTab(activeIndex) {
  tabs.forEach((tab, index) => {
    const active = index === activeIndex;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });
}

tabList.addEventListener("keydown", (event) => {
  const current = tabs.indexOf(event.target);
  const nextByKey = {
    ArrowLeft: (current - 1 + tabs.length) % tabs.length,
    ArrowRight: (current + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  };

  if (current === -1 || !Object.hasOwn(nextByKey, event.key)) return;

  event.preventDefault();
  const next = nextByKey[event.key];
  selectTab(next);
  tabs[next].focus();
});

selectTab(0);
tabList.hidden = false;

const quietView = document.querySelector(".quiet-view");
const openQuietView = document.querySelector("[data-open-quiet]");
const closeQuietView = quietView.querySelector(".quiet-close");

if (typeof quietView.showModal === "function") {
  openQuietView.hidden = false;
  openQuietView.addEventListener("click", () => quietView.showModal());
  closeQuietView.addEventListener("click", () => quietView.close());
}
