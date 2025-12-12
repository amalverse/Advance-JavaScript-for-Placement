const ul = document.querySelector("ul");
const space = document.createDocumentFragment();

for (let i = 1; i <= 1000; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  space.appendChild(li);
}
ul.appendChild(space);

//Slower version without DocumentFragment
// for (let i = 1; i <= 100; i++) {
//   const li = document.createElement("li");
//   li.textContent = `Item ${i}`;
//   ul.appendChild(li);
// }
