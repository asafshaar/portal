// The Share button of each island. A phone opens its own share window; a computer gets a small menu.
// Shared by the home page in English and in Hebrew. The words are in the pages.
{
  const menu = document.getElementById("menu"), copy = document.getElementById("copy"), copyText = copy.textContent;
  const phone = navigator.share && matchMedia("(pointer: coarse)").matches;
  let now; // the button whose menu is open
  const count = (via) => window.shCount?.("project_shared", { project: now.dataset.project, via });
  const link = () => now.parentElement.querySelector("a").href;

  const open = () => {
    const url = encodeURIComponent(link()), text = encodeURIComponent(now.dataset.text);
    const to = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      x: `https://x.com/intent/post?text=${text}&url=${url}`,
    };
    for (const a of menu.querySelectorAll("a")) a.href = to[a.dataset.via];
    copy.textContent = copyText;
    menu.showPopover();
    const b = now.getBoundingClientRect(), { offsetWidth: w, offsetHeight: h } = menu;
    const left = document.documentElement.dir === "rtl" ? b.right - w : b.left;
    const top = b.bottom + h + 8 > innerHeight && b.top > h + 8 ? b.top - h - 4 : b.bottom + 4;
    menu.style.left = `${scrollX + Math.max(8, Math.min(left, document.documentElement.clientWidth - w - 8))}px`;
    menu.style.top = `${scrollY + top}px`;
    menu.querySelector("a").focus();
  };

  for (const button of document.querySelectorAll(".share")) {
    if (!phone && !menu.showPopover) continue; // very old browsers get no button
    button.hidden = false;
    button.addEventListener("click", async () => {
      now = button;
      if (!phone) return open();
      try {
        await navigator.share({ text: button.dataset.text, url: link() });
        count("phone");
      } catch (err) {
        if (err.name !== "AbortError" && menu.showPopover) open(); // AbortError: closed without sharing
      }
    });
  }
  menu.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a) { count(a.dataset.via); menu.hidePopover(); }
  });
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(link());
      copy.textContent = copy.dataset.done;
    } catch {
      prompt(menu.dataset.manual, link());
    }
    count("copy");
    setTimeout(() => menu.hidePopover(), 1200);
  });
}
