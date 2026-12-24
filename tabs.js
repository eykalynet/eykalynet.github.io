// Show one section at a time. Without JavaScript, every section stays visible.
const tabs = [...document.querySelectorAll(".tab")];
const links = [...document.querySelectorAll(".tabs a")];

function show() {
  const current = tabs.find((tab) => "#" + tab.id === location.hash) || tabs[0];
  tabs.forEach((tab) => (tab.hidden = tab !== current));
  links.forEach((link) => {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

document.documentElement.classList.add("js");
links.forEach((link) =>
  link.addEventListener("click", (event) => {
    event.preventDefault();
    history.pushState(null, "", link.hash);
    show();
  })
);
addEventListener("popstate", show);
addEventListener("hashchange", show);
show();
scrollTo(0, 0);
