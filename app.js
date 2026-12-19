const copyButton = document.getElementById("copy-email");

copyButton?.addEventListener("click", async () => {
  const email = "kiranprasath.a@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = "copied";
  } catch (error) {
    copyButton.textContent = email;
  }
  window.setTimeout(() => {
    copyButton.textContent = "copy email";
  }, 1600);
});
