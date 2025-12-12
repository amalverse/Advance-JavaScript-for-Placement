//code-spliting
const btn = document.querySelector("button");
btn.addEventListener("click", async function () {
  const module = await import("./05_heavy.js");
  module.veryHeavy();
});
