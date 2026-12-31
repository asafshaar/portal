// Shared by the page in English and in Hebrew (he/). The words are in the pages.
const form = document.getElementById("form"), error = document.getElementById("error"), button = form.querySelector("button"), buttonText = button.textContent;
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  error.textContent = "";
  button.disabled = true;
  button.textContent = form.dataset.sending;
  try {
    const res = await fetch(form.action, { method: "POST", body: new URLSearchParams(new FormData(form)), headers: { Accept: "application/json" } });
    const data = await res.json();
    // The server answers in English. A page in another language brings its own words for each status.
    if (!res.ok) throw new Error(form.dataset[`e${res.status}`] ?? (document.documentElement.lang === "en" ? data.error : ""));
    window.shCount?.("details_sent");
    form.hidden = true;
    const thanks = document.getElementById("thanks");
    thanks.style.display = "block";
    thanks.focus();
  } catch (err) {
    error.textContent = err instanceof TypeError || err instanceof SyntaxError || !err.message
      ? form.dataset.failed : err.message;
  }
  button.disabled = false;
  button.textContent = buttonText;
});
