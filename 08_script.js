//DOM code and Logic Code should be seperate
//Seperation of concerns

const btn = document.querySelector("button");
const ul = document.querySelector("ul");

function add(num1, num2) {
  return num1 + num2;
}

btn.addEventListener("click", function () {
  const num1 = Math.floor(Math.random() * 10);
  const num2 = Math.floor(Math.random() * 10);

  let finalAdd = add(num1, num2);

  let li = document.createElement("li");
  li.textContent = finalAdd;

  ul.appendChild(li);
});
