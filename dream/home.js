// Shared by the home page in English and in Hebrew (he/). The words are in the pages.
document.documentElement.classList.add("js");
const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const wish = $("wish"), you = $("you"), form = $("form"), error = $("error"), send = form.querySelector(".send"), grow = $("grow");
const sendText = send.textContent;
const STEPS = [1, 6, 12, 18, 25, 32, 40, 48]; // letters typed before each new thing appears
const layers = [grow.querySelector(".on")];
let stage = 0;
function load() {
  for (let i = layers.length; i <= STEPS.length; i++) {
    const img = new Image();
    img.alt = "";
    img.src = `/dream/wish${i}.webp?v=2`;
    layers.push(img);
    grow.append(img);
  }
}
function tend() {
  const letters = wish.value.trim().length;
  if (letters) { load(); you.hidden = false; }
  const next = STEPS.filter((n) => letters >= n).length;
  if (next === stage) return;
  // Every picture holds all that came before it, so showing the first n is enough.
  layers.forEach((img, i) => img.classList.toggle("on", i <= next));
  if (next > stage && !calm.matches) {
    grow.animate([{ scale: "1 1" }, { scale: "1.025 .975" }, { scale: ".99 1.015" }, { scale: "1 1" }], { duration: 420, easing: "ease-out" });
  }
  stage = next;
}
let typing;
function type(text) {
  clearInterval(typing);
  if (calm.matches) { wish.value = text; return tend(); }
  let n = 0;
  wish.value = "";
  typing = setInterval(() => {
    wish.value = text.slice(0, ++n);
    tend();
    if (n >= text.length) clearInterval(typing);
  }, 45);
}
you.hidden = !wish.value.trim();
$("ideas").hidden = false;
$("ideas").addEventListener("click", (e) => { if (e.target.dataset.wish) type(e.target.dataset.wish); });
wish.addEventListener("input", () => { clearInterval(typing); tend(); });
(window.requestIdleCallback ?? ((f) => setTimeout(f, 1200)))(load);
tend();
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearInterval(typing);
  error.textContent = "";
  send.disabled = true;
  send.textContent = form.dataset.sending;
  try {
    const res = await fetch(form.action, { method: "POST", body: new URLSearchParams(new FormData(form)), headers: { Accept: "application/json" } });
    const data = await res.json();
    // The server answers in English. A page in another language brings its own words for each status.
    if (!res.ok) throw new Error(form.dataset[`e${res.status}`] ?? (document.documentElement.lang === "en" ? data.error : ""));
    window.shCount?.("wish_sent");
    form.hidden = true;
    $("thanks").style.display = "block";
    $("thanks").focus();
  } catch (err) {
    error.textContent = err instanceof TypeError || err instanceof SyntaxError || !err.message
      ? form.dataset.failed : err.message;
  }
  send.disabled = false;
  send.textContent = sendText;
});
